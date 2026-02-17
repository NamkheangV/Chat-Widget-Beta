import type { Config } from 'tailwindcss'

export default {
    content: [
        './app.vue',
        './pages/**/*.vue',
        './components/**/*.vue',
    ],
    theme: {
        extend: {
            colors: {
                spirit: '#7cf7d4',
            },
        },
    },
} satisfies Config
