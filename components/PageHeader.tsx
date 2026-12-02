export default function PageHeader({ label, title, children }: { label: string; title: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div className="relative overflow-hidden bg-grad-charcoal pb-14 pt-36 sm:pt-44">
      <div className="pointer-events-none absolute -right-20 top-0 h-80 w-80 rounded-full bg-[radial-gradient(closest-side,rgba(171,169,170,0.12),transparent)]" />
      <div className="container-x relative">
        <p className="label">{label}</p>
        <h1 className="display mt-4 text-5xl sm:text-7xl">{title}</h1>
        {children && <div className="mt-6 max-w-xl text-silver">{children}</div>}
      </div>
      <div className="hairline absolute inset-x-0 bottom-0" />
    </div>
  );
}
