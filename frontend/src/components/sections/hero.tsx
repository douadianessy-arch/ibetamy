"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Zap, ShieldCheck, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/container";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      {/* Background gradient orb */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-gradient-hero opacity-20 blur-3xl" />
        <div className="absolute right-0 top-20 h-64 w-64 rounded-full bg-orange-300/30 blur-3xl" />
      </div>

      <Container className="pb-16 pt-10 sm:pt-16 md:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left: copy */}
          <div className="space-y-7">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="eyebrow"
            >
              <Sparkles className="h-3.5 w-3.5" /> Nouveau · 1 € de frais fixes
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="heading-xl"
            >
              Envoyez de l'argent et du crédit au{" "}
              <span className="relative whitespace-nowrap">
                <span className="bg-gradient-orange bg-clip-text text-transparent">Mali</span>
                <svg
                  aria-hidden
                  viewBox="0 0 200 14"
                  className="absolute -bottom-2 left-0 h-3 w-full"
                >
                  <path
                    d="M2 10 C 50 2, 150 2, 198 10"
                    fill="none"
                    stroke="url(#g)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="g" x1="0" x2="1">
                      <stop offset="0" stopColor="#F46A25" />
                      <stop offset="1" stopColor="#FB7D3B" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>{" "}
              instantanément avec Ikawari.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="max-w-xl text-lg text-ink-600"
            >
              Rapide, sécurisé et abordable. 1 € de frais fixes par transaction,
              paiement Visa/Mastercard, livraison Orange Money en quelques secondes.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="flex flex-wrap items-center gap-3"
            >
              <Link href="/send-money" className="btn-primary">
                Commencer un transfert <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="#how-it-works" className="btn-secondary">
                Comment ça marche
              </Link>
            </motion.div>

            <motion.ul
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm text-ink-600"
            >
              <li className="inline-flex items-center gap-2">
                <Zap className="h-4 w-4 text-orange-500" /> Livraison en &lt; 60 s
              </li>
              <li className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-ink-600" /> Chiffré · PCI DSS
              </li>
              <li className="inline-flex items-center gap-2">
                <span className="inline-block h-2 w-2 rounded-full bg-green-500" />
                Service opérationnel
              </li>
            </motion.ul>
          </div>

          {/* Right: visual card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative"
          >
            <div className="relative mx-auto max-w-md">
              {/* Decorative orange card behind */}
              <div className="absolute -right-4 -top-6 h-full w-full rounded-[2rem] bg-gradient-orange opacity-90 shadow-glow-orange animate-float" />
              {/* Main glass card */}
              <div className="relative overflow-hidden rounded-[2rem] border border-white/60 bg-white/80 p-6 shadow-card backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <div className="chip">Transfert Mali</div>
                  <div className="text-xs text-ink-500">Aujourd'hui</div>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="rounded-2xl bg-ink-50/70 p-4">
                    <div className="text-xs uppercase tracking-widest text-ink-500">
                      Vous envoyez
                    </div>
                    <div className="mt-1 flex items-baseline justify-between">
                      <div className="font-display text-3xl font-semibold">100,00 €</div>
                      <div className="chip">EUR</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs text-ink-500">
                    <span>Frais Ikawari</span>
                    <span className="font-medium text-ink-900">1,00 €</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-ink-500">
                    <span>Taux de change</span>
                    <span className="font-medium text-ink-900">1 EUR = 655,957 XOF</span>
                  </div>

                  <div className="rounded-2xl bg-gradient-hero p-4 text-white shadow-glow">
                    <div className="text-xs uppercase tracking-widest text-white/70">
                      Le bénéficiaire reçoit
                    </div>
                    <div className="mt-1 flex items-baseline justify-between">
                      <div className="font-display text-3xl font-semibold">64 940 XOF</div>
                      <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2 py-0.5 text-xs font-medium">
                        <span className="h-2 w-2 rounded-full bg-orange-400" />
                        Orange Money
                      </div>
                    </div>
                  </div>

                  <button className="btn-primary w-full">
                    Envoyer 100 € <ArrowRight className="h-4 w-4" />
                  </button>
                  <p className="text-center text-xs text-ink-500">
                    Livraison estimée en quelques secondes
                  </p>
                </div>

                <div className="noise-overlay" aria-hidden />
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
