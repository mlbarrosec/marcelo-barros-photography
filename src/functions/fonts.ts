import { Cormorant_Garamond, Inter } from 'next/font/google'

export const global_font_title = Cormorant_Garamond({
    subsets: ['latin'],
    weight: ['400', "500", "600"],
    variable: '--font-title',
    display: 'swap'
})

export const global_font_text = Inter ({
    subsets: ['latin'],
    variable: '--font-text',
    display: 'swap'
})