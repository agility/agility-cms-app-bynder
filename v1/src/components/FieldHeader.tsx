import React from "react";
import { Button } from "@agility/plenum-ui";

interface Props {
  fieldConfig: {
    readOnly: boolean;
  };
  attachment: any;
  handleRemove: () => void;
  handleSelect: () => void;
}

const FieldHeader = ({
  fieldConfig,
  attachment,
  handleRemove,
  handleSelect,
}: Props) => {
  return (
    <div className="flex w-full items-center justify-between pb-1 font-muli">
      <div className="flex items-center" />
      {fieldConfig.readOnly !== true && (
        <div className="top-buttons">
          {attachment ? (
            // Two buttons, not a Browse dropdown: a field is an iframe sized to its content, so a dropdown's menu
            // opens below the frame's edge and only adds scrollbars (PROD-3556, Plenum 2).
            <div className="flex items-center gap-2">
              <Button
                icon="TrashIcon"
                label="Remove"
                size="sm"
                onClick={() => handleRemove()}
                actionType="alternative"
              />
              <Button
                icon="ViewGridIcon"
                label="Browse"
                size="sm"
                onClick={() => handleSelect()}
                actionType="alternative"
              />
            </div>
          ) : (
            <Button
              icon="FolderDownloadIcon"
              label="Browse"
              size="sm"
              onClick={() => handleSelect()}
              actionType="secondary"
            />
          )}
        </div>
      )}
    </div>
  );
};

export default FieldHeader;
