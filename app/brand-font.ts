import localFont from 'next/font/local';

// The brand guidelines use Outfit Light, Medium and SemiBold. Shared by the brand-styled routes.
// Outfit is stored in the site (the variable font, latin characters, from Fontsource 5.3.1; OFL licence in
// app/fonts/OFL-outfit.txt) so builds don't depend on downloading it from Google Fonts.
export const brandFont = localFont({
  src: './fonts/outfit-latin-wght-normal.woff2',
  weight: '100 900',
  style: 'normal',
  variable: '--bi-font',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
});
