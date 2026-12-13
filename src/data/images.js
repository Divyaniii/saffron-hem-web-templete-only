// Unsplash photos, loaded by link. Swap for your own photography before launch.
export const img = (id, w = 800, h) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=${w}${h ? `&h=${h}` : ''}`

export const photos = {
  hero: '1766832255363-c9f060ade8b0',
  cafe: '1600093463592-8e36ae95ef56',
  dining: '1770319675767-9e97855ef639',
  lights: '1631615535272-1106aa1b3854',
  evening: '1765741836925-5363bbaa6507',
  tables: '1636405188904-bc706f07aa37',
  latteArt: '1541167760496-1628856ab772',
  spread: '1504754524776-8f4f37790ca0',
}
