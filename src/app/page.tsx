import { BrainWall } from "@/components/scrap/BrainWall";
import { Marquee } from "@/components/scrap/Marquee";
import { MemeWall } from "@/components/scrap/MemeWall";
import { ScrapAbout } from "@/components/scrap/ScrapAbout";
import { ScrapContact } from "@/components/scrap/ScrapContact";
import { ScrapHero } from "@/components/scrap/ScrapHero";
import { ScrapSkills, ScrapWins } from "@/components/scrap/ScrapSkills";

export default function Home() {
  return (
    <>
      <ScrapHero />
      <Marquee items={["open to 2027 internships", "ships to prod", "20+ real users", "5× faster than SQLite", "AI, but measured", "bengaluru based"]} />
      <BrainWall />
      <Marquee tone="ink" tilt="rotate-1" items={["hello!", "about me", "class of 2028", "cgpa 8.75", "professional bug finder", "glue stick enthusiast"]} />
      <ScrapAbout />
      <ScrapSkills />
      <Marquee tone="butter" items={["memes", "but make it engineering", "every one is true", "sadly", "six seven"]} />
      <MemeWall />
      <ScrapWins />
      <ScrapContact />
    </>
  );
}
