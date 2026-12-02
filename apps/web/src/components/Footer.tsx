import Image from "next/image";
import { InstagramIcon, MailIcon } from "@/components/SocialIcons";

export function Footer() {
  return (
    <footer className="mx-auto max-w-[1200px] px-5 pt-6 pb-24 sm:px-8 sm:pb-24">
      <div className="flex flex-col gap-6 rounded-[20px] bg-locro-surface-dark px-7 py-8 text-locro-ink-on-dark sm:flex-row sm:items-center sm:justify-between sm:px-10">
        <div className="flex flex-col gap-2">
          <div className="inline-flex items-center">
            <Image
              src="/brand/isotipo-compact-dark.svg"
              alt=""
              aria-hidden="true"
              width={40}
              height={40}
              className="h-9 w-9 shrink-0 -translate-y-[1px]"
            />
            <Image
              src="/brand/logo-dark.svg"
              alt="{ locro. }"
              width={124}
              height={32}
              className="-ml-5 h-8 w-auto"
            />
          </div>
          <p className="font-mono text-[12.5px] text-locro-sand">
            ia &amp; software a medida_
          </p>
        </div>

        <div className="flex flex-col gap-3 text-[14px] text-locro-ink-on-dark/90 sm:items-end">
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="mailto:somoslocro@gmail.com"
              className="inline-flex items-center gap-2 transition-colors hover:text-locro-maize focus:outline-none focus-visible:ring-2 focus-visible:ring-locro-accent focus-visible:ring-offset-2 focus-visible:ring-offset-locro-surface-dark rounded-md"
            >
              <MailIcon />
              <span>somoslocro@gmail.com</span>
            </a>
            <a
              href="https://instagram.com/somoslocro"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-locro-maize focus:outline-none focus-visible:ring-2 focus-visible:ring-locro-accent focus-visible:ring-offset-2 focus-visible:ring-offset-locro-surface-dark rounded-md"
            >
              <InstagramIcon />
              <span>@somoslocro</span>
            </a>
          </div>
          <p className="font-mono text-[12px] text-locro-sand/75">
            © 2026 {`{ locro. }`} · locro.com.ar
          </p>
        </div>
      </div>
    </footer>
  );
}
