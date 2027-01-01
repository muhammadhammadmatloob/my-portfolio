export default function Astronaut({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 560 520"
      role="img"
      aria-label="Astronaut sitting on a moon rock and using a laptop"
    >
      <defs>
        <linearGradient id="suit" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".55" stopColor="#cbd5e1" />
          <stop offset="1" stopColor="#7c8db5" />
        </linearGradient>
        <linearGradient id="visor" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#67e8f9" />
          <stop offset=".45" stopColor="#2563eb" />
          <stop offset="1" stopColor="#3b0764" />
        </linearGradient>
        <linearGradient id="rock" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#64748b" />
          <stop offset=".55" stopColor="#334155" />
          <stop offset="1" stopColor="#111827" />
        </linearGradient>
        <linearGradient id="screen" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#22d3ee" />
          <stop offset="1" stopColor="#7c3aed" />
        </linearGradient>
        <filter id="softGlow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="10" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <ellipse cx="282" cy="470" rx="210" ry="28" fill="#020617" opacity=".48" />
      <path d="M82 438 L150 358 L246 330 L382 348 L486 420 L452 472 L126 472 Z" fill="url(#rock)" />
      <path d="M150 358 L246 330 L318 402 L206 446 L126 472 L82 438 Z" fill="#475569" opacity=".72" />
      <path d="M318 402 L382 348 L486 420 L452 472 L318 472 Z" fill="#1e293b" opacity=".8" />
      <circle cx="176" cy="430" r="17" fill="#1e293b" opacity=".65" />
      <circle cx="402" cy="438" r="23" fill="#0f172a" opacity=".58" />
      <circle cx="292" cy="452" r="12" fill="#64748b" opacity=".55" />

      <g filter="url(#softGlow)">
        <path d="M196 202 C164 232 148 286 160 338 L214 348 C205 292 211 246 232 218 Z" fill="url(#suit)" />
        <rect x="178" y="190" width="58" height="132" rx="24" fill="#94a3b8" opacity=".9" />
        <rect x="190" y="210" width="34" height="54" rx="10" fill="#1e3a8a" />
        <circle cx="207" cy="228" r="6" fill="#22d3ee" />
        <circle cx="207" cy="248" r="6" fill="#a78bfa" />

        <path d="M238 330 C206 356 176 382 146 398 L178 430 C220 414 258 390 282 362 Z" fill="url(#suit)" />
        <path d="M322 334 C356 354 392 376 424 386 L402 426 C362 412 326 388 300 360 Z" fill="url(#suit)" />
        <path d="M126 392 L184 424 L164 452 L104 430 C100 410 108 398 126 392 Z" fill="#e2e8f0" />
        <path d="M400 382 L448 402 L436 438 L384 424 C380 402 386 388 400 382 Z" fill="#e2e8f0" />
        <path d="M104 430 L164 452 L158 466 L102 450 Z" fill="#7c3aed" />
        <path d="M384 424 L436 438 L430 454 L380 442 Z" fill="#2563eb" />

        <path d="M224 176 C224 130 258 98 302 98 C348 98 380 132 380 180 L374 302 C372 342 340 366 300 366 C260 366 230 342 228 302 Z" fill="url(#suit)" />
        <path d="M238 286 L366 286 L374 302 C372 342 340 366 300 366 C260 366 230 342 228 302 Z" fill="#a5b4fc" opacity=".55" />
        <rect x="258" y="224" width="88" height="58" rx="16" fill="#0f172a" opacity=".92" />
        <circle cx="282" cy="246" r="9" fill="#22d3ee" />
        <circle cx="310" cy="246" r="9" fill="#a78bfa" />
        <rect x="272" y="264" width="60" height="7" rx="4" fill="#38bdf8" />

        <circle cx="302" cy="132" r="76" fill="url(#suit)" />
        <path d="M244 126 C248 82 282 58 316 66 C354 75 372 106 362 142 C352 178 322 196 290 188 C258 180 240 160 244 126 Z" fill="url(#visor)" />
        <path d="M262 92 C282 74 314 72 336 88 C314 86 288 94 270 112 Z" fill="#fff" opacity=".72" />
        <circle cx="326" cy="126" r="4" fill="#fff" />
        <circle cx="292" cy="148" r="3" fill="#fff" opacity=".8" />
        <path d="M228 142 C214 150 208 168 216 184" fill="none" stroke="#cbd5e1" strokeWidth="14" strokeLinecap="round" />
        <path d="M376 142 C390 150 396 168 388 184" fill="none" stroke="#cbd5e1" strokeWidth="14" strokeLinecap="round" />

        <path d="M238 214 C202 238 184 272 188 308 L232 322 C232 286 244 256 264 236 Z" fill="url(#suit)" />
        <path d="M362 214 C398 236 418 268 416 304 L372 320 C370 284 358 254 338 234 Z" fill="url(#suit)" />
        <circle cx="212" cy="320" r="24" fill="#f8fafc" />
        <circle cx="392" cy="318" r="24" fill="#f8fafc" />

        <g transform="rotate(-4 302 330)">
          <rect x="238" y="268" width="132" height="88" rx="12" fill="#111827" />
          <rect x="248" y="278" width="112" height="68" rx="8" fill="url(#screen)" />
          <path d="M262 296 L292 296 M262 312 L326 312 M262 328 L306 328" stroke="#ecfeff" strokeWidth="6" strokeLinecap="round" opacity=".9" />
          <circle cx="338" cy="296" r="8" fill="#fff" opacity=".9" />
          <path d="M224 356 L384 356 L404 382 L204 382 Z" fill="#1e293b" />
          <path d="M246 364 L362 364" stroke="#38bdf8" strokeWidth="5" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}
