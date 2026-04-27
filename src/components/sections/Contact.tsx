"use client";

import { useState, useRef } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import AnimatedSection, { StaggerGroup, StaggerItem } from "@/components/AnimatedSection";
import CopyEmailButton from "../ui/CopyEmailButton";
import Toast from "../ui/Toast";
import type { Dictionary } from "@/lib/dictionaries/types";

interface ContactProps {
  dict: Dictionary;
}

export default function Contact({ dict }: ContactProps) {
  const { personalInfo, common } = dict;

  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  const sendEmail = async (e: React.FormEvent) => {
    e.preventDefault();

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setToast({
        message: common.toastMissingConfig,
        type: "error",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.sendForm(serviceId, templateId, formRef.current!, publicKey);

      setToast({
        message: common.toastSuccess,
        type: "success",
      });
      formRef.current?.reset();
    } catch (error) {
      console.error("EmailJS Error:", error);
      setToast({
        message: common.toastError,
        type: "error",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-32 border-t border-[var(--border-color)] bg-[var(--background)] scroll-mt-24">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <div className="flex flex-col justify-center">
            <AnimatedSection
              as="h2"
              className="text-3xl md:text-5xl font-bold tracking-tight text-[var(--text-primary)] mb-6"
            >
              {common.contactTitle}
            </AnimatedSection>

            <AnimatedSection
              as="p"
              delay={0.08}
              className="text-lg text-[var(--text-secondary)] mb-8 md:mb-12 max-w-md leading-relaxed"
            >
              {common.contactDescription}
            </AnimatedSection>

            <div className="space-y-8">
              <AnimatedSection delay={0.12}>
                <div className="flex flex-col gap-2">
                  <span className="text-sm font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                    {common.emailTitle}
                  </span>
                  <div className="flex items-center gap-2 bg-[var(--surface)] border border-[var(--border-color)] px-3 py-2 rounded-lg">
                    <div className="min-w-0 flex-1 overflow-hidden">
                      <span className="block text-sm md:text-xl text-[var(--text-primary)] truncate font-medium">
                        {personalInfo.email}
                      </span>
                    </div>
                    <CopyEmailButton
                      email={personalInfo.email}
                      copyText={common.emailCopied}
                      defaultText={common.emailNotCopied}
                      iconSize={16}
                      className="p-2 border-0 bg-transparent hover:bg-[var(--background)] hover:border-0"
                    />
                  </div>
                </div>
              </AnimatedSection>

              <AnimatedSection delay={0.16}>
                <div className="flex flex-col gap-2">
                  <span className="text-sm font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                    {common.socialsTitle}
                  </span>
                  <div className="flex flex-wrap gap-x-8 gap-y-4">
                    {personalInfo.socialLinks.map((link) => (
                      <a
                        key={link.name}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-1.5 text-base md:text-lg font-medium text-[var(--text-primary)] hover:text-[var(--text-secondary)] transition-colors"
                      >
                        {link.name}
                        <FiArrowUpRight
                          className="text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          size={16}
                        />
                      </a>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>

          <AnimatedSection delay={0.1}>
            <form
              ref={formRef}
              onSubmit={sendEmail}
              className="bg-[var(--surface)] border border-[var(--border-color)] p-6 md:p-10 rounded-2xl shadow-xl"
            >
              <StaggerGroup className="space-y-6">
                <StaggerItem>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="user_name" className="text-sm font-semibold text-[var(--text-primary)]">
                      {common.formName}
                    </label>
                    <input
                      type="text"
                      id="user_name"
                      name="name"
                      required
                      placeholder={common.formNamePlaceholder}
                      className="w-full px-4 py-3 bg-[var(--background)] border border-[var(--border-color)] rounded-lg focus:outline-none focus:border-[var(--text-primary)] transition-colors"
                    />
                  </div>
                </StaggerItem>

                <StaggerItem>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="user_email" className="text-sm font-semibold text-[var(--text-primary)]">
                      {common.formEmail}
                    </label>
                    <input
                      type="email"
                      id="user_email"
                      name="email"
                      required
                      placeholder={common.formEmailPlaceholder}
                      className="w-full px-4 py-3 bg-[var(--background)] border border-[var(--border-color)] rounded-lg focus:outline-none focus:border-[var(--text-primary)] transition-colors"
                    />
                  </div>
                </StaggerItem>

                <StaggerItem>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="message" className="text-sm font-semibold text-[var(--text-primary)]">
                      {common.formMessage}
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      placeholder={common.formMessagePlaceholder}
                      className="w-full px-4 py-3 bg-[var(--background)] border border-[var(--border-color)] rounded-lg focus:outline-none focus:border-[var(--text-primary)] transition-colors resize-none"
                    />
                  </div>
                </StaggerItem>

                <StaggerItem>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-[var(--text-primary)] text-[var(--background)] font-bold rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
                  >
                    {isSubmitting ? common.formSubmitting : common.formSubmit}
                  </button>
                </StaggerItem>
              </StaggerGroup>
            </form>
          </AnimatedSection>
        </div>
      </div>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          isVisible={true}
          onClose={() => setToast(null)}
        />
      )}
    </section>
  );
}
