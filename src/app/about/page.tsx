import type { Metadata } from "next";
import Image from "next/image";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { TextLink } from "@/components/ui/TextLink";
import { education, profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "About",
  description: "Moni Kumari - CSE (Data Science) undergraduate at CMR Institute of Technology, Bengaluru, building production software, database internals and reliable AI systems.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="container-page pt-16 sm:pt-20">
      <div className="grid gap-12 lg:grid-cols-[1fr_18rem] lg:gap-20">
        <div className="max-w-2xl">
          <p className="eyebrow">About</p>
          <h1 className="mt-4 flex flex-wrap items-baseline gap-x-4"><span className="label-strip -rotate-2 text-5xl sm:text-6xl">hi!</span><span className="font-hand -rotate-2 text-6xl text-berry sm:text-7xl">I&apos;m Moni.</span></h1>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-fg-2">
            <p>
              I&apos;m a Computer Science &amp; Engineering (Data Science) undergraduate at CMR Institute of Technology,
              Bengaluru, graduating in 2028.
            </p>
            <p>
              I enjoy building software that goes past the prototype. That has meant launching UniTrack, a paid attendance
              app that real students use; writing Quarry, a SQL query engine, from the lexer up; and building AI systems
              like RetryRight and Debug Squad where the model&apos;s output is checked by code, tests or policy before
              anything acts on it.
            </p>
            <p>
              My interests span backend engineering, database internals, applied AI and developer tools. I&apos;m most
              interested in how software can be made faster, more reliable and genuinely useful - and in being honest about
              where it isn&apos;t yet.
            </p>
            <p>
              Away from the keyboard I play basketball and make art.
            </p>
            <p>
              I&apos;m looking for 2027 internships in software engineering, backend, AI engineering and data engineering.
            </p>
          </div>

          <div className="mt-10 border-t border-line pt-8">
            <h2 className="font-mono text-xs text-fg-3">Get in touch</h2>
            <div className="mt-4">
              <CopyEmail email={profile.email} />
            </div>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
              <TextLink href={profile.links.linkedin} muted>LinkedIn</TextLink>
              <TextLink href={profile.links.github} muted>GitHub</TextLink>
              <TextLink href={profile.resume} muted>Résumé (PDF)</TextLink>
            </div>
          </div>
        </div>

        <aside className="space-y-8">
          <Image
            src={profile.photo}
            alt="Portrait of Moni Kumari"
            width={576}
            height={576}
            sizes="(min-width: 1024px) 288px, 60vw"
            priority
            className="aspect-square w-full max-w-72 rounded-lg object-cover"
          />
          <dl className="space-y-4 font-mono text-xs">
            <div>
              <dt className="text-fg-3">Studying</dt>
              <dd className="mt-1 leading-relaxed text-fg">{education.degree}</dd>
            </div>
            <div>
              <dt className="text-fg-3">At</dt>
              <dd className="mt-1 text-fg">{education.school}</dd>
            </div>
            <div>
              <dt className="text-fg-3">Graduating</dt>
              <dd className="mt-1 text-fg">2028 · CGPA {education.cgpa}</dd>
            </div>
            <div>
              <dt className="text-fg-3">Based in</dt>
              <dd className="mt-1 text-fg">{profile.location}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
}
