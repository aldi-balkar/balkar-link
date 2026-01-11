export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-text-primary mb-4">
          Profile Not Found
        </h2>
        <p className="text-text-secondary mb-8">
          The profile you're looking for doesn't exist or has been removed.
        </p>
        <a
          href="/"
          className="inline-block bg-primary hover:bg-primary-hover text-white font-medium px-6 py-3 rounded-lg transition-colors"
        >
          Go Home
        </a>
      </div>
    </div>
  );
}
