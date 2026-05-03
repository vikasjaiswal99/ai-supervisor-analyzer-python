export default function LoadingSpinner() {
  return (
    <div className="loading-wrap">
      <div className="spinner" />
      <span>
        Sending to llama3.2
        <span className="loading-dots">
          <span>.</span><span>.</span><span>.</span>
        </span>
      </span>
    </div>
  );
}
