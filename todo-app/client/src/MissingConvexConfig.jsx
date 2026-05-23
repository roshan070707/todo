function MissingConvexConfig() {
  return (
    <div className="setup-message">
      <h1>Connect Convex</h1>
      <p>Add VITE_CONVEX_URL to client/.env.local, then restart Vite.</p>
    </div>
  );
}

export default MissingConvexConfig;
