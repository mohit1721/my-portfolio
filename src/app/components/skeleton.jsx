export function SkeletonBlock({ className = "" }) { return <div className={`skeleton-block ${className}`} aria-hidden="true" />; }

export function PageSkeleton({ variant = "page" }) {
  return <div className={`loading-shell page-shell loading-shell--${variant}`} aria-label="Loading page" role="status"><SkeletonBlock className="skeleton-eyebrow" /><SkeletonBlock className="skeleton-title" /><SkeletonBlock className="skeleton-copy" /><div className="skeleton-grid"><SkeletonBlock /><SkeletonBlock /><SkeletonBlock /></div></div>;
}

export function AdminSkeleton() {
  return <div className="admin-shell"><div className="admin-wrap"><SkeletonBlock className="skeleton-admin-title" /><div className="admin-grid"><SkeletonBlock /><SkeletonBlock /><SkeletonBlock /><SkeletonBlock /></div><SkeletonBlock className="skeleton-admin-panel" /></div></div>;
}
