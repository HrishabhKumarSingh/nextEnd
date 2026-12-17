"use client";

export default function Error({ error, reset,}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <section>
      <h2>Something went wrong!</h2>
      <p>{error.message}</p>
      {/* reset() tells Next.js to re-render the route segment and try recovering */}
      <button type="button" onClick={() => reset()}>
        Try Again (reset)
      </button>
    </section>
  );
}