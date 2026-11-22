import { ImageResponse } from "next/og";

// Home-screen icon for phones. Same drawing as app/icon.svg, but square:
// the phone rounds the corners itself.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" fill="#0b4ea2"/>
  <rect x="5" y="5" width="54" height="54" rx="8" fill="none" stroke="#fff" stroke-width="2"/>
  <path d="M32 52s-14-13.2-14-23.3a14 14 0 0 1 28 0C46 38.8 32 52 32 52Z" fill="#fff"/>
  <path d="M27.4 37v-7.5a4.6 4.6 0 0 1 9.2 0V37Z" fill="#0b4ea2"/>
</svg>`;

export default function AppleIcon() {
  return new ImageResponse(
    // eslint-disable-next-line @next/next/no-img-element
    <img alt="" width={180} height={180} src={`data:image/svg+xml;utf8,${encodeURIComponent(SVG)}`} />,
    size,
  );
}
