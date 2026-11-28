import { AboutSection } from "@/components/sections/AboutSection";
import { Contact } from "@/components/sections/Contact";
import { Expertise } from "@/components/sections/Expertise";
import { Hero } from "@/components/sections/Hero";
import { OpenSource } from "@/components/sections/OpenSource";
import { Recognition } from "@/components/sections/Recognition";
import { SelectedWork } from "@/components/sections/SelectedWork";

export default function Home() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <Expertise />
      <OpenSource />
      <Recognition />
      <AboutSection />
      <Contact />
    </>
  );
}
