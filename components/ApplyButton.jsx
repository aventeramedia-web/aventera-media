// Turns on once the role has an applyUrl in lib/careers.js.
export default function ApplyButton({ role }) {
  if (role.applyUrl) {
    return (
      <a
        href={role.applyUrl}
        target={role.applyUrl.startsWith('http') ? '_blank' : undefined}
        rel="noopener noreferrer"
        className="inline-block rounded-full bg-gradient-to-br from-redBright to-wine px-7 py-3.5 text-[15px] font-medium tracking-[-0.01em] text-paper transition-transform hover:scale-[1.03]"
      >
        Apply for this role
      </a>
    );
  }

  return (
    <span
      aria-disabled="true"
      className="inline-block cursor-not-allowed rounded-full border border-paper/15 px-7 py-3.5 text-[15px] font-medium tracking-[-0.01em] text-paper/45"
    >
      Applications opening soon
    </span>
  );
}
