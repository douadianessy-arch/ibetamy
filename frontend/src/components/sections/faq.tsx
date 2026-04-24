"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { Container } from "@/components/ui/container";

const items = [
  {
    q: "Combien coûte un transfert avec Ikawari ?",
    a: "Nous appliquons des frais fixes de 1 € par transaction, quel que soit le montant envoyé. Aucun frais caché, aucun supplément sur le taux de change."
  },
  {
    q: "Quelles sont les limites d'envoi ?",
    a: "Pour un compte vérifié, vous pouvez envoyer jusqu'à 2 000 € par transaction et 10 000 € par mois. Des plafonds plus élevés sont disponibles sur demande pour les entreprises."
  },
  {
    q: "Comment mes paiements sont-ils sécurisés ?",
    a: "Tous les paiements sont traités via Stripe, avec chiffrement TLS et 3-D Secure 2. Vos numéros de carte ne sont jamais stockés sur nos serveurs — ils sont tokenisés."
  },
  {
    q: "Quels opérateurs Mali sont pris en charge ?",
    a: "Nous livrons directement sur Orange Money Mali. La recharge de crédit mobile fonctionne sur les principaux opérateurs maliens."
  },
  {
    q: "Comment contacter le support ?",
    a: "Notre équipe répond 7j/7 via le formulaire de contact ou par email à support@ikawari.com. Temps de réponse moyen : moins de 2 heures en journée."
  }
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative">
      <Container className="py-20 sm:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">FAQ</span>
          <h2 className="heading-lg mt-4">Les réponses à vos questions</h2>
          <p className="mt-4 text-ink-600">
            Frais, limites, sécurité, support — tout est ici. Si votre question n'y figure pas,
            écrivez-nous.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-3xl divide-y divide-ink-100 overflow-hidden rounded-3xl border border-ink-100 bg-white shadow-card">
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left hover:bg-ink-50/60"
                >
                  <span className="font-display text-base font-medium text-ink-900 sm:text-lg">
                    {item.q}
                  </span>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-ink-100 bg-white text-ink-700">
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-sm leading-relaxed text-ink-600">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
