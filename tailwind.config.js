/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],

    theme: {
        extend: {
            colors: {
                domix: {
                    primary: "#075B43",
                    accent: "#107B60",
                    mint: "#D7F3EB",
                    cream: "#F9F5EA",
                    ink: "#202A26",
                },
            },

            fontFamily: {
                sans: ["Arial", "Helvetica", "sans-serif"],
            },

            maxWidth: {
                container: "1440px",
            },
        },
    },

    plugins: [],
};