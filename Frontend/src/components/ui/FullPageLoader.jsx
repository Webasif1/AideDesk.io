// Shown by the route guards while the session cookie is being checked on first
// load. Kept deliberately plain so it matches every theme and never flashes.
const FullPageLoader = ({ label = "Loading" }) => (
  <div
    role="status"
    aria-live="polite"
    className="min-h-screen flex flex-col items-center justify-center gap-3 bg-surface text-on-surface-variant"
  >
    <span
      aria-hidden="true"
      className="w-6 h-6 rounded-full border-2 border-current border-r-transparent animate-spin"
    />
    <span className="text-sm">{label}…</span>
  </div>
);

export default FullPageLoader;
