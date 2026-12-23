import { Button } from "@/components/button";

export default function NotFound() {
  return (
    <section className="shell flex min-h-[70vh] flex-col items-start justify-center pt-16">
      <h1 className="section-title">This page doesn&rsquo;t exist</h1>
      <p className="mb-7 mt-3 text-ink-2">The link may be old, or the address may have a typo.</p>
      <Button href="/#work" variant="primary">
        View Projects
      </Button>
    </section>
  );
}
