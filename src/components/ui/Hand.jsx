import { useTheme } from "../../theme/ThemeContext";
import { FONTS } from "../styles";

// Hand-drawn bits: a marker underline, a handwritten margin note, and a highlighter.
// The paths are drawn by hand on purpose (uneven, slightly off-level), so nothing looks machine-perfect.

export function Underline({ color, style }) {
    return (
        <svg aria-hidden viewBox="0 0 200 14" preserveAspectRatio="none" style={{ position: "absolute", left: "-2%", bottom: "-0.32em", width: "104%", height: "0.38em", overflow: "visible", pointerEvents: "none", ...style }}>
            <path d="M3 9 C 40 4, 85 3, 120 6 S 180 8, 197 4" fill="none" stroke={color} strokeWidth="4" strokeLinecap="round" />
            <path d="M14 12 C 60 8, 110 8, 170 10" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" opacity=".55" />
        </svg>
    );
}

const ARROWS = {
    // curls down and to the left, for notes sitting above/right of what they point at
    down: "M40 4 C 46 18, 38 30, 18 34 M18 34 l 9 -7 M18 34 l 10 4",
    // swoops left, for notes sitting to the right of their target
    left: "M44 22 C 34 8, 18 8, 6 18 M6 18 l 4 -10 M6 18 l 10 1",
    up: "M10 34 C 4 20, 12 8, 30 4 M30 4 l -10 -1 M30 4 l -6 8",
};

export function Note({ children, color, rotate = -3, arrow, size = "1.2rem", style }) {
    const { theme: t } = useTheme();
    const c = color || t.accent;
    const svg = arrow && <svg aria-hidden width="48" height="38" viewBox="0 0 48 38" style={{ flex: "none" }}><path d={ARROWS[arrow]} fill="none" stroke={c} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
    return (
        <span style={{ ...FONTS.hand, fontSize: size, lineHeight: 1.1, color: c, display: "inline-flex", alignItems: arrow === "up" ? "flex-start" : "flex-end", gap: 4, rotate: `${rotate}deg`, ...style }}>
            {arrow === "left" && svg}{children}{arrow && arrow !== "left" && svg}
        </span>
    );
}

export function Mark({ children, color }) {
    const { theme: t } = useTheme();
    const c = color || t.gold;
    return <mark style={{ color: "inherit", background: `linear-gradient(100deg, transparent 1%, ${c}55 3%, ${c}40 96%, transparent 99%) 0 85% / 100% 55% no-repeat`, padding: "0 .15em", margin: "0 -.15em", boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone" }}>{children}</mark>;
}

// A loose pen loop around a word. The ends overshoot like a real one would.
export function Circle({ children, color }) {
    const { theme: t } = useTheme();
    return (
        <span style={{ position: "relative", display: "inline-block", padding: "0 .2em" }}>
            {children}
            <svg aria-hidden viewBox="0 0 200 60" preserveAspectRatio="none" style={{ position: "absolute", inset: "-22% -8%", width: "116%", height: "144%", overflow: "visible", pointerEvents: "none" }}>
                <path d="M150 8 C 110 0, 30 2, 10 22 C -4 40, 40 58, 110 56 C 170 54, 200 40, 190 22 C 182 8, 140 2, 92 6" fill="none" stroke={color || t.gold} strokeWidth="3" strokeLinecap="round" />
            </svg>
        </span>
    );
}

// A strip of masking tape stuck over a corner of a photo or card.
export function Tape({ color, rotate = -6, style }) {
    const { theme: t } = useTheme();
    const c = color || t.gold;
    return <span aria-hidden style={{ position: "absolute", top: -10, left: "50%", width: 86, height: 24, translate: "-50% 0", rotate: `${rotate}deg`, background: `${c}66`, borderLeft: `2px dashed ${c}33`, borderRight: `2px dashed ${c}33`, boxShadow: "0 1px 2px rgba(0,0,0,.15)", zIndex: 5, pointerEvents: "none", ...style }} />;
}

// A wavy pen line to break up sections, with a tiny whale at the end.
export function Squiggle({ color, style }) {
    const { theme: t } = useTheme();
    const c = color || t.textMute;
    return (
        <svg aria-hidden viewBox="0 0 320 40" style={{ display: "block", width: "min(320px, 70%)", height: 40, margin: "0 auto", opacity: .7, ...style }}>
            <path d="M4 22 C 24 8, 40 34, 62 20 S 100 8, 122 22 S 160 34, 182 20 S 220 8, 240 21" fill="none" stroke={c} strokeWidth="2.4" strokeLinecap="round" />
            <path d="M262 24 C 262 14, 280 10, 292 16 C 300 20, 300 28, 290 30 C 280 32, 266 31, 262 24 Z M292 16 L 304 8 M292 16 L 306 20" fill="none" stroke={c} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="284" cy="20" r="1.6" fill={c} />
            <path d="M272 10 C 270 6, 272 3, 270 0 M276 10 C 277 6, 279 4, 280 1" fill="none" stroke={c} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
    );
}

// A round rubber stamp, a bit crooked and faded, for one status line.
export function Stamp({ top, bottom, color, rotate = 12, style }) {
    const { theme: t } = useTheme();
    const c = color || t.magenta;
    return (
        <div aria-hidden style={{ width: 118, height: 118, borderRadius: "50%", border: `3px solid ${c}`, outline: `1.5px solid ${c}`, outlineOffset: 4, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", color: c, rotate: `${rotate}deg`, opacity: .85, ...style }}>
            <span style={{ ...FONTS.mono, fontSize: ".7rem", lineHeight: 1.3 }}>{top}</span>
            <span style={{ ...FONTS.orb, fontWeight: 700, fontSize: "1.15rem", lineHeight: 1.1, margin: "2px 0" }}>{bottom}</span>
            <span style={{ fontSize: ".7rem" }}>★ ★ ★</span>
        </div>
    );
}

// Each letter lights up in a different colour when the pointer passes over it, then fades back.
export function Letters({ text }) {
    const { theme: t } = useTheme();
    const cols = [t.accent, t.cyan, t.gold, t.magenta, t.green];
    let n = 0;
    return (
        <span aria-label={text}>
            {text.split(" ").map((w, wi, all) => (
                <span key={wi} aria-hidden style={{ display: "inline-block", whiteSpace: "nowrap" }}>
                    {[...w].map((ch, i) => <span key={i} className="hl" style={{ "--c": cols[n++ % cols.length] }}>{ch}</span>)}
                    {wi < all.length - 1 && "\u00a0"}
                </span>
            ))}
        </span>
    );
}
