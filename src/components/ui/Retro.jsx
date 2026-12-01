import { useTheme } from "../../theme/ThemeContext";
import { FONTS } from "../styles";

// Retro-desktop pieces: a window title bar, pixel sprites and a scrolling band. Kept small and quiet on purpose.

// Title bar for a card. `top`/`side` are the card's padding, so the bar runs edge to edge.
export function WinBar({ title, color, top = 14, side = 14, gap = 12 }) {
    const { theme: t } = useTheme();
    const c = color || t.accent;
    const btn = <span style={{ width: 10, height: 10, border: "2px solid var(--ink)", background: t.surface, display: "block" }} />;
    return (
        <div aria-hidden style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, margin: `-${top}px -${side}px ${gap}px`, padding: "5px 10px", background: `${c}55`, borderBottom: "2px solid var(--ink)", borderRadius: "8px 8px 0 0" }}>
            <span style={{ ...FONTS.pixel, fontSize: "1.15rem", color: t.textHi, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{title}</span>
            <span style={{ display: "flex", gap: 4 }}>{btn}{btn}{btn}</span>
        </div>
    );
}

const SPRITES = {
    sparkle: ["...#...", "...#...", "..###..", "#######", "..###..", "...#...", "...#..."],
    heart: [".##.##.", "#######", "#######", ".#####.", "..###..", "...#..."],
    cloud: ["....####....", "..########..", ".##########.", "############"],
    star: ["....#....", "....#....", "...###...", "#########", ".#######.", "..#####..", ".###.###.", ".##...##."],
};

export function Sprite({ name, color, px = 4, twinkle, style }) {
    const { theme: t } = useTheme();
    const rows = SPRITES[name];
    const w = rows[0].length, h = rows.length;
    return (
        <svg aria-hidden width={w * px} height={h * px} viewBox={`0 0 ${w} ${h}`} shapeRendering="crispEdges" style={{ position: "absolute", pointerEvents: "none", animation: twinkle ? `twinkle ${twinkle}s steps(2) infinite` : undefined, ...style }}>
            {rows.flatMap((r, y) => [...r].map((ch, x) => ch === "#" && <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={color || t.accent} />))}
        </svg>
    );
}

// A band of words sliding past, like the strip under the title screen in the references.
export function Marquee({ items }) {
    const { theme: t } = useTheme();
    const run = [...items, ...items].map((x, i) => <span key={i} style={{ padding: "0 22px", whiteSpace: "nowrap" }}>{x}<span style={{ color: t.magenta, padding: "0 0 0 22px" }}>★</span></span>);
    return (
        <div aria-hidden style={{ position: "relative", zIndex: 10, overflow: "hidden", margin: "8px 0 24px", padding: "10px 0", background: `${t.accent}30`, borderTop: "2px solid var(--ink)", borderBottom: "2px solid var(--ink)", ...FONTS.pixel, fontSize: "1.05rem", color: t.textHi }}>
            <div style={{ display: "flex", width: "max-content", animation: "marquee 34s linear infinite" }}>{run}{run}</div>
        </div>
    );
}
