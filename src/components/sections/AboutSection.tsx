import Image from "next/image";
import { profile } from "@/content/profile";
import { SectionHeading } from "../ui/SectionHeading";
import { TextLink } from "../ui/TextLink";

export function AboutSection() {
  return (
    <section aria-labelledby="about-title" className="container-page py-16">
      <SectionHeading id="about-title" index="05 - About" title="About me" />
      <div className="mt-10 grid items-start gap-10 md:ml-[12rem] sm:grid-cols-[9rem_1fr]">
        <Image
          src={profile.photo}
          alt="Portrait of Moni Kumari"
          width={288}
          height={288}
          sizes="144px"
          className="size-36 rounded-lg object-cover grayscale-[15%]"
        />
        <div className="max-w-2xl space-y-4 leading-relaxed text-fg-2">
          <p>
            I like building things that have to survive contact with reality - a subscription app that real students pay
            for, a query engine checked result-for-result against SQLite, an AI pipeline that is allowed to be wrong because
            the code around it isn&apos;t.
          </p>
          <p>
            My interests sit in backend engineering, database internals, applied AI and developer tools - especially how to
            make software faster, more reliable and honestly measured.
          </p>
          <TextLink href="/about">More about me</TextLink>
        </div>
      </div>
    </section>
  );
}
