/** A quiet optical mark used by streaming route fallbacks. */
export function RouteLoadingEmblem({ variant = 'light' }: { variant?: 'light' | 'dark' }) {
  return (
    <div className={`route-loading-emblem${variant === 'dark' ? ' is-dark' : ''}`} aria-hidden="true">
      <span className="route-loading-emblem-orbit" />
      <span className="route-loading-emblem-lens route-loading-emblem-lens-left" />
      <span className="route-loading-emblem-lens route-loading-emblem-lens-right" />
      <i className="route-loading-emblem-bridge" />
      <b className="route-loading-emblem-sheen" />
    </div>
  );
}
