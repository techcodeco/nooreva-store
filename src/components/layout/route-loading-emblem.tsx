/** A typographic NOORÉVA signature used by streaming route fallbacks. */
export function RouteLoadingEmblem({ variant = 'light' }: { variant?: 'light' | 'dark' }) {
  return (
    <div className={`route-loading-emblem${variant === 'dark' ? ' is-dark' : ''}`} aria-hidden="true">
      <span className="route-loading-word" dir="ltr" lang="en">
        {Array.from('NOORÉVA').map((letter, index) => (
          <span className="route-loading-letter" key={`${letter}-${index}`} style={{ animationDelay: `${index * 95}ms` }}>
            {letter}
          </span>
        ))}
      </span>
      <span className="route-loading-track"><i /></span>
    </div>
  );
}
