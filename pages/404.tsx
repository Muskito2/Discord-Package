import Head from "next/head";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="home-page grid min-h-screen place-items-center">
      <Head>
        <title>Page not found | Discord Package Explorer</title>
      </Head>
      <main className="home-container max-w-lg py-8">
        <div className="dashboard-card space-y-4 text-center">
          <h1 className="text-3xl font-bold">Page not found</h1>
          <p className="home-muted">The address may have changed or the page may have been removed.</p>
          <Link href="/" className="dashboard-action">Back to home</Link>
        </div>
      </main>
    </div>
  );
}
