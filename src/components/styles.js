export const FONTS = {
    // Display: Zilla Slab (engineered but warm). Body: Atkinson Hyperlegible (made for readability, has quirks). Labels and data: Pixelify Sans (a soft pixel font, the retro-OS touch). Notes: Kalam.
    mono: { fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: 500 },
    orb: { fontFamily: "'Zilla Slab', Georgia, serif" },
    inter: { fontFamily: "'Atkinson Hyperlegible', system-ui, sans-serif" },
    pixel: { fontFamily: "'Pixelify Sans', ui-monospace, monospace", fontWeight: 700 },
    hand: { fontFamily: "'Kalam', cursive", fontWeight: 700 }, // margin notes, so the page reads like someone wrote on it
};

export const btnBase = {
    ...{ fontFamily: "'Zilla Slab', Georgia, serif" },
    fontWeight: 700,
    fontSize: "1rem",
    letterSpacing: ".05em",
    padding: "12px 28px",
    textDecoration: "none",
    transition: "all .25s",
    display: "inline-block",
    borderRadius: "255px 15px 225px 15px/15px 225px 15px 255px",
    border: "2px solid",
    boxShadow: "4px 4px 0px",
};

/**
 * Safely adds/replaces alpha to a hex color string.
 * Supports #RGB, #RGBA, #RRGGBB, #RRGGBBAA.
 */
export const addAlpha = (hex, alpha) => {
    if (!hex || typeof hex !== 'string' || !hex.startsWith('#')) return hex;
    let base = hex;
    if (hex.length === 9) base = hex.slice(0, 7); // #RRGGBBAA -> #RRGGBB
    else if (hex.length === 5) base = hex.slice(0, 4); // #RGBA -> #RGB
    return base + alpha;
};
