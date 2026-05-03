export default function ErrorBanner({ message, onDismiss }) {
  return (
    <div className="error-banner">
      <span>⚠ {message}</span>
      <button className="error-dismiss" onClick={onDismiss} title="Dismiss">×</button>
    </div>
  );
}
