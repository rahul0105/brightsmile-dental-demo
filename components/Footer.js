import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-ink/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 text-sm text-ink/60 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {site.name}. {site.tagline}.
        </p>
        <p>
          Demo website built by{" "}
          <a href={site.builtBy.url} className="font-semibold text-ink underline underline-offset-4">
            {site.builtBy.name}
          </a>
        </p>
      </div>
    </footer>
  );
}
