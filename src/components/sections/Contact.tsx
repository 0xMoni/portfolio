import { profile } from "@/content/profile";
import { CopyEmail } from "../ui/CopyEmail";
import { TextLink } from "../ui/TextLink";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="container-page scroll-mt-20 py-20">
      <div className="rounded-xl border border-line bg-bg-2 px-6 py-12 sm:px-12 sm:py-16">
        <p className="eyebrow">06 — Contact</p>
        <h2 id="contact-title" className="mt-4 max-w-[20ch] text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
          Let&apos;s build something meaningful.
        </h2>
        <p className="mt-4 max-w-xl leading-relaxed text-fg-2">
          I&apos;m open to 2027 internships in software, backend, AI and data engineering. If you&apos;d like to talk about
          my work or an opportunity, email is the fastest way to reach me.
        </p>
        <div className="mt-8">
          <CopyEmail email={profile.email} />
        </div>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
          <TextLink href={profile.links.linkedin} muted>LinkedIn</TextLink>
          <TextLink href={profile.links.github} muted>GitHub</TextLink>
          <TextLink href={profile.resume} muted>Résumé (PDF)</TextLink>
        </div>
      </div>
    </section>
  );
}
