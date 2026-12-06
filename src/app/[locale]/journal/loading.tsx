import { RouteLoadingEmblem } from '@/components/layout/route-loading-emblem';

export default function JournalLoading() {
  return (
    <div className="journal-route-loading" role="status" aria-label="Loading journal" aria-busy="true">
      <div className="journal-loading-hero"><RouteLoadingEmblem variant="dark"/><span/><b/><i/></div>
      <div className="journal-loading-toolbar"/>
      <div className="journal-loading-grid">{Array.from({ length: 6 }).map((_, index) => <div className="journal-loading-card" key={index}/>)}</div>
    </div>
  );
}
