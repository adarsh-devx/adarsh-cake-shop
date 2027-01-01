/**
 * Centralized site & business configuration.
 * Reads public Vite env vars (`VITE_*`) with safe production defaults.
 * Copy `.env.example` to `.env` to override values per environment.
 */
export const SITE_CONFIG = {
  name: 'Adarsh Cake Shop',
  tagline: 'Live Cake Shop · Prayagraj',
  siteUrl: import.meta.env.VITE_SITE_URL || 'https://adarshcakeshop.in',
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '918528265855',
  phoneDisplay: import.meta.env.VITE_SHOP_PHONE_DISPLAY || '8528265855',
  instagramHandle: import.meta.env.VITE_INSTAGRAM_HANDLE || '@adarshcakeshop_mandaprayagraj',
  instagramUrl:
    import.meta.env.VITE_INSTAGRAM_URL || 'https://instagram.com/adarshcakeshop_mandaprayagraj',
  mapsUrl: import.meta.env.VITE_MAPS_URL || 'https://maps.app.goo.gl/1ouv1UbSDuBBtKNN8',
  hours: 'Open 9:00 AM – 10:00 PM',
  addressLines: [
    'Manda Khas, near Jio Office',
    '(Opp. Anil Brothers Electronic Centre)',
    'Manda, Prayagraj, UP 212104',
  ],
  creator: {
    instagramUrl: 'https://instagram.com/uradarssh',
    discordHandle: 'adarsh_devx',
  },
} as const;
