"use client";
import { useSearchParams } from "next/navigation";

export default function Contact() {
  const params = useSearchParams();
  const instrument = params.get("instrument") || "";
  const subject = encodeURIComponent(instrument ? "Demande d'information — " + instrument : "Demande d'information — Sepo Guitares");
  const body = encodeURIComponent("Bonjour,\n\nJe souhaite obtenir des informations.\n\n");
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL;

  return <section className="container grid gap-16 py-20 md:grid-cols-2">
    <div><p className="eyebrow">Restons en contact</p><h1 className="display mt-4 text-6xl">Parlons<br/>guitare.</h1><p className="muted mt-8 max-w-md text-sm leading-8">Une question sur un instrument, une demande de photos ou l'envie de venir l'essayer ? Écrivez-nous.</p></div>
    <div className="bg-[#eae7df] p-8 md:p-12">
      <h2 className="display text-3xl">Votre demande</h2>
      <p className="muted mt-4 text-sm leading-7">Le formulaire de contact en ligne sera activé prochainement. En attendant, vous pouvez préparer un e-mail.</p>
      {contactEmail
        ? <a className="button mt-8" href={`mailto:${contactEmail}?subject=${subject}&body=${body}`}>Préparer un e-mail</a>
        : <p className="mt-8 text-xs text-[var(--muted)]">Adresse e-mail à configurer dans NEXT_PUBLIC_CONTACT_EMAIL.</p>}
    </div>
  </section>;
}
