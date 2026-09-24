import Link from "next/link";

const socialLinks = [
  { label: "GitHub", href: "https://github.com/kex" },
  { label: "LinkedIn", href: "https://linkedin.com/in/kex" },
  { label: "Email", href: "mailto:hello@kex.dev" },
];

export default function Footer() {
  return (
    <footer className="relative z-10 mt-20 border-t border-white/10">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#ff9f43]/50 to-transparent" />
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-10 sm:flex-row sm:justify-between sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#ff9f43] via-[#ffbf69] to-[#7c87ff] text-sm font-bold text-slate-950">
            K
          </div>
          <span className="text-sm text-slate-400">
            © {new Date().getFullYear()} Kex. Crafted with care.
          </span>
        </div>

        <div className="flex items-center gap-5">
          {socialLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              target={link.href.startsWith("mailto") ? undefined : "_blank"}
              rel={
                link.href.startsWith("mailto")
                  ? undefined
                  : "noopener noreferrer"
              }
              className="text-sm text-slate-400 transition hover:text-[#ffbf69]"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}

