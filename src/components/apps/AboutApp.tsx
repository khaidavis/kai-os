import RevealHeadline from "@/components/os/RevealHeadline";
import { contactLinks } from "@/lib/portfolio";

export default function AboutApp() {
  return (
    <div className="flex flex-col gap-3.5 p-6">
      <RevealHeadline
        text="I build backends that don't double-book."
        className="text-[40px] font-black leading-[0.98] tracking-tight"
      />
      <p className="text-[15px] leading-relaxed">
        Computing student at UTech, Jamaica, graduating May 2027. I build secure Java backends and the
        Next.js interfaces on top of them.
      </p>
      <p className="text-[15px] leading-relaxed">
        Off the keyboard I cook, run a bar and play ball. Hospitality work at resorts abroad taught me to
        stay calm under pressure and look after the people I build for.
      </p>
      <span className="font-mono text-xs font-semibold">COMPUTING STUDENT · UTECH, JAMAICA</span>
      <div className="flex flex-wrap gap-2.5">
        {contactLinks.map((contact) => (
          <a
            key={contact.label}
            data-cursor="OPEN"
            href={contact.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-11 items-center border-[3px] border-line px-4 font-mono text-[13px] font-semibold"
          >
            {contact.label.toUpperCase()}
          </a>
        ))}
      </div>
    </div>
  );
}
