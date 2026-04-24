"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/container";

type Testimonial = {
  name: string;
  role: string;
  avatar: string;
  rating: number;
  body: string;
};

const testimonials: Testimonial[] = [
  {
    name: "Aminata Diarra",
    role: "Diaspora malienne · Paris",
    avatar: "https://i.pravatar.cc/100?img=47",
    rating: 5,
    body:
      "J'envoie tous les mois à ma mère à Bamako. Avant je payais 8 €, maintenant c'est 1 € et ça arrive en 30 secondes. Bluffant."
  },
  {
    name: "Mamadou Cissé",
    role: "Commerçant · Lyon",
    avatar: "https://i.pravatar.cc/100?img=12",
    rating: 5,
    body:
      "L'interface est très claire, et les frais fixes sont un vrai soulagement. J'ai arrêté d'utiliser les autres services."
  },
  {
    name: "Fatoumata Keita",
    role: "Étudiante · Bruxelles",
    avatar: "https://i.pravatar.cc/100?img=32",
    rating: 5,
    body:
      "Recharger le crédit de mon frère prend littéralement deux clics. Et le support répond vite quand j'ai une question."
  }
];

export function Testimonials() {
  const [i, setI] = useState(0);
  const t = testimonials[i];

  return (
    <section className="relative">
      <Container className="py-20 sm:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Témoignages</span>
          <h2 className="heading-lg mt-4">Ils font confiance à Ikawari</h2>
          <p className="mt-4 text-ink-600">
            Plus de 12 000 transferts traités avec succès pour notre communauté.
          </p>
        </div>

        <div className="relative mt-14">
          <AnimatePresence mode="wait">
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="mx-auto max-w-3xl rounded-3xl border border-ink-100 bg-white p-8 shadow-card"
            >
              <div className="flex items-center gap-1 text-orange-500">
                {Array.from({ length: t.rating }).map((_, k) => (
                  <Star key={k} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-5 font-display text-xl leading-relaxed text-ink-900 sm:text-2xl">
                « {t.body} »
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="h-11 w-11 rounded-full object-cover ring-2 ring-white"
                />
                <div>
                  <div className="font-medium text-ink-900">{t.name}</div>
                  <div className="text-sm text-ink-500">{t.role}</div>
                </div>
              </figcaption>
            </motion.figure>
          </AnimatePresence>

          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              type="button"
              aria-label="Témoignage précédent"
              onClick={() => setI((p) => (p - 1 + testimonials.length) % testimonials.length)}
              className="grid h-10 w-10 place-items-center rounded-full border border-ink-100 bg-white shadow-soft hover:bg-ink-50"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-1.5">
              {testimonials.map((_, k) => (
                <button
                  key={k}
                  aria-label={`Voir témoignage ${k + 1}`}
                  onClick={() => setI(k)}
                  className={`h-1.5 rounded-full transition-all ${
                    k === i ? "w-6 bg-orange-500" : "w-2.5 bg-ink-200"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              aria-label="Témoignage suivant"
              onClick={() => setI((p) => (p + 1) % testimonials.length)}
              className="grid h-10 w-10 place-items-center rounded-full border border-ink-100 bg-white shadow-soft hover:bg-ink-50"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
