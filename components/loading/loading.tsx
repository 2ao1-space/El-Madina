export default function Loading() {
  return (
    <div
      className="loading-screen"
      role="status"
      aria-live="polite"
      aria-label="جاري تجهيز المنيو"
    >
      <div className="loading-brand" aria-hidden="true">
        <div className="milk-cup">
          <div className="milk-fill" />
          <div className="cup-shine" />
        </div>
      </div>

      <p className="loading-text">
        بنجهز لك المنيو
        <span className="loading-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      </p>
    </div>
  );
}
