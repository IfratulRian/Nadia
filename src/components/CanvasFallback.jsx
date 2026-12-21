export default function CanvasFallback() {
  return (
    <svg
      className="canvas-fallback"
      viewBox="0 0 400 600"
      role="img"
      aria-label="A flower made of the name Sarah"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <pattern id="petal-words" width="72" height="24" patternUnits="userSpaceOnUse">
          <rect width="72" height="24" fill="#6c1233" />
          <text x="2" y="17" fill="#ffd7e1" fontSize="14" fontFamily="serif">Sarah</text>
        </pattern>
        <pattern id="leaf-words" width="72" height="24" patternUnits="userSpaceOnUse">
          <rect width="72" height="24" fill="#17452e" />
          <text x="2" y="17" fill="#b9e2c4" fontSize="14" fontFamily="serif">Sarah</text>
        </pattern>
        <pattern id="center-words" width="64" height="22" patternUnits="userSpaceOnUse">
          <rect width="64" height="22" fill="#ad6b57" />
          <text x="2" y="16" fill="#fff0d4" fontSize="13" fontFamily="serif">Sarah</text>
        </pattern>
      </defs>
      <g stroke="#38704c" strokeWidth="2">
        <path d="M190 574 C211 468 188 371 198 270 L218 270 C208 376 232 478 210 574Z" fill="url(#leaf-words)" />
        <path d="M199 444 C160 387 115 379 93 397 C118 440 156 454 199 444Z" fill="url(#leaf-words)" />
        <path d="M207 382 C242 330 286 320 310 338 C286 378 249 396 207 382Z" fill="url(#leaf-words)" />
      </g>
      <g fill="url(#petal-words)" stroke="#f08aaa" strokeWidth="2">
        <ellipse cx="200" cy="125" rx="43" ry="105" transform="rotate(0 200 225)" />
        <ellipse cx="200" cy="125" rx="43" ry="105" transform="rotate(30 200 225)" />
        <ellipse cx="200" cy="125" rx="43" ry="105" transform="rotate(60 200 225)" />
        <ellipse cx="200" cy="125" rx="43" ry="105" transform="rotate(90 200 225)" />
        <ellipse cx="200" cy="125" rx="43" ry="105" transform="rotate(120 200 225)" />
        <ellipse cx="200" cy="125" rx="43" ry="105" transform="rotate(150 200 225)" />
        <ellipse cx="200" cy="125" rx="43" ry="105" transform="rotate(180 200 225)" />
        <ellipse cx="200" cy="125" rx="43" ry="105" transform="rotate(210 200 225)" />
        <ellipse cx="200" cy="125" rx="43" ry="105" transform="rotate(240 200 225)" />
        <ellipse cx="200" cy="125" rx="43" ry="105" transform="rotate(270 200 225)" />
        <ellipse cx="200" cy="125" rx="43" ry="105" transform="rotate(300 200 225)" />
        <ellipse cx="200" cy="125" rx="43" ry="105" transform="rotate(330 200 225)" />
      </g>
      <g fill="url(#center-words)" stroke="#ffe0ad" strokeWidth="2">
        <ellipse cx="200" cy="210" rx="64" ry="42" />
        <ellipse cx="200" cy="210" rx="40" ry="27" />
      </g>
    </svg>
  )
}
