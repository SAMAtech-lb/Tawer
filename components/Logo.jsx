/* The Tawer Academy logo, redrawn as SVG from the client's logo files (TAWER wordmark + "Academy", and the "T" mark
 * with the upward arrow). Drawn in currentColor, so CSS decides the colour: palette purple on white, white on purple.
 * The source JPGs had a slight gradient that isn't in the palette, so the logo is one flat brand purple here. */

/* "T" mark on its own (favicon, dashboard). viewBox matches the mark's real proportions (625 × 851). */
export function LogoMark({ className, title }) {
  return (
    <svg className={className} viewBox="0 0 625 851" fill="currentColor" role={title ? "img" : undefined}
      aria-label={title} aria-hidden={title ? undefined : true} focusable="false">
      <path d="M0 0H625V138H398V419L312 334L227 419V138H0Z" />
      <path d="M227 564L313 479L398 564V851H227Z" />
    </svg>
  );
}

/* Full logo: TAWER wordmark with "Academy" right-aligned under it, as in the client's logo. */
export function Logo({ className, title }) {
  return (
    <svg className={className} viewBox="115 528 1056 396" fill="currentColor" role={title ? "img" : undefined}
      aria-label={title} aria-hidden={title ? undefined : true} focusable="false">
      {/* T (the stem is split by the upward arrow) */}
      <path d="M115 528H277V565H218V637L196 616L175 637V565H115Z" />
      <path d="M175 676L196 655L218 676V750H175Z" />
      {/* A (stencil cut between the crossbar and the right leg) */}
      <path d="M262 750L342 528H393L473 750H426L368 580L309 750Z" />
      <path d="M335 673H390L403 708H322Z" />
      {/* W (split on the first downstroke) */}
      <path d="M489 528H537L586 750H549Z" />
      <path d="M580 685L621 528H668L712 700L752 528H800L738 750H685L643 594L600 750H594Z" />
      {/* E (split above the bottom bar) */}
      <path d="M830 528H958V565H875V621H948V656H830Z" />
      <path d="M830 663H875V714H958V750H830Z" />
      {/* R (bowl spur separated from the stem) */}
      <path d="M999 528H1085C1130 528 1162 555 1162 596C1162 628 1143 652 1112 660L1165 750H1112L1064 663H1050V631H1085C1105 631 1115 618 1115 598C1115 578 1105 565 1085 565H1043V750H999Z" />
      <text x="1171" y="886" textAnchor="end" textLength="720" lengthAdjust="spacingAndGlyphs"
        style={{ fontFamily: "var(--font-lexend), system-ui, sans-serif", fontWeight: 300, fontSize: 158 }}>Academy</text>
    </svg>
  );
}
