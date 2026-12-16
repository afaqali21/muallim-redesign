import type { SVGProps } from "react";

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const paths = {
  phone: (
    <path
      {...stroke}
      d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"
    />
  ),
  mail: (
    <g {...stroke}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </g>
  ),
  sunrise: (
    <g {...stroke}>
      <path d="M12 2v6m-4-2 4-4 4 4" />
      <path d="M4.9 10.9l1.4 1.4M2 18h2m16 0h2m-3.3-5.7 1.4-1.4M22 22H2" />
      <path d="M16 18a4 4 0 0 0-8 0" />
    </g>
  ),
  sunset: (
    <g {...stroke}>
      <path d="M12 10V2m-4 4 4 4 4-4" />
      <path d="M4.9 10.9l1.4 1.4M2 18h2m16 0h2m-3.3-5.7 1.4-1.4M22 22H2" />
      <path d="M16 18a4 4 0 0 0-8 0" />
    </g>
  ),
  clock: (
    <g {...stroke}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </g>
  ),
  calendar: (
    <g {...stroke}>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
    </g>
  ),
  pin: (
    <g {...stroke}>
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </g>
  ),
  menu: <path {...stroke} d="M4 7h16M4 12h16M4 17h16" />,
  close: <path {...stroke} d="M6 6l12 12M18 6 6 18" />,
  arrowRight: <path {...stroke} d="M5 12h14m-6-6 6 6-6 6" />,
  chevronDown: <path {...stroke} d="m6 9 6 6 6-6" />,
  heart: (
    <path
      {...stroke}
      d="M12 20s-7.5-4.6-9.2-9.3C1.6 7.3 3.8 4 7.2 4c2 0 3.6 1.1 4.8 2.8C13.2 5.1 14.8 4 16.8 4c3.4 0 5.6 3.3 4.4 6.7C19.5 15.4 12 20 12 20z"
    />
  ),
  users: (
    <g {...stroke}>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
      <path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14a6.5 6.5 0 0 1 3.5 6" />
    </g>
  ),
  quote: (
    <path
      fill="currentColor"
      d="M9.6 5C5.9 6.6 4 9.6 4 13.6V19h6v-6H7c0-2.6 1.2-4.5 3.6-5.8zm10 0c-3.7 1.6-5.6 4.6-5.6 8.6V19h6v-6h-3c0-2.6 1.2-4.5 3.6-5.8z"
    />
  ),
  external: <path {...stroke} d="M14 4h6v6m0-6-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />,
  check: <path {...stroke} d="m5 12.5 4.5 4.5L19 7.5" />,
  alert: (
    <g {...stroke}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5v5.5M12 16.5h.01" />
    </g>
  ),
  bank: (
    <g {...stroke}>
      <path d="M3 10 12 4l9 6M5 10v8m4-8v8m6-8v8m4-8v8M3 21h18" />
    </g>
  ),
  bookOpen: (
    <g {...stroke}>
      <path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5c-3.5-.5-6.5 0-8.5 1.5z" />
      <path d="M12 6.5v13M6 8.5c1.5-.1 2.8.1 4 .6M6 11.5c1.5-.1 2.8.1 4 .6M14 9.1c1.2-.5 2.5-.7 4-.6M14 12.1c1.2-.5 2.5-.7 4-.6" />
    </g>
  ),
  letters: (
    <g {...stroke}>
      <path d="M6 4.5v10" />
      <path d="M10 12.5c0 2.2 1.8 3.5 4.5 3.5s4.5-1.3 4.5-3.5" />
      <circle cx="14.5" cy="19.5" r=".6" fill="currentColor" />
      <path d="M3 21h18" />
    </g>
  ),
  waves: (
    <g {...stroke}>
      <rect x="3" y="6" width="8" height="12" rx="1.5" />
      <path d="M14.5 9.5a3.5 3.5 0 0 1 0 5M17 7.5a6.5 6.5 0 0 1 0 9M19.5 5.5a9.5 9.5 0 0 1 0 13" />
    </g>
  ),
  pen: (
    <g {...stroke}>
      <path d="M16.5 3.5 20.5 7.5 9 19H5v-4z" />
      <path d="M14 6l4 4M3 21.5c3-1 5.5-1 8 0s5 1 8 0" />
    </g>
  ),
  lantern: (
    <g {...stroke}>
      <path d="M12 2v2.5M9 6.5 12 4.5l3 2" />
      <path d="M8 6.5h8l1.5 4.5-1.5 7.5H8L6.5 11z" />
      <path d="M12 9.5c1.3 1.6 1.3 3.4 0 5-1.3-1.6-1.3-3.4 0-5zM9.5 18.5h5l-1 2.5h-3z" />
    </g>
  ),
  minbar: (
    <g {...stroke}>
      <path d="M3 21v-3h3v-3h3v-3h3V8h5v13z" />
      <path d="M14.5 8a2.5 2.5 0 0 1 5 0M14.5 8V5.5M3 18l9-10" />
    </g>
  ),
  rows: (
    <g {...stroke}>
      <path d="M4 20V9.5a3 3 0 0 1 6 0V20zM14 20V9.5a3 3 0 0 1 6 0V20z" />
      <path d="M7 12.5v.01M17 12.5v.01M2 21h20" />
    </g>
  ),
  gift: (
    <g {...stroke}>
      <rect x="3.5" y="8.5" width="17" height="4" rx="1" />
      <path d="M5 12.5V20h14v-7.5M12 8.5V20" />
      <path d="M12 8.5C10.5 5 7 5 7 7s3.5 1.5 5 1.5zM12 8.5C13.5 5 17 5 17 7s-3.5 1.5-5 1.5z" />
    </g>
  ),
  card: (
    <g {...stroke}>
      <rect x="2.5" y="5" width="19" height="14" rx="2" />
      <path d="M2.5 9.5h19M6 15h4" />
    </g>
  ),
  facebook: (
    <path
      fill="currentColor"
      d="M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v9h4v-9H17l.5-4h-4V8.8c0-.5.3-.8.5-.8z"
    />
  ),
  instagram: (
    <g {...stroke}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" strokeWidth="2.6" />
    </g>
  ),
  x: (
    <path
      fill="currentColor"
      d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
    />
  ),
  tiktok: (
    <path
      fill="currentColor"
      d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"
    />
  ),
  youtube: (
    <path
      fill="currentColor"
      d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6z"
    />
  ),
  whatsapp: (
    <g {...stroke}>
      <path d="M3.5 20.5l1.3-4.2A8.6 8.6 0 1 1 8 19.3z" />
      <path d="M9 8.6c0 3.3 2.7 6.2 6.2 6.4l.9-1.6-1.9-1-1 .8a4.6 4.6 0 0 1-2.4-2.4l.8-1-1-1.9z" />
    </g>
  ),
  copy: (
    <g {...stroke}>
      <rect x="8" y="8" width="12" height="12" rx="2" />
      <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
    </g>
  ),
  arrowUp: <path {...stroke} d="M12 19V5m-6 6 6-6 6 6" />,
  door: (
    <g {...stroke}>
      <path d="M4 21h16M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17" />
      <circle cx="14.5" cy="12" r="0.6" fill="currentColor" />
    </g>
  ),
  doc: (
    <g {...stroke}>
      <path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z" />
      <path d="M14 3v5h5M8.5 13h7M8.5 17h5" />
    </g>
  ),
} as const;

export type IconName = keyof typeof paths;

export function Icon({
  name,
  title,
  ...props
}: { name: IconName; title?: string } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      focusable="false"
      {...props}
    >
      {title ? <title>{title}</title> : null}
      {paths[name]}
    </svg>
  );
}
