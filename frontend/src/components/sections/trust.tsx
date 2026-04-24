"use client";

import { motion } from "framer-motion";
import { Lock, ShieldCheck, Eye, BadgeCheck } from "lucide-react";
import { Container } from "@/components/ui/container";

const pillars = [
  {
    icon: Lock,
    title: "Chiffrement de bout en bout",
    body: "TLS 1.3 partout et tokenisation des données carte. Rien ne transite en clair."
  },
  {
    icon: ShieldCheck,
    title: "Conformité PCI DSS",
    body: "Notre infrastructure et nos partenaires paiement sont conformes aux plus hauts standards."
  },
  {
    icon: Eye,
    title: "Détection de fraude",
    body: "Règles anti-fraude, empreintes device et alertes en temps réel sur chaque transaction."
  },
  {
    icon: BadgeCheck,
    title: "Audits réguliers",
    body: "Pentests annuels et audits de sécurité par des cabinets indépendants."
  }
];

export function Trust() {
  return (
    <section id="trust" className="relative isolate overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-ink"
      />
      <div className="noise-overlay" aria-hidden />

      <Container className="py-20 sm:py-28 text-white">
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div className="space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-white/80 ring-1 ring-inset ring-white/15">
              <ShieldCheck className="h-3.5 w-3.5" /> Confiance & sécurité
            </span>
            <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Une plateforme fintech construite sur la sécurité et la transparence.
            </h2>
            <p className="max-w-xl text-white/75">
              Ikawari prend la sécurité très au sérieux. Chaque transaction est chiffrée,
              surveillée et tracée. Nous ne stockons jamais vos numéros de carte — la
              tokenisation est assurée par notre partenaire Stripe.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <TrustBadge label="SSL / TLS 1.3" />
              <TrustBadge label="PCI DSS ready" />
              <TrustBadge label="3-D Secure 2" />
              <TrustBadge label="RGPD" />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {pillars.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-white ring-1 ring-white/20">
                  <p.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold">{p.title}</h3>
                <p className="mt-1 text-sm text-white/75">{p.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

function TrustBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white/90 ring-1 ring-inset ring-white/15">
      <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
      {label}
    </span>
  );
}
