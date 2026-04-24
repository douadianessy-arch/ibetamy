"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MessageSquare, Send, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/container";

export function Contact() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 900);
  }

  return (
    <section id="contact" className="relative">
      <Container className="py-20 sm:py-28">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <span className="eyebrow">Support</span>
            <h2 className="heading-lg">Une question ? On vous répond vite.</h2>
            <p className="max-w-lg text-ink-600">
              Notre équipe est basée en Europe et répond en français, bambara et anglais. Nous
              vous répondons en moyenne en moins de 2 heures en journée.
            </p>

            <ul className="space-y-3 pt-2">
              <li className="flex items-center gap-3 text-sm">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-orange-50 text-orange-600">
                  <Mail className="h-4 w-4" />
                </span>
                <a
                  href="mailto:support@ikawari.com"
                  className="font-medium text-ink-900 hover:text-orange-600"
                >
                  support@ikawari.com
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-ink-900/5 text-ink-700">
                  <MessageSquare className="h-4 w-4" />
                </span>
                <span className="text-ink-700">Chat en direct depuis le dashboard</span>
              </li>
            </ul>
          </div>

          <motion.form
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl border border-ink-100 bg-white p-6 shadow-card sm:p-8"
          >
            {sent ? (
              <div
                role="status"
                className="flex min-h-[320px] flex-col items-center justify-center text-center"
              >
                <span className="grid h-14 w-14 place-items-center rounded-full bg-green-50 text-green-600">
                  <CheckCircle2 className="h-7 w-7" />
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold">Message envoyé</h3>
                <p className="mt-1 max-w-xs text-sm text-ink-600">
                  Nous revenons vers vous au plus vite, merci !
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Nom" name="name" required />
                  <Field label="Email" name="email" type="email" required />
                </div>
                <Field label="Sujet" name="subject" required />
                <div>
                  <label
                    htmlFor="message"
                    className="mb-1.5 block text-sm font-medium text-ink-800"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    className="input resize-y"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full disabled:opacity-60"
                >
                  {loading ? (
                    "Envoi…"
                  ) : (
                    <>
                      Envoyer <Send className="h-4 w-4" />
                    </>
                  )}
                </button>
                <p className="text-center text-xs text-ink-500">
                  En envoyant ce formulaire, vous acceptez notre politique de confidentialité.
                </p>
              </div>
            )}
          </motion.form>
        </div>
      </Container>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-ink-800">
        {label}
      </label>
      <input id={name} name={name} type={type} required={required} className="input" />
    </div>
  );
}
