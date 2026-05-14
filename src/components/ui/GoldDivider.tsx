export function GoldDivider({ label }: { label?: string }) {
  if (label) {
    return (
      <div className="section-header my-6">
        <span>{label}</span>
      </div>
    );
  }
  return (
    <div className="my-6 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
  );
}
