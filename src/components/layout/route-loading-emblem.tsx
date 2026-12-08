/** Animated NOORÉVA wordmark used by streamed route fallbacks. */
const letters = ['N', 'O', 'O', 'R', 'É', 'V', 'A'];

export function RouteLoadingEmblem({ variant = 'light' }: { variant?: 'light' | 'dark' }) {
  return (
    <div className={`route-loading-emblem${variant === 'dark' ? ' is-dark' : ''}`} aria-hidden="true">
      <span className="route-loading-word" dir="ltr" lang="en">
        {letters.map((letter, index) => <span className="route-loading-letter" key={`${letter}-${index}`} style={{ animationDelay: `${index * 105}ms` }}>{letter}</span>)}
      </span>
      <span className="route-loading-track"><i /></span>
    </div>
  );
}
