"use client";

import { motion } from "framer-motion";
import { MousePointerClick, Users, Send } from "lucide-react";
import { Container } from "@/components/ui/container";

const steps = [
  {
    icon: MousePointerClick,
    title: "Choisissez le service",
    body:
      "Envoi d'argent via Orange Money ou recharge de crédit mobile. Sélection en un clic."
  },
  {
    icon: Users,
    title: "Entrez les informations",
    body:
      "Numéro du bénéficiaire, montant et mode de paiement. Conversion EUR ↔ XOF en temps réel."
  },
  {
    icon: Send,
    title: "Envoyez en toute sécurité",
    body:
      "Paiement Visa/Mastercard via Stripe. Confirmation et suivi instantanés."
  }
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative">
      <Container className="py-20 sm:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Comment ça marche</span>
          <h2 className="heading-lg mt-4">
            Trois étapes pour envoyer vers le Mali
          </h2>
          <p className="mt-4 text-ink-600">
            Une expérience pensée pour être la plus rapide et la plus rassurante possible,
            sur mobile comme sur desktop.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative overflow-hidden rounded-3xl border border-ink-100 bg-white p-6 shadow-card transition-transform hover:-translate-y-1"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-hero text-white shadow-glow">
                  <s.icon className="h-5 w-5" />
                </span>
                <span className="font-display text-sm font-semibold uppercase tracking-widest text-ink-500">
                  Étape 0{i + 1}
                </span>
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-ink-900">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">{s.body}</p>

              <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-orange-100/60 opacity-0 blur-2xl transition-opacity group-hover:opacity-100" />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
