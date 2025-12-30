/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/**/*.{js,jsx,ts,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#4F46E5', // Indigo 600
                    hover: '#4338CA',   // Indigo 700
                },
                secondary: '#10B981', // Emerald 500
                danger: '#EF4444',    // Red 500
                background: '#F3F4F6', // Gray 100
                surface: '#FFFFFF',
            },
            fontFamily: {
                sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
