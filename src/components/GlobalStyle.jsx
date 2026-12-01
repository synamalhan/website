export default function GlobalStyle() {
    return (
        <style>{`
      *, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }
      html { scroll-behavior:smooth; }
      body { overflow-x:hidden; }
      /* --accent was never defined, so the thumb was always the orange fallback. A neutral translucent thumb suits both themes. */
      * { scrollbar-width:thin; scrollbar-color:rgba(128,128,150,.45) transparent; }
      ::-webkit-scrollbar { width:8px; height:8px; }
      ::-webkit-scrollbar-track { background:transparent; }
      ::-webkit-scrollbar-thumb { border-radius:8px; background:rgba(128,128,150,.45); }
      ::-webkit-scrollbar-thumb:hover { background:rgba(128,128,150,.7); }

      @keyframes fadeUp   { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
      @keyframes pulse    { 0%,100%{transform:scale(1);opacity:1} 50%{transform:scale(1.6);opacity:.5} }
      @keyframes floatY   { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }

      @keyframes shake { 0%{transform:rotate(0deg)} 25%{transform:rotate(-1deg)} 50%{transform:rotate(0deg)} 75%{transform:rotate(1deg)} 100%{transform:rotate(0deg)} }

      @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; } }

      a[href], button, [role="button"], select, summary { transition: color .15s, border-color .15s, background-color .15s, opacity .15s; }
      a[href]:focus-visible, button:focus-visible, [role="button"]:focus-visible, select:focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }
      /* Cards are little desktop windows: ink outline, hard offset shadow. Hover nudges them like a pressed key. */
      .hover-card { border: 2px solid var(--ink) !important; border-radius: 10px !important; box-shadow: 4px 4px 0 var(--ink); transition: translate .12s, box-shadow .12s; }
      @media (hover: hover) { .hover-card:hover { translate: -2px -2px; box-shadow: 6px 6px 0 var(--ink); } }
      .hover-card:active { translate: 2px 2px; box-shadow: 1px 1px 0 var(--ink); }
      @keyframes twinkle { 0%,100%{opacity:1} 50%{opacity:.25} }
      @keyframes marquee { from{transform:translateX(0)} to{transform:translateX(-50%)} }
      section[id] { scroll-margin-top: 80px; }
      /* Letters that light up and spring when touched, then fade back slowly (like the SYNA title). */
      .hl { display:inline-block; transition: color 1.1s ease, transform .7s cubic-bezier(.3,1.8,.5,1); }
      @media (hover: hover) { .hl:hover { color: var(--c); transform: translateY(-.1em) rotate(-5deg) scale(1.14); transition-duration: .08s, .2s; } }
    `}</style>
    );
}
