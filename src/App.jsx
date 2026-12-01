import { useRef } from "react";
import Reveal from "./components/Reveal";
import Seo from "./components/Seo";
import { useHomeScroll } from "./hooks/useHomeScroll";

import Navbar from "./sections/Navbar";
import Hero from "./sections/Hero";
import Stats from "./sections/Stats";
import Featured from "./sections/Featured";
import Footer from "./sections/Footer";
import { Marquee } from "./components/ui/Retro";
import { Squiggle } from "./components/ui/Hand";

export default function Home() {
    const abtRef = useRef();
    const { navUp, counts } = useHomeScroll(abtRef);

    return (
        <>
            <Seo title="Syna Malhan: ML/AI & Software Engineering" />
            <Navbar navUp={navUp} />
            <main>
            <Hero />
            <Marquee items={["Machine learning", "iOS apps", "Computer vision", "Open to work · 2027", "Metal Earth builder"]} />
            <Stats ref={abtRef} counts={counts} />
            <Squiggle style={{ position: "relative", zIndex: 10, marginTop: 24 }} />
            <Reveal><Featured /></Reveal>
            </main>
            <Footer />
        </>
    );
}
