import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-32 text-center sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-wider text-volt">404</p>
      <h1 className="display mt-4 text-4xl sm:text-5xl">Page not found</h1>
      <p className="mt-4 text-sm text-ash">
        The page you&apos;re looking for doesn&apos;t exist or has moved.
      </p>
      <Link
        href="/"
        className="mt-8 inline-block bg-ink px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-paper transition-colors hover:bg-smoke"
      >
        Back to home
      </Link>
    </div>
  );
}
