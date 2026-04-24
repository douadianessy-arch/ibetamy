import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { Shield, Lock, Globe } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative isolate mt-24 overflow-hidden bg-gradient-ink text-white">
      <div className="noise-overlay" aria-hidden />
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 lg:grid-cols-4">
        <div className="space-y-5">
          <Logo inverse />
          <p className="max-w-sm text-sm text-white/70">
            Ikawari rend les transferts d'argent et de crédit vers le Mali simples, rapides
            et abordables. 1 € de frais fixes, paiement par carte, livraison Orange Money.
          </p>
          <div className="flex items-center gap-3 text-xs text-white/60">
            <span className="inline-flex items-center gap-1.5">
              <Lock className="h-3.5 w-3.5" /> SSL
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Shield className="h-3.5 w-3.5" /> PCI DSS
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Globe className="h-3.5 w-3.5" /> UE ↔ ML
            </span>
          </div>
        </div>

        <FooterCol title="Produit">
          <FooterLink href="#services">Envoi d'argent</FooterLink>
          <FooterLink href="#services">Recharge crédit</FooterLink>
          <FooterLink href="#how-it-works">Comment ça marche</FooterLink>
          <FooterLink href="/auth/register">Créer un compte</FooterLink>
        </FooterCol>

        <FooterCol title="Aide">
          <FooterLink href="#faq">FAQ</FooterLink>
          <FooterLink href="#contact">Nous contacter</FooterLink>
          <FooterLink href="/help">Centre d'aide</FooterLink>
          <FooterLink href="mailto:support@ikawari.com">support@ikawari.com</FooterLink>
        </FooterCol>

        <FooterCol title="Légal">
          <FooterLink href="/legal/terms">Conditions d'utilisation</FooterLink>
          <FooterLink href="/legal/privacy">Politique de confidentialité</FooterLink>
          <FooterLink href="/legal/cookies">Cookies</FooterLink>
          <FooterLink href="/legal/aml">Lutte anti-blanchiment</FooterLink>
        </FooterCol>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-6 py-6 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>© {year} Ikawari — Tous droits réservés.</p>
          <p>
            Ikawari est un agent agréé d'un établissement de paiement régulé au sein de
            l'Espace Économique Européen.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-white/60">
        {title}
      </h3>
      <ul className="space-y-2">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-sm text-white/85 transition-colors hover:text-white">
        {children}
      </Link>
    </li>
  );
}
