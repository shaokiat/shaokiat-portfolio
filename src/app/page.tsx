import Hero from "@/components/Hero";
import SelectedWork from "@/components/SelectedWork";
import HowIWork from "@/components/HowIWork";
import Builds from "@/components/Builds";
import Teaching from "@/components/Teaching";
import Experience from "@/components/Experience";

export default function Home() {
    return (
        <>
            <Hero />
            <SelectedWork />
            <HowIWork />
            <Builds />
            <Teaching />
            <Experience />
        </>
    );
}
