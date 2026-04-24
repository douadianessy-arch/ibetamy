"use client";

import { motion } from "framer-motion";
import { Banknote, Smartphone, CreditCard, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";

const services = [
  {
    icon: Banknote,
    title: "Envoi d'argent",
    body:
      "Virez jusqu'à plusieurs centaines d'euros vers n'importe quel compte Orange Money au Mali, avec 1 € de frais fixes.",
    tag: "Orange Money",
    tagClass: "bg-orange-100 text-orange-700 ring-1 ring-orange-100"
  },
  {
    icon: Smartphone,
    title: "Recharge de crédit",
    body:
      "Rechargez le crédit mobile de vos proches en quelques secondes. Tous les opérateurs compatibles Orange Mali.",
    tag: "Crédit mobile",
    tagClass: "bg-ink-50 text-ink-700 ring-1 ring-ink-100"
  },
  {
    icon: CreditCard,
    title: "Paiements sécurisés",
    body:
      "Cartes Visa et Mastercard acceptées via Stripe. Tokenisation, 3-D Secure 2 et conformité PCI DSS.",
    tag: "Visa · Mastercard",
    tagClass: "bg-ink-900/5 text-ink-800 ring-1 ring-ink-100"
  }
];

export function Services() {
  return (
    <section id="services" className="relative">
      <Container className="py-20 sm:py-28">
        <div className="grid items-end gap-8 md:grid-cols-2">
          <div>
            <span className="eyebrow">Nos services</span>
            <h2 className="heading-lg mt-4">
              Tout ce dont vous avez besoin pour envoyer au Mali
            </h2>
          </div>
          <p className="text-ink-600 md:justify-self-end md:text-right">
            Une plateforme unique pour l'argent et le crédit, pensée pour la rapidité
            et la transparence des frais.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative overflow-hidden rounded-3xl border border-ink-100 bg-white p-7 shadow-card transition-transform hover:-translate-y-1"
            >
              <div
                className="absolute right-5 top-5 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium"
                style={{}}
              >
                <span className={`rounded-full px-3 py-1 ${s.tagClass}`}>{s.tag}</span>
              </div>
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-hero text-white shadow-glow">
                <s.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-6 font-display text-xl font-semibold text-ink-900">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">{s.body}</p>
              <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-ink-700 transition-colors group-hover:text-orange-600">
                En savoir plus <ArrowUpRight className="h-4 w-4" />
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
