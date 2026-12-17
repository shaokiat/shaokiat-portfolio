import Hero from "@/components/Hero";
import SelectedWork from "@/components/SelectedWork";
import Builds from "@/components/Builds";
import Teaching from "@/components/Teaching";
import Experience from "@/components/Experience";

export default function Home() {
    return (
        <>
            <Hero />
            <SelectedWork />
            <Builds />
            <Teaching />
            <Experience />
        </>
    );
}
