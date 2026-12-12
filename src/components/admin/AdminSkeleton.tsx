// Loading ke time spinner/"Loading…" ki jagah card jaisa shimmer — app turant khula hua lagta hai
export default function AdminSkeleton({ rows = 4 }: { rows?: number }) {
  return (
    <div className="ad-skel-list" aria-hidden="true">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="ad-card ad-skel-card">
          <span className="ad-skel ad-skel-avatar" />
          <span className="ad-skel-lines">
            <span className="ad-skel ad-skel-line" style={{ width: `${55 + ((i * 13) % 30)}%` }} />
            <span className="ad-skel ad-skel-line ad-skel-line-sm" style={{ width: `${35 + ((i * 17) % 30)}%` }} />
          </span>
          <span className="ad-skel ad-skel-chip" />
        </div>
      ))}
    </div>
  );
}