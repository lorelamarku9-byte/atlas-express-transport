import Link from "next/link";

export default function NotFound() {
  return (
    <section className="grid-lines flex min-h-[80vh] items-center bg-ink pt-24 text-white">
      <div className="container-x">
        <p className="eyebrow mb-4">Error 404</p>
        <h1 className="display text-6xl sm:text-8xl">Wrong exit.</h1>
        <p className="mt-6 max-w-lg text-lg text-mist">The page you’re looking for doesn’t exist or has moved.</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/" className="btn btn-primary">Back to home</Link>
          <Link href="/quote" className="btn btn-ghost">Request a quote</Link>
        </div>
      </div>
    </section>
  );
}
