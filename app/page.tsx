import Link from "next/link";
import GuitarCard from "@/components/GuitarCard";
import { getGuitars } from "@/lib/catalogue";

export default async function Home() {
  const guitars = await getGuitars();
  return <>
    <section className="relative flex min-h-[650px] items-end overflow-hidden bg-[#242321] text-white">
      <img src="https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=2200&q=90" alt="Guitare" className="absolute inset-0 h-full w-full object-cover opacity-45"/>
      <div className="container relative z-10 pb-20 pt-40">
        <p className="eyebrow mb-6">Sélection d'instruments de caractère</p>
        <h1 className="display max-w-3xl text-6xl leading-[.98] md:text-8xl">Le son juste.<br/><i className="text-[#d7b79d]">L'instrument rare.</i></h1>
        <p className="mt-8 max-w-md text-sm leading-7 text-white/75">Guitares électriques et acoustiques choisies pour leur personnalité, leur histoire et leur musicalité.</p>
        <Link href="/catalogue" className="button mt-9 bg-white text-black hover:bg-[#d7b79d]">Découvrir la sélection</Link>
      </div>
    </section>
    <section className="container py-24">
      <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div><p className="eyebrow">La sélection</p><h2 className="display mt-3 text-5xl">À découvrir</h2></div>
        <Link href="/catalogue" className="text-xs uppercase tracking-widest underline underline-offset-8">Voir tous les instruments</Link>
      </div>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{guitars.slice(0,4).map(g => <GuitarCard key={g.slug} guitar={g}/>)}</div>
    </section>
    <section id="maison" className="bg-[#eae7df] py-24">
      <div className="container grid gap-12 md:grid-cols-2 md:items-center">
        <div><p className="eyebrow">Une guitare qui te ressemble</p><h2 className="display mt-4 text-5xl leading-tight">Envie de créer<br/>ta guitare ?</h2></div>
        <div className="max-w-lg text-sm leading-8 text-[var(--muted)]">
          <p>Tu as une idée précise en tête ou simplement une envie qui ne demande qu'à prendre forme ? Parlons de ton projet : choix des bois, forme, micros, finitions… Ensemble, imaginons une guitare unique, pensée autour de ton jeu et de ta personnalité.</p>
          <Link href="/contact" className="button mt-8">Parlons de ton projet</Link>
        </div>
      </div>
    </section>
  </>;
}
