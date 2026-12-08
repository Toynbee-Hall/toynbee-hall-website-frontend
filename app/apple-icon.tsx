import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

/* The home-screen icon for iPhones and iPads: the orange badge, unchanged, centred on white (iOS fills transparent areas with black) */
export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  const badge = `data:image/png;base64,${readFileSync(join(process.cwd(), 'public/brand/toynbee-hall-orange-badge.png')).toString('base64')}`;
  return new ImageResponse(
    <div style={{ display: 'flex', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center', background: '#ffffff' }}>
      <img src={badge} width={152} height={152} alt=""/>
    </div>,
    size,
  );
}
