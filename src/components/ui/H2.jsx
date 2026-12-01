import { useTheme } from "../../theme/ThemeContext";
import { FONTS } from "../styles";
import { Underline, Letters } from "./Hand";

// Section heading with a marker stroke under it. `plain` skips the stroke (e.g. long post titles).
export default function H2({ children, style = {}, color, plain }) {
    const { theme: t } = useTheme();
    return (
        <h2 style={{
            ...FONTS.pixel, fontSize: "clamp(1.9rem,4vw,3.2rem)", lineHeight: 1.1,
            color: t.textHi, marginBottom: 22, ...style
        }}>{plain ? children : <span style={{ position: "relative", display: "inline-block" }}>{typeof children === "string" ? <Letters text={children} /> : children}<Underline color={color || t.accent} /></span>}</h2>
    );
}
