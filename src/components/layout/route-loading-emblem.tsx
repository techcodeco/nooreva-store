/** A compact, static NOORÉVA signature for streamed route fallbacks. */
export function RouteLoadingEmblem({ variant = 'light' }: { variant?: 'light' | 'dark' }) {
  return (
    <div className={`route-loading-emblem${variant === 'dark' ? ' is-dark' : ''}`} aria-hidden="true">
      <span className="route-loading-word" dir="ltr" lang="en">NOORÉVA</span>
      <span className="route-loading-track"><i /></span>
    </div>
  );
}
