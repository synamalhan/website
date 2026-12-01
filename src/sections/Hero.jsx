import { useTheme } from "../theme/ThemeContext";
import { FONTS } from "../components/styles";
import TechText from "../components/TechText";
import { Sprite } from "../components/ui/Retro";
import { Circle, Stamp } from "../components/ui/Hand";
import { useIsMobile } from "../hooks/useMediaQuery";
import resumeUrl from "../assets/SYNA_MALHAN.pdf";

const Btn = ({ shadow, t, isMobile, ...p }) => (
    <a {...p} style={{
        ...FONTS.inter, fontSize: isMobile ? "1rem" : "1.2rem", textDecoration: "none",
        padding: isMobile ? "14px 22px" : "18px 36px", borderRadius: 8, transition: "transform .1s, box-shadow .1s",
        background: `${shadow}55`, color: t.textHi, border: "2px solid var(--ink)", fontWeight: 700, boxShadow: "4px 4px 0 var(--ink)",
    }} onMouseEnter={e => { e.currentTarget.style.transform = "translate(-2px,-2px)"; e.currentTarget.style.boxShadow = "6px 6px 0 var(--ink)"; }} onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "4px 4px 0 var(--ink)"; }} />
);

export default function Hero() {
    const { theme: t } = useTheme();
    const isMobile = useIsMobile();
    return (
        <section style={{
            minHeight: "100svh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center",
            textAlign: "center", padding: isMobile ? "88px 24px 72px" : "110px 32px 80px", position: "relative", zIndex: 1,
        }}>
            {/* One centred stage, so the sprites and stamp sit around the content instead of drifting to the screen edges. */}
            <div style={{ position: "relative", width: "100%", maxWidth: 980, display: "flex", flexDirection: "column", alignItems: "center", padding: isMobile ? "0 0 8px" : "56px 0 40px" }}>
                <h1 aria-label="SYNA" style={{ margin: 0, width: "100%", maxWidth: 760, height: isMobile ? 120 : 190 }}>
                    <TechText text="SYNA" fontFamily="Zilla Slab, Georgia, serif" fontWeight={700} fontSize={isMobile ? 100 : 170} letterSpacing={0.08}
                        color={t.textHi} accentColor={t.accent} accentColors={[t.cyan, t.accent, t.gold, t.magenta]} align="center" reveal="letter" clickKick />
                </h1>
                <p style={{ ...FONTS.inter, fontSize: isMobile ? "1rem" : "1.25rem", lineHeight: 1.5, color: t.textMute, margin: "26px 0 8px" }}>
                    BS Computer Science @ ASU · Data Science minor · Graduating May 2027
                </p>
                <p style={{ ...FONTS.orb, fontSize: isMobile ? "1.6rem" : "2.3rem", fontWeight: 700, lineHeight: 1.25, color: t.accent, margin: "0 0 40px" }}>
                    Looking for ML / AI / SWE <Circle color={t.gold}>new-grad</Circle> roles
                </p>
                <div style={{ display: "flex", gap: 18, flexWrap: "wrap", justifyContent: "center" }}>
                    <Btn shadow={t.cyan} t={t} isMobile={isMobile} href="#featured">See my work</Btn>
                    <Btn shadow={t.gold} t={t} isMobile={isMobile} href={resumeUrl} download="Syna_Malhan_Resume.pdf">Resume</Btn>
                    <Btn shadow={t.magenta} t={t} isMobile={isMobile} href={`${import.meta.env.BASE_URL}contact`}>Contact</Btn>
                </div>
                {!isMobile && <>
                    <Sprite name="sparkle" color={t.gold} px={5} twinkle={2.4} style={{ top: 70, left: 10 }} />
                    <Sprite name="star" color={t.cyan} px={4} twinkle={2.8} style={{ top: 40, right: 150 }} />
                    <Sprite name="cloud" color={t.accent} px={6} style={{ top: 250, left: -20, opacity: .5 }} />
                    <Sprite name="sparkle" color={t.magenta} px={4} twinkle={3.1} style={{ top: 330, right: 0 }} />
                    <Sprite name="heart" color={t.magenta} px={5} style={{ bottom: 20, left: 40 }} />
                    <Stamp top="OPEN TO WORK" bottom="2027" color={t.magenta} style={{ position: "absolute", top: 6, right: -30 }} />
                </>}
            </div>
        </section>
    );
}
