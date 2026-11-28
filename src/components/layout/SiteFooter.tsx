import Link from "next/link";
import { profile } from "@/content/profile";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="container-page flex flex-col gap-6 py-10 text-sm text-fg-3 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}. Designed and built in Bengaluru.
        </p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          <li><Link href="/work" className="hover:text-fg">Work</Link></li>
          <li><Link href="/about" className="hover:text-fg">About</Link></li>
          <li><a href={profile.links.github} className="hover:text-fg" target="_blank" rel="noopener noreferrer">GitHub</a></li>
          <li><a href={profile.links.linkedin} className="hover:text-fg" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          <li><a href={profile.links.x} className="hover:text-fg" target="_blank" rel="noopener noreferrer">X</a></li>
          <li><a href={profile.resume} className="hover:text-fg" target="_blank" rel="noopener noreferrer">Résumé</a></li>
        </ul>
      </div>
    </footer>
  );
}
