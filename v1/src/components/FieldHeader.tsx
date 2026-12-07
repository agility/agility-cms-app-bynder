import React from "react";
import { Button, ButtonDropdown } from "@agility/plenum-ui";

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
            <ButtonDropdown
              placement="bottom-end"
              button={{
                icon: "ViewGridIcon",
                label: "Browse",
                size: "sm",
                onClick: () => handleSelect(),
                actionType: "alternative",
              }}
              dropDown={{
                id: "bynder-attachment-actions",
                label: "Attachment actions",
                items: [
                  [
                    {
                      key: "remove",
                      icon: { icon: "TrashIcon" },
                      label: "Remove",
                      isEmphasized: true,
                      onClick: () => handleRemove(),
                    },
                  ],
                ],
              }}
            />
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
