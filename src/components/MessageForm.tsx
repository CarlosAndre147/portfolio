"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import StripeButton, { type ButtonState } from "./StripeButton";
import { burst } from "@/lib/burst";
import type { formCopy } from "@/lib/client-copy";

export default function MessageForm({ copy: ui }: { copy: ReturnType<typeof formCopy> }) {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<ButtonState>("idle");
  const [error, setError] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const send = useRef<HTMLButtonElement>(null);
  const timer = useRef(0);
  const id = useId();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const toggle = () => {
    setOpen(!open);
    if (!open) {
      window.setTimeout(() => form.current?.querySelector("input")?.focus(), 60);
    }
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (state === "busy" || !form.current) return;
    setError("");

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
    if (!serviceId || !templateId || !publicKey) {
      setError(ui.formNoConfig);
      return;
    }

    setState("busy");
    try {
      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.sendForm(serviceId, templateId, form.current, publicKey);
      form.current.reset();
      setState("done");
      const box = send.current?.getBoundingClientRect();
      if (box) burst(box.left + box.width / 2, box.top + box.height / 2);
      timer.current = window.setTimeout(() => setState("idle"), 3200);
    } catch {
      setState("idle");
      setError(ui.formError);
    }
  };

  return (
    <div className="write">
      <button
        type="button"
        className="write-toggle"
        aria-expanded={open}
        aria-controls={`${id}-form`}
        onClick={toggle}
      >
        {ui.openForm}
        <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
          <path d="M10 3V17" />
          <path d="M3 10H17" />
        </svg>
      </button>
      <div id={`${id}-form`} className="write-fold" data-open={open} inert={!open}>
        <form ref={form} onSubmit={handleSubmit}>
          <label htmlFor={`${id}-name`}>{ui.formName}</label>
          <input id={`${id}-name`} name="name" autoComplete="name" required />
          <label htmlFor={`${id}-email`}>{ui.formEmail}</label>
          <input id={`${id}-email`} name="email" type="email" autoComplete="email" required />
          <label htmlFor={`${id}-message`}>{ui.formMessage}</label>
          <textarea id={`${id}-message`} name="message" rows={4} required />
          <StripeButton
            ref={send}
            type="submit"
            state={state}
            idle={ui.formSend}
            busy={ui.formSending}
            done={ui.formSent}
          />
          <p className="write-status" role="status">
            {error}
            {state === "done" && <span className="sr-only">{ui.formSent}</span>}
          </p>
        </form>
      </div>
    </div>
  );
}
