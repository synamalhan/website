import { useTheme } from "../../theme/ThemeContext";
import { FONTS } from "../styles";

export default function Tag({ children }) {
    const { theme: t } = useTheme();
    return (
        <span style={{
            ...FONTS.mono, fontSize: "0.87rem", padding: "5px 11px",
            border: `1px solid ${t.border}`, color: t.textMute, borderRadius: 2
        }}>{children}</span>
    );
}
