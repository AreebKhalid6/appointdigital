/**
 * The stack marks, drawn inline rather than fetched: each is a handful of
 * paths, so shipping them as components avoids twenty image requests and keeps
 * them crisp at any size.
 *
 * Where a brand's geometry is simple and distinctive it is drawn properly
 * (React, Vue, Tailwind, Mongo's leaf, GraphQL's hexagon, Figma's stack).
 * Where it is a dolphin or an elephant, a letterform in the brand's own colour
 * reads better at 24px than a bad likeness would — the label sits beside it in
 * any case.
 */

type MarkProps = { bg: string; label: string; fg?: string; rx?: number; size?: number };

/** Rounded-square letterform. */
function Tile({ bg, label, fg = "#fff", rx = 4, size = 9 }: MarkProps) {
  return (
    <svg viewBox="0 0 24 24" className="size-full" aria-hidden focusable="false">
      <rect width="24" height="24" rx={rx} fill={bg} />
      <Label label={label} fg={fg} size={size} />
    </svg>
  );
}

/** Circular letterform. */
function Disc({ bg, label, fg = "#fff", size = 10 }: MarkProps) {
  return (
    <svg viewBox="0 0 24 24" className="size-full" aria-hidden focusable="false">
      <circle cx="12" cy="12" r="11.6" fill={bg} />
      <Label label={label} fg={fg} size={size} />
    </svg>
  );
}

function Label({ label, fg, size }: { label: string; fg: string; size: number }) {
  return (
    <text
      x="12"
      y="12"
      textAnchor="middle"
      dominantBaseline="central"
      fontSize={size}
      fontWeight="800"
      fill={fg}
      fontFamily="system-ui, -apple-system, sans-serif"
    >
      {label}
    </text>
  );
}

/** The HTML5/CSS3 shield, which the two share but for colour and digit. */
function Shield({ fill, dark, char }: { fill: string; dark: string; char: string }) {
  return (
    <svg viewBox="0 0 24 24" className="size-full" aria-hidden focusable="false">
      <path d="M3 2h18l-1.6 18L12 22l-7.4-2L3 2Z" fill={fill} />
      <path d="M12 3.6V20.6l5.9-1.6L19.2 3.6H12Z" fill={dark} />
      <text
        x="12"
        y="15.6"
        textAnchor="middle"
        fontSize="9"
        fontWeight="700"
        fill="#fff"
        fontFamily="system-ui, sans-serif"
      >
        {char}
      </text>
    </svg>
  );
}

