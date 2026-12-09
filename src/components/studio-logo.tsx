export function StudioLogo({ className }: { className?: string }) {
  return (
    <a href="/" className={className} aria-label="The Media Studio">
      <img src="/brand-logo.png?v=clear" alt="" />
    </a>
  );
}
