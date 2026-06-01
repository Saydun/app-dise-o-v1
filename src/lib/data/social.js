// Social media image sizes (px) and platform text limits. Kept current as of
// the spec date; easy to update in one place.
export const SOCIAL_SIZES = [
  {
    platform: 'Instagram',
    items: [
      { name: 'Post cuadrado', w: 1080, h: 1080 },
      { name: 'Post vertical', w: 1080, h: 1350 },
      { name: 'Story / Reel', w: 1080, h: 1920 },
      { name: 'Foto de perfil', w: 320, h: 320 },
    ],
  },
  {
    platform: 'Facebook',
    items: [
      { name: 'Post', w: 1200, h: 630 },
      { name: 'Portada', w: 1640, h: 924 },
      { name: 'Story', w: 1080, h: 1920 },
    ],
  },
  {
    platform: 'X (Twitter)',
    items: [
      { name: 'Post', w: 1600, h: 900 },
      { name: 'Cabecera', w: 1500, h: 500 },
    ],
  },
  {
    platform: 'LinkedIn',
    items: [
      { name: 'Post', w: 1200, h: 627 },
      { name: 'Portada de empresa', w: 1128, h: 191 },
    ],
  },
  {
    platform: 'YouTube',
    items: [
      { name: 'Miniatura', w: 1280, h: 720 },
      { name: 'Banner', w: 2560, h: 1440 },
    ],
  },
  {
    platform: 'TikTok',
    items: [{ name: 'Vídeo', w: 1080, h: 1920 }],
  },
  {
    platform: 'Pinterest',
    items: [{ name: 'Pin', w: 1000, h: 1500 }],
  },
]

export const PLATFORM_LIMITS = [
  { platform: 'Instagram', caption: 2200, bio: 150, hashtags: 30 },
  { platform: 'Facebook', caption: 63206, bio: 101, hashtags: null },
  { platform: 'X (Twitter)', caption: 280, bio: 160, hashtags: null },
  { platform: 'LinkedIn', caption: 3000, bio: 220, hashtags: null },
  { platform: 'TikTok', caption: 2200, bio: 80, hashtags: null },
  { platform: 'YouTube', caption: 5000, bio: 1000, hashtags: 15 },
]

export const AD_SIZES = [
  {
    group: 'Google Display',
    items: [
      { name: 'Medium Rectangle', w: 300, h: 250 },
      { name: 'Large Rectangle', w: 336, h: 280 },
      { name: 'Leaderboard', w: 728, h: 90 },
      { name: 'Wide Skyscraper', w: 160, h: 600 },
      { name: 'Mobile Banner', w: 320, h: 50 },
      { name: 'Large Mobile Banner', w: 320, h: 100 },
    ],
  },
  {
    group: 'Meta Ads',
    items: [
      { name: 'Feed cuadrado', w: 1080, h: 1080 },
      { name: 'Feed vertical', w: 1080, h: 1350 },
      { name: 'Stories', w: 1080, h: 1920 },
    ],
  },
]
