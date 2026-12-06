export default function LocaleLoading() {
  return (
    <div className="route-stream-loading" role="status" aria-label="Loading page" aria-busy="true">
      <div className="stream-loading-brand"><span>NOORÉVA</span><i/><small>PLEASE WAIT A MOMENT</small></div>
      <div className="stream-loading-content">
        <div className="stream-loading-kicker"/><div className="stream-loading-title"/><div className="stream-loading-copy"/>
        <div className="stream-loading-grid">{Array.from({ length: 3 }).map((_, index) => <div className="stream-loading-card" key={index}><i/><b/><span/></div>)}</div>
      </div>
    </div>
  );
}
