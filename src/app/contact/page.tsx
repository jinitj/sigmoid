import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import ContactForm from "./contact-form";

export const metadata: Metadata = {
  title: "Contact | Sigmoid",
  description: "Tell Sigmoid what you're building.",
};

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
          <div className="space-y-4 text-center">
            <h1 className="text-3xl md:text-5xl font-light italic leading-tight">
              contact us
            </h1>
            <p className="text-gray-300 text-lg leading-relaxed">
              tell us what you&apos;re building and we&apos;ll get back to you by email.
            </p>
          </div>

          <ContactForm />

          <div className="space-y-6 text-center">
            <p className="text-gray-400">prefer to talk?</p>
            <Button
              asChild
              variant="outline"
              className="w-full bg-black text-white border-white text-base md:text-lg py-6 rounded-full hover:bg-gray-900 hover:text-white"
            >
              <Link
                href="https://calendly.com/thesigmoidstudio/30min"
                target="_blank"
                rel="noopener noreferrer"
              >
                Schedule a Call
              </Link>
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
