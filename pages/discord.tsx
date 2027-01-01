import Head from "next/head";
import Link from "next/link";
import { useEffect } from "react";

const inviteUrl = "https://discord.gg/W2zPcgG9F5";

export default function DiscordRedirect() {
  useEffect(() => {
    const redirect = window.setTimeout(() => {
      window.location.href = inviteUrl;
    }, 2000);
    return () => window.clearTimeout(redirect);
  }, []);

  return (
    <div className="home-page grid min-h-screen place-items-center">
      <Head>
        <title>Discord community | Discord Package Explorer</title>
      </Head>
      <main className="home-container max-w-lg py-8">
        <div className="dashboard-card space-y-4 text-center">
          <h1 className="text-3xl font-bold">Discord community</h1>
          <p className="home-muted" role="status">Opening the community invite…</p>
          <div className="flex flex-wrap justify-center gap-2">
            <a href={inviteUrl} className="dashboard-action">Open Discord invite</a>
            <Link href="/" className="dashboard-action dashboard-action-secondary home-demo">Back to home</Link>
          </div>
        </div>
      </main>
    </div>
  );
}