const logos: Record<string, () => React.ReactElement> = {
  html5: () => <Shield fill="#e34f26" dark="#ef652a" char="5" />,
  css3: () => <Shield fill="#1572b6" dark="#33a9dc" char="3" />,

  javascript: () => <Tile bg="#f7df1e" fg="#111" label="JS" size={10} />,
  typescript: () => <Tile bg="#3178c6" label="TS" size={10} />,

  react: () => (
    <svg viewBox="0 0 24 24" className="size-full" aria-hidden focusable="false">
      <circle cx="12" cy="12" r="2.1" fill="#61dafb" />
      <g fill="none" stroke="#61dafb" strokeWidth="1.1">
        <ellipse cx="12" cy="12" rx="10" ry="3.9" />
        <ellipse cx="12" cy="12" rx="10" ry="3.9" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="3.9" transform="rotate(120 12 12)" />
      </g>
    </svg>
  ),

  nextjs: () => (
    <svg viewBox="0 0 24 24" className="size-full" aria-hidden focusable="false">
      <circle cx="12" cy="12" r="11.4" fill="#000" stroke="#fff" strokeOpacity="0.5" />
      <path d="M8.4 16.4V7.6h1.5l6.1 8.1" stroke="#fff" strokeWidth="1.5" fill="none" />
      <path d="M15.1 7.6h1.4v7.2" stroke="#fff" strokeWidth="1.5" fill="none" />
    </svg>
  ),

  vue: () => (
    <svg viewBox="0 0 24 24" className="size-full" aria-hidden focusable="false">
      <path d="M2 4h4l6 10 6-10h4L12 21 2 4Z" fill="#41b883" />
      <path d="M6.6 4h3.2L12 8l2.2-4h3.2L12 13.4 6.6 4Z" fill="#35495e" />
    </svg>
  ),

  tailwind: () => (
    <svg viewBox="0 0 24 24" className="size-full" aria-hidden focusable="false">
      <path
        d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.39 10.85 14.52 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.48 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.85 9.52 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.48 12 7 12Z"
        fill="#38bdf8"
      />
    </svg>
  ),

  nodejs: () => (
    <svg viewBox="0 0 24 24" className="size-full" aria-hidden focusable="false">
      <path d="M12 1 22 6.5v11L12 23 2 17.5v-11L12 1Z" fill="#5fa04e" />
      <text
        x="12"
        y="12"
        textAnchor="middle"
        dominantBaseline="central"
        fontSize="8.5"
        fontWeight="800"
        fill="#fff"
        fontFamily="system-ui, sans-serif"
      >
        N
      </text>
    </svg>
  ),

  express: () => <Tile bg="#111827" label="ex" rx={5} size={9} />,

  mongodb: () => (
    <svg viewBox="0 0 24 24" className="size-full" aria-hidden focusable="false">
      {/* The leaf, with the darker seam the mark folds along */}
      <path d="M12 1.5c3.1 4.2 5.2 6.9 5.2 10.4 0 3.7-2.3 6.7-5.2 10.6-2.9-3.9-5.2-6.9-5.2-10.6C6.8 8.4 8.9 5.7 12 1.5Z" fill="#4faa41" />
      <path d="M12 1.5c3.1 4.2 5.2 6.9 5.2 10.4 0 3.7-2.3 6.7-5.2 10.6V1.5Z" fill="#3f8c37" />
      <path d="M12 4.5v16" stroke="#c9e8c2" strokeWidth="0.9" strokeLinecap="round" />
    </svg>
  ),

  mysql: () => <Tile bg="#00758f" label="My" size={8} />,
  postgres: () => <Disc bg="#336791" label="Pg" size={9} />,

  php: () => (
    <svg viewBox="0 0 24 24" className="size-full" aria-hidden focusable="false">
      <ellipse cx="12" cy="12" rx="11.5" ry="6.6" fill="#8892bf" />
      <text
        x="12"
        y="12"
        textAnchor="middle"
        dominantBaseline="central"
        fontSize="7.4"
        fontWeight="800"
        fontStyle="italic"
        fill="#232531"
        fontFamily="system-ui, sans-serif"
      >
        php
      </text>
    </svg>
  ),

  laravel: () => <Tile bg="#ff2d20" label="L" size={11} />,

  wordpress: () => (
    <svg viewBox="0 0 24 24" className="size-full" aria-hidden focusable="false">
      <circle cx="12" cy="12" r="11.4" fill="#21759b" />
      <text
        x="12"
        y="12"
        textAnchor="middle"
        dominantBaseline="central"
        fontSize="11"
        fontWeight="700"
        fill="#fff"
        fontFamily="Georgia, serif"
      >
        W
      </text>
    </svg>
  ),

  shopify: () => (
    <svg viewBox="0 0 24 24" className="size-full" aria-hidden focusable="false">
      {/* Shopping bag */}
      <path d="M4.6 6.4h14.8l-1.1 15.1H5.7L4.6 6.4Z" fill="#95bf47" />
      <path d="M12 6.4h7.4l-1.1 15.1H12V6.4Z" fill="#5e8e3e" />
      <path d="M9 7V5.4a3 3 0 0 1 6 0V7" fill="none" stroke="#eaf3df" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  ),

  woocommerce: () => (
    <svg viewBox="0 0 24 24" className="size-full" aria-hidden focusable="false">
      {/* Speech bubble */}
      <path d="M2.4 4h19.2c1 0 1.8.8 1.8 1.8v8.6c0 1-.8 1.8-1.8 1.8h-8.4l-5.4 3.8v-3.8H2.4c-1 0-1.8-.8-1.8-1.8V5.8C.6 4.8 1.4 4 2.4 4Z" fill="#7f54b3" />
      <text
        x="12"
        y="10.2"
        textAnchor="middle"
        dominantBaseline="central"
        fontSize="7"
        fontWeight="800"
        fill="#fff"
        fontFamily="system-ui, sans-serif"
      >
        woo
      </text>
    </svg>
  ),

  graphql: () => (
    <svg viewBox="0 0 24 24" className="size-full" aria-hidden focusable="false">
      <g stroke="#e10098" strokeWidth="1.1" fill="none">
        <path d="M12 3 4.2 7.5v9L12 21l7.8-4.5v-9L12 3Z" />
        <path d="M12 3 4.2 16.5h15.6L12 3Z" />
      </g>
      {[
        [12, 3],
        [4.2, 7.5],
        [4.2, 16.5],
        [12, 21],
        [19.8, 16.5],
        [19.8, 7.5],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.9" fill="#e10098" />
      ))}
    </svg>
  ),

  // ---- Design tools ----
  illustrator: () => <Tile bg="#330000" fg="#ff9a00" label="Ai" size={9} />,
  photoshop: () => <Tile bg="#001e36" fg="#31a8ff" label="Ps" size={9} />,
  indesign: () => <Tile bg="#49021f" fg="#ff3366" label="Id" size={9} />,
  aftereffects: () => <Tile bg="#00005b" fg="#9999ff" label="Ae" size={9} />,

  canva: () => (
    <svg viewBox="0 0 24 24" className="size-full" aria-hidden focusable="false">
      <circle cx="12" cy="12" r="11.6" fill="#00c4cc" />
      <text
        x="12"
        y="12"
        textAnchor="middle"
        dominantBaseline="central"
        fontSize="11"
        fontWeight="700"
        fill="#fff"
        fontFamily="Georgia, serif"
      >
        C
      </text>
    </svg>
  ),

  // ---- Mobile ----
  swift: () => (
    <svg viewBox="0 0 24 24" className="size-full" aria-hidden focusable="false">
      <rect width="24" height="24" rx="5" fill="#f05138" />
      {/* The swift's wing, pared back to its silhouette */}
      <path
        d="M17.6 16.9c-1.9 1.1-4.6 1.2-7.3 0a13 13 0 0 1-4.4-3.4c.7.5 1.5 1 2.3 1.3 3.1 1.5 6.2 1.4 8.4 0-3.1-2.4-5.7-5.5-7.7-8 .5.5 1.1 1 1.7 1.4 1.5 1.2 3.6 2.7 5.4 3.9C15.9 8.9 14.6 7 13.9 5.4c.7.8 1.4 1.5 2.2 2.2 2.6 2.6 3.5 6 2.2 8-.1.2-.2.3-.3.5.1 1 .3 2.2-.6 3.1.3-.9.3-1.6.2-2.3Z"
        fill="#fff"
      />
    </svg>
  ),

  kotlin: () => (
    <svg viewBox="0 0 24 24" className="size-full" aria-hidden focusable="false">
      <defs>
        <linearGradient id="kt" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#e44857" />
          <stop offset="50%" stopColor="#c711e1" />
          <stop offset="100%" stopColor="#7f52ff" />
        </linearGradient>
      </defs>
      {/* Three triangles, which is the whole mark */}
      <path d="M2 2h20L12 12l10 10H2V2Z" fill="url(#kt)" />
    </svg>
  ),

  firebase: () => (
    <svg viewBox="0 0 24 24" className="size-full" aria-hidden focusable="false">
      <path d="M4 18.4 6.6 2.8c.2-1 1.5-1.2 2-.3l2.3 4.3L4 18.4Z" fill="#ffa000" />
      <path d="M4 18.4 12.6 5.6c.5-.7 1.5-.5 1.8.3L20 18.4H4Z" fill="#f57c00" />
      <path d="M4 18.4 20 18.4l-1.4 2.4c-.3.5-.9.8-1.5.6L4 18.4Z" fill="#ffca28" />
    </svg>
  ),

  reactnative: () => (
    <svg viewBox="0 0 24 24" className="size-full" aria-hidden focusable="false">
      <circle cx="12" cy="12" r="2.1" fill="#61dafb" />
      <g fill="none" stroke="#61dafb" strokeWidth="1.1">
        <ellipse cx="12" cy="12" rx="10" ry="3.9" />
        <ellipse cx="12" cy="12" rx="10" ry="3.9" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="3.9" transform="rotate(120 12 12)" />
      </g>
    </svg>
  ),

  // ---- Marketing platforms ----
  googleads: () => (
    <svg viewBox="0 0 24 24" className="size-full" aria-hidden focusable="false">
      <path d="M9.4 2.6 2.4 14.7a3.1 3.1 0 0 0 5.4 3.1l7-12.1a3.1 3.1 0 0 0-5.4-3.1Z" fill="#fbbc04" />
      <path d="M14.6 2.6a3.1 3.1 0 0 0-5.4 3.1l7 12.1a3.1 3.1 0 0 0 5.4-3.1l-7-12.1Z" fill="#4285f4" />
      <circle cx="5.1" cy="18.9" r="3.1" fill="#34a853" />
    </svg>
  ),

  meta: () => (
    <svg viewBox="0 0 24 24" className="size-full" aria-hidden focusable="false">
      {/* The looping infinity, as an outline */}
      <path
        d="M2.6 15.2c0-3.6 1.9-8 4.6-8 1.6 0 2.8 1.3 4.1 3.4l1.5 2.5c1.2 2 1.9 2.8 2.8 2.8 1.2 0 2-1.6 2-4 0-2.7-1-4.3-2.3-4.3-1 0-1.9.8-3 2.6l-.9-1.5C12.9 6.4 14.4 5 16.2 5c2.9 0 4.5 3.3 4.5 7.1 0 3.7-1.7 5.9-4.1 5.9-1.7 0-3-.9-4.4-3.2l-1.4-2.3C9.7 10.6 9 9.7 8 9.7c-1.2 0-2.3 1.9-2.3 5 0 1.1.2 2 .5 2.6l-1.8.9c-.5-1-.8-2.1-.8-3Z"
        fill="#0081fb"
      />
    </svg>
  ),

  youtube: () => (
    <svg viewBox="0 0 24 24" className="size-full" aria-hidden focusable="false">
      <rect x="1" y="5" width="22" height="14" rx="4.4" fill="#ff0000" />
      <path d="M10 8.9 15.6 12 10 15.1V8.9Z" fill="#fff" />
    </svg>
  ),

  analytics: () => (
    <svg viewBox="0 0 24 24" className="size-full" aria-hidden focusable="false">
      <rect x="16.4" y="2" width="5.6" height="20" rx="2.8" fill="#f9ab00" />
      <rect x="9.2" y="8" width="5.6" height="14" rx="2.8" fill="#e37400" />
      <circle cx="4.8" cy="19.2" r="2.8" fill="#e37400" />
    </svg>
  ),

  semrush: () => <Disc bg="#ff642d" label="S" size={11} />,
  hubspot: () => <Disc bg="#ff7a59" label="H" size={10} />,
  mailchimp: () => <Disc bg="#ffe01b" fg="#241c15" label="M" size={10} />,

  angular: () => (
    <svg viewBox="0 0 24 24" className="size-full" aria-hidden focusable="false">
      <path d="M12 1.4 22 5l-1.5 13L12 22.6 3.5 18 2 5l10-3.6Z" fill="#dd0031" />
      <path d="M12 1.4v21.2L20.5 18 22 5 12 1.4Z" fill="#c3002f" />
      <text
        x="12"
        y="13.4"
        textAnchor="middle"
        fontSize="9"
        fontWeight="700"
        fill="#fff"
        fontFamily="system-ui, sans-serif"
      >
        A
      </text>
    </svg>
  ),

  dotnet: () => <Tile bg="#512bd4" label=".NET" size={6.4} />,

  python: () => (
    <svg viewBox="0 0 24 24" className="size-full" aria-hidden focusable="false">
      {/* The two interlocking halves the mark is built from */}
      <path
        d="M11.9 2c-2.5 0-4.4.8-4.4 2.9v2h4.6v.8H5.7C3.6 7.7 2 9 2 11.9s1.4 4.2 3.5 4.2h1.6v-2.5c0-2.2 1.9-3.9 4-3.9h4.3c1.7 0 3-1.4 3-3.1V4.9C18.4 3 16.6 2 11.9 2Zm-2.5 1.6a.95.95 0 1 1 0 1.9.95.95 0 0 1 0-1.9Z"
        fill="#3776ab"
      />
      <path
        d="M12.1 22c2.5 0 4.4-.8 4.4-2.9v-2h-4.6v-.8h6.4c2.1 0 3.7-1.3 3.7-4.2s-1.4-4.2-3.5-4.2h-1.6v2.5c0 2.2-1.9 3.9-4 3.9h-4.3c-1.7 0-3 1.4-3 3.1v2.7C5.6 21 7.4 22 12.1 22Zm2.5-1.6a.95.95 0 1 1 0-1.9.95.95 0 0 1 0 1.9Z"
        fill="#ffd43b"
      />
    </svg>
  ),

  aws: () => (
    <svg viewBox="0 0 24 24" className="size-full" aria-hidden focusable="false">
      <text
        x="12"
        y="10"
        textAnchor="middle"
        fontSize="8.4"
        fontWeight="800"
        fill="#ff9900"
        fontFamily="system-ui, sans-serif"
      >
        aws
      </text>
      {/* The smile arc and its arrowhead */}
      <g stroke="#ff9900" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 15.6c3.6 2.3 8.4 3.4 12.9 2.6 1.5-.3 2.9-.8 4.1-1.5" />
        <path d="M18.7 15.9l2.5.5-.8 2.3" />
      </g>
    </svg>
  ),

  docker: () => (
    <svg viewBox="0 0 24 24" className="size-full" aria-hidden focusable="false">
      <g fill="#2496ed">
        {/* Stacked containers over the hull */}
        <rect x="5.9" y="10" width="3" height="3" rx="0.3" />
        <rect x="9.5" y="10" width="3" height="3" rx="0.3" />
        <rect x="13.1" y="10" width="3" height="3" rx="0.3" />
        <rect x="9.5" y="6.6" width="3" height="3" rx="0.3" />
        <rect x="13.1" y="6.6" width="3" height="3" rx="0.3" />
        <rect x="13.1" y="3.2" width="3" height="3" rx="0.3" />
        <path d="M1.8 13.7h19.4c.4 2.6-1 5.2-3.6 6.4-1.9.9-4.3 1.2-6.8 1.2-4.4 0-7.5-2.1-8.6-5.2-.3-.8-.4-1.6-.4-2.4Z" />
        <path d="M17.4 11.5c.5-1 .3-2.2-.3-3 .9.2 1.9 1 2.2 2.4.9-.3 1.8 0 2.2.4-.6.7-1.7 1-2.6.8l-1.5-.6Z" />
      </g>
    </svg>
  ),

  apple: () => (
    <svg viewBox="0 0 24 24" className="size-full" aria-hidden focusable="false">
      <path
        d="M16.4 12.6c0-2.2 1.8-3.3 1.9-3.4-1-1.5-2.6-1.7-3.2-1.7-1.4-.1-2.7.8-3.4.8-.7 0-1.8-.8-2.9-.8-1.5 0-2.9.9-3.7 2.2-1.6 2.7-.4 6.8 1.1 9 .8 1.1 1.7 2.3 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7c1.3 0 2.1-1.1 2.8-2.2.9-1.3 1.3-2.5 1.3-2.6-.1 0-2.5-1-2.5-3.6ZM14.2 5.9c.6-.8 1.1-1.9 1-3-.9 0-2.1.6-2.7 1.4-.6.7-1.2 1.8-1 2.9 1 .1 2-.5 2.7-1.3Z"
        fill="#e5e7eb"
      />
    </svg>
  ),

  android: () => (
    <svg viewBox="0 0 24 24" className="size-full" aria-hidden focusable="false">
      <g fill="#3ddc84">
        {/* Body, with the two antennae and eyes the mark is known for */}
        <path d="M5.5 10.4h13v7.7a1.2 1.2 0 0 1-1.2 1.2H6.7a1.2 1.2 0 0 1-1.2-1.2v-7.7Z" />
        <rect x="2" y="10.4" width="2.4" height="6.6" rx="1.2" />
        <rect x="19.6" y="10.4" width="2.4" height="6.6" rx="1.2" />
        <rect x="7.6" y="19.4" width="2.4" height="4.2" rx="1.2" />
        <rect x="14" y="19.4" width="2.4" height="4.2" rx="1.2" />
        <path d="M5.6 9.2a6.4 6.4 0 0 1 12.8 0H5.6Z" />
      </g>
      <g fill="#0b0b1a">
        <circle cx="9.2" cy="6.4" r="0.85" />
        <circle cx="14.8" cy="6.4" r="0.85" />
      </g>
      <g stroke="#3ddc84" strokeWidth="0.9" strokeLinecap="round">
        <path d="M7.2 1.4 8.7 3.7" />
        <path d="M16.8 1.4 15.3 3.7" />
      </g>
    </svg>
  ),

  flutter: () => (
    <svg viewBox="0 0 24 24" className="size-full" aria-hidden focusable="false">
      <path d="M13.6 1.2 3 11.8l3.3 3.3L20.2 1.2h-6.6Z" fill="#47c5fb" />
      <path d="M13.5 11 8 16.5l3.3 3.4 3.3-3.3 5.6-5.6h-6.7Z" fill="#00569e" />
      <path d="M11.3 19.9 14.6 23h5.6l-5.6-5.6-3.3 2.5Z" fill="#00b5f8" />
    </svg>
  ),

  figma: () => (
    <svg viewBox="0 0 24 24" className="size-full" aria-hidden focusable="false">
      <path d="M9 2h3v5H9a2.5 2.5 0 0 1 0-5Z" fill="#f24e1e" />
      <path d="M12 2h3a2.5 2.5 0 0 1 0 5h-3V2Z" fill="#a259ff" />
      <path d="M9 7h3v5H9a2.5 2.5 0 0 1 0-5Z" fill="#ff7262" />
      <path d="M15 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" fill="#1abcfe" />
      <path d="M9 12h3v2.5A2.5 2.5 0 1 1 9 12Z" fill="#0acf83" />
    </svg>
  ),
};

export function TechLogo({ name, className }: { name: string; className?: string }) {
  const Mark = logos[name];
  return <span className={className}>{Mark ? <Mark /> : null}</span>;
}
