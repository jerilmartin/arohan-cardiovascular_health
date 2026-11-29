import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">
        Arohan – Cardiovascular Health Intelligence Platform
      </h1>
      <p className="mt-3 text-slate-600">
        Project skeleton initialized. Select a module placeholder below:
      </p>

      <nav className="mt-8 flex flex-wrap gap-4">
        <Link href="/dashboard" className="rounded border px-4 py-2 hover:bg-slate-100">
          Clinical Dashboard
        </Link>
        <Link href="/patient" className="rounded border px-4 py-2 hover:bg-slate-100">
          Patient &amp; Upload
        </Link>
        <Link href="/simulation" className="rounded border px-4 py-2 hover:bg-slate-100">
          Simulation
        </Link>
        <Link href="/reports" className="rounded border px-4 py-2 hover:bg-slate-100">
          Patient Reports
        </Link>
      </nav>
    </main>
  );
}
