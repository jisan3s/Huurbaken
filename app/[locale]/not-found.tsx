import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x py-24 text-center">
      <h1 className="text-4xl">404</h1>
      <p className="mt-3 text-slate-text">Pagina niet gevonden / Page not found</p>
      <div className="mt-6 flex justify-center gap-3">
        <Link href="/nl" className="btn-dark">Nederlands</Link>
        <Link href="/en" className="btn-ghost">English</Link>
      </div>
    </section>
  );
}
