import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import ContactForm from "./contact-form";

export const metadata: Metadata = {
  title: "Contact | Sigmoid",
  description: "Tell Sigmoid what you're building.",
};

const talkLinks = [
  { label: "WhatsApp Us", href: "https://wa.me/919892651973" },
  { label: "Schedule a Call", href: "https://calendly.com/thesigmoidstudio/30min" },
];

const talkButtonClass = cn(
  buttonVariants({ variant: "outline" }),
  "w-full sm:flex-1 bg-black text-white border-white text-base md:text-lg py-6 rounded-full hover:bg-gray-900 hover:text-white"
);

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <header className="p-6">
        <Link href="/" className="text-white font-bold text-4xl">
          Sigmoid
        </Link>
      </header>

      <main className="px-6 py-12 md:py-20">
        <div className="max-w-xl mx-auto space-y-10">
          <h1 className="text-3xl md:text-5xl font-light italic leading-tight text-center">
            contact us
          </h1>

          <div className="flex flex-col sm:flex-row gap-4">
            {talkLinks.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={talkButtonClass}
              >
                {label}
              </Link>
            ))}
          </div>

          <p className="text-gray-300 text-lg leading-relaxed text-center">
            or tell us what you&apos;re building and we&apos;ll get back to you by email.
          </p>

          <ContactForm />
        </div>
      </main>
    </div>
  );
}
