export default function AuthorCard({ author }) {
  return (
    <aside
      id="author"
      aria-label="About the author"
      className="mt-12 flex scroll-mt-28 items-center gap-4 rounded-2xl border border-paper/10 bg-gradient-to-b from-[#171514] to-black p-4 md:px-5"
    >
      <span
        aria-hidden="true"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-redBright to-wine font-heading text-sm text-paper"
      >
        {author.initials}
      </span>
      <div className="min-w-0 flex-1 text-sm">
        <p className="text-paper">
          {author.name} <span className="block text-paper/60 sm:inline"><span className="hidden sm:inline">· </span>{author.role}</span>
        </p>
        <p className="mt-0.5 text-paper/60">{author.bio}</p>
      </div>
      <a
        href={author.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${author.name} on LinkedIn`}
        className="shrink-0 text-sm text-paper underline decoration-redBright underline-offset-4 transition-colors hover:text-redBright"
      >
        LinkedIn
      </a>
    </aside>
  );
}
