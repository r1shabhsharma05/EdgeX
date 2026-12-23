// Honest placeholder for MVP screens not built yet. No fake data, no fake UI.
export default function Placeholder({ title, plan }: { title: string; plan: string }) {
  return (
    <div>
      <h1 className="text-xl font-semibold tracking-tight">{title}</h1>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--muted)]">{plan}</p>
    </div>
  );
}
