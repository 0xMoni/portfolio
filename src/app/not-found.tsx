import { TextLink } from "@/components/ui/TextLink";

export default function NotFound() {
  return (
    <div className="container-page py-32">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight text-fg">This page doesn&apos;t exist.</h1>
      <div className="mt-6 flex gap-6">
        <TextLink href="/">Home</TextLink>
        <TextLink href="/work">Work</TextLink>
      </div>
    </div>
  );
}
