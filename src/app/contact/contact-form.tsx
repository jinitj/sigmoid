"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";

const ENDPOINT = "https://api.web3forms.com/submit";
// Web3Forms access keys are public: they only identify the inbox to deliver to.
const ACCESS_KEY = "550def2c-2901-4852-a8bb-150c4625ac85";

const fieldClass =
  "w-full rounded-xl border border-gray-700 bg-black px-4 py-3 text-base text-white outline-none transition-colors focus:border-white focus:ring-1 focus:ring-white";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");

    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message);
      form.reset();
      setStatus("sent");
    } catch (error) {
      console.error("Contact form submission failed", error);
      setStatus("error");
    }
  }

  // The action and method keep the form working if JavaScript doesn't load.
  return (
    <form action={ENDPOINT} method="POST" onSubmit={handleSubmit} className="space-y-6">
      <input type="hidden" name="access_key" value={ACCESS_KEY} />
      <input type="hidden" name="subject" value="New enquiry from sigmoid.studio" />
      <input type="hidden" name="from_name" value="Sigmoid website" />
      {/* Honeypot: people never see this, so a ticked box means a bot. */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

      <div className="space-y-2">
        <label htmlFor="name" className="block text-gray-300">name</label>
        <input id="name" type="text" name="name" autoComplete="name" required className={fieldClass} />
      </div>

      <div className="space-y-2">
        <label htmlFor="email" className="block text-gray-300">email</label>
        <input id="email" type="email" name="email" autoComplete="email" required className={fieldClass} />
      </div>

      <div className="space-y-2">
        <label htmlFor="message" className="block text-gray-300">what are you building?</label>
        <textarea id="message" name="message" rows={5} required className={fieldClass} />
      </div>

      <Button
        type="submit"
        variant="outline"
        disabled={status === "sending"}
        className="w-full bg-white text-black border-white text-base md:text-lg py-6 rounded-full hover:bg-gray-100"
      >
        {status === "sending" ? "Sending..." : "Send Message"}
      </Button>

      <p role="status" className="min-h-6 text-center">
        {status === "sent" && (
          <span className="text-green-400">thanks, your message is on its way to us.</span>
        )}
        {status === "error" && (
          <span className="text-red-400">
            that didn&apos;t send. please try again, or use one of the buttons above.
          </span>
        )}
      </p>
    </form>
  );
}
