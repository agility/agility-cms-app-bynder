/** @type {import('tailwindcss').Config} */
module.exports = {
	// dark: follows the Manager App (App SDK 2.6 sets data-mode="dark" on <html>), not the OS
	darkMode: ['class', '[data-mode="dark"]'],
	content: [
		'./src/pages/**/*.{js,ts,jsx,tsx,mdx}',
		'./src/components/**/*.{js,ts,jsx,tsx,mdx}',
		'./src/app/**/*.{js,ts,jsx,tsx,mdx}',
	],
	theme: {
		extend: {
			screens: {
				'xs': '320px',
				'sm': '640px',
				'md': '768px',
				'lg': '1024px',
				'xl': '1280px'
			},
			colors: {
				'agility-purple': '#7933dd',
				'dashboard-title': '#111827',
				'line': '#4600AA',
				'line-2': '#691AD8',
				'line-3': '#BC99EE',
				'line-4': '#111827',
				// Plenum 2.8's primary (its CSS variable): blue, and lighter in dark mode for text
				primary: {
					600: 'rgb(var(--primary-600) / <alpha-value>)',
				},
			},
		},
		backgroundImage: {
			'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
			'gradient-conic':
				'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
		},
	},
	plugins: [],
}
