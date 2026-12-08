"use client";

import { type FormEvent, useState } from "react";
import { Send } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const FIELD_CLASS = "rounded border-input px-3 py-2 text-sm";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const resetSubmitted = () => {
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <section
      id="contact"
      className="scroll-mt-16 flex flex-col items-center text-center gap-3 pt-4 pb-6"
    >
      <Badge className="h-6 rounded px-3 text-xs font-medium">Contact</Badge>

      <h2 className="text-[28px] sm:text-4xl font-bold leading-[32px] sm:leading-[40px] tracking-[-0.5px] sm:tracking-[-1px] text-foreground text-balance">
        Get in Touch
      </h2>

      <p className="text-base leading-6 text-muted-foreground max-w-prose text-pretty">
        Have a project or an idea? Send me a message below, or find{" "}
        <a
          href="https://github.com/regieadhiar"
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="DM"
          className="underline underline-offset-4 text-foreground hover:opacity-80"
        >
          my code and contact links on GitHub
        </a>
        .
      </p>

      <Card
        size="sm"
        className="mt-1 w-full max-w-lg gap-0 rounded-md py-0 text-left ring-border"
      >
        <form onSubmit={handleSubmit} className="flex flex-col gap-3 p-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <Label htmlFor="contact-name" className="text-xs font-medium">
                Name
              </Label>
              <Input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  resetSubmitted();
                }}
                placeholder="Your name"
                className={FIELD_CLASS}
              />
            </div>

            <div className="flex flex-col gap-1">
              <Label htmlFor="contact-email" className="text-xs font-medium">
                Email
              </Label>
              <Input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  resetSubmitted();
                }}
                placeholder="you@email.com"
                className={FIELD_CLASS}
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <Label htmlFor="contact-message" className="text-xs font-medium">
              Message
            </Label>
            <Textarea
              id="contact-message"
              rows={3}
              required
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                resetSubmitted();
              }}
              placeholder="Tell me about your project or idea..."
              className={`${FIELD_CLASS} min-h-20`}
            />
          </div>

          <div className="flex items-center justify-between gap-3 pt-1">
            <span
              aria-live="polite"
              className="text-xs font-medium text-muted-foreground"
            >
              {submitted
                ? "Message sent — thanks for reaching out!"
                : "Replies within 24 hours"}
            </span>
            <Button
              type="submit"
              size="sm"
              data-cursor="Send"
              className="h-9 gap-1.5 rounded-md px-4 text-sm"
            >
              <Send className="size-4" aria-hidden="true" />
              <span>Send Message</span>
            </Button>
          </div>
        </form>
      </Card>
    </section>
  );
}
