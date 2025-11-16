/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,jsx}",
    ],
    theme: {
        extend: {
            colors: {
                // Background Colors
                'bg': '#fafafa',
                'bg-inverse': '#1a1a1a',
                'bg-surface': '#ffffff',
                'bg-surface-secondary': '#f7f7f7',
                'bg-surface-disabled': 'rgba(242, 242, 242, 0.05)',
                'bg-surface-tertiary': '#f3f3f3',
                'bg-surface-brand': '#e3e3e3',
                'bg-surface-info': '#e6f3ff',
                'bg-surface-success': '#e3ffef',
                'bg-surface-caution': '#fff8db',
                'bg-surface-warning': '#fff1e3',
                'bg-surface-critical': '#fee9e8',
                'bg-fill-transparent': 'rgba(0, 140, 255, 0.03)',
                'bg-fill-transparent-secondary': 'rgba(0, 140, 255, 0.06)',

                // Text Colors
                'text': '#1f1f1f',
                'text-secondary': '#616161',
                'text-disabled': '#b5b5b5',
                'text-link': '#008cff',
                'text-link-active': '#0066cc',
                'text-link-inverse': '#c5d0ff',
                'text-info': '#0066cc',
                'text-info-on-bg-fill': '#003d7a',
                'text-success': '#083d25',
                'text-success-on-bg-fill': '#002a12',
                'text-caution': '#4f4700',
                'text-caution-on-bg-fill': '#332e00',
                'text-warning': '#5e4200',
                'text-warning-on-bg-fill': '#251a00',
                'text-critical': '#8e1f0b',
                'text-critical-on-bg-fill': '#330000',
                'text-inverse': '#f0f0f0',
                'text-inverse-secondary': '#b5b5b5',

                // Border Colors
                'border': '#f3f3f3',
                'border-disabled': '#ebebeb',
                'border-secondary': '#ebebeb',
                'border-tertiary': '#cccccc',
                'border-focus': '#008cff',
                'border-info': '#008cff',
                'border-success': '#29845a',
                'border-caution': '#ffeb78',
                'border-warning': '#ffc879',
                'border-critical': '#8e1f0b',
                'border-inverse': '#e3e3e3',

                // Button and Input Field Colors
                'button-bg-rest': '#008cff',
                'button-bg-disabled': '#cecece',
                'brand': '#008cff',
                'inputfield-bg-rest': '#1f1f1f',
                'inputfield-bg-disabled': '#1f1f1f',
                'inputfield-bg-typing': '#1f1f1f',
            },
            borderRadius: {
                'xl': '2rem',
            },
        },
    },
    plugins: [],
};