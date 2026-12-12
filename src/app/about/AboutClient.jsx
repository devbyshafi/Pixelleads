import Link from "next/link";
import { FiArrowRight, FiDatabase, FiLayers, FiUsers } from "react-icons/fi";
import AboutHero from "../components/AboutHero";

const team = [
  [FiUsers, "Strategy & operations", "We help you define the audience, region and record count for your request."],
  [FiLayers, "Data architecture", "We organize fields and prepare masked samples so you can inspect a listing before ordering."],
  [FiDatabase, "Growth engineering", "We prepare your selected records and file format for delivery."],
];

export default function AboutClient() {
  return (
    <div className="pl-page max-w-7xl">
      <section className="pl-panel grid items-center gap-6 lg:grid-cols-[1.08fr_1fr]">
        <div className="sm:p-4">
          <p className="mb-3 text-sm font-bold text-[color:var(--pl-accent)]">About Pixelleads</p>
          <h1>Know what’s in your dataset.</h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-[color:var(--pl-quiet)]">
            Compare business and consumer datasets, inspect a masked sample and choose how many records you need.
          </p>
          <Link href="/datasets" className="btn btn-primary mt-6 gap-2">Explore datasets <FiArrowRight aria-hidden="true" /></Link>
        </div>
        <AboutHero />
      </section>

      <section className="grid gap-8 py-12 md:grid-cols-2 md:gap-16 md:py-16">
        <div>
          <h2 className="mb-4 text-3xl font-bold tracking-tight">Our story</h2>
          <p className="leading-relaxed text-[color:var(--pl-quiet)]">
            Pixelleads began as an internal tool to improve list quality for a handful of agencies. Today you can browse the catalog by region or industry, check the available fields and work with our team on a custom list.
          </p>
        </div>
        <ol className="divide-y divide-[color:var(--pl-line)] border-y border-[color:var(--pl-line)]">
          {[
            ["2022", "Built our first data quality tools for internal campaigns."],
            ["2023", "Expanded verification and opened the service to beta users."],
            ["2024", "Launched the catalog with field maps for CRM imports."],
          ].map(([year, detail]) => (
            <li key={year} className="flex gap-5 py-4">
              <strong className="shrink-0 text-[color:var(--pl-accent)]">{year}</strong>
              <p>{detail}</p>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2 className="mb-6 text-3xl font-bold tracking-tight">Who works on your order</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {team.map(([Icon, title, description]) => (
            <div key={title} className="rounded-2xl border border-[color:var(--pl-line)] bg-[color:var(--pl-paper)] p-5">
              <Icon className="mb-5 text-[color:var(--pl-accent)]" size={24} aria-hidden="true" />
              <h3 className="mb-2 text-lg font-bold">{title}</h3>
              <p className="leading-relaxed text-[color:var(--pl-quiet)]">{description}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <Link href="/contact" className="btn btn-primary gap-2">Contact the team <FiArrowRight aria-hidden="true" /></Link>
          <Link href="/custom-orders" className="pl-link">Request a custom dataset</Link>
        </div>
      </section>
    </div>
  );
}
