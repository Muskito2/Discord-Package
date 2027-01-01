/* eslint-disable react/no-unescaped-entities */
import Head from "next/head";
import Link from "next/link";

export default function PrivacyPage() {
  return (
    <div className="home-page min-h-screen">
      <Head>
        <title>Privacy | Discord Package Explorer</title>
      </Head>
      <main className="home-container max-w-3xl py-8 sm:py-12">
        <Link href="/" className="dashboard-action dashboard-action-secondary mb-5">Back to home</Link>
        <article className="dashboard-card space-y-4 text-sm leading-relaxed sm:text-base">
          <h1 className="text-3xl font-bold">Privacy policy</h1>
          <p className="home-muted text-sm">Updated on: Sep 29, 2022</p>
          <p className="pb-1">
            Welcome to <b>Discord Package</b>. Your privacy is very important to us.
          </p>
          <p>
            Discord Package is dedicated to protecting the privacy rights of our users ("users" or "you"). This Privacy Policy (the "Policy")
            describes the ways we collect, store, use, and manage the information, including personal information, that you provide or we collect
            in connection with our website.
          </p>
          <p>
            By using the Service, you are expressing your agreement to this Policy and the processing of your data, including your personal
            information, in the manner provided in this Policy. If you do not agree to these terms, please do not use the Service.
          </p>
          <h2 className="dashboard-heading pt-3">Information Collection</h2>
          <p>
            When you interact with us through the Services we do not store any bit of information from you. Your data is stored on your browser,
            on your device, not anywhere else.
          </p>
          <p>
            <b>Data We Collect Automatically:</b> When you interact with us through the Services, we receive and store certain information such as
            an Session statistics; Approximate geolocation; Browser and device information using Google Analytics. We may store such information
            or such information may be included in databases owned and maintained by affiliates, agents or service providers. The Services may use
            such information and pool it with other information to track, for example, the total number of visitors to our Site.
          </p>

          <p>
            We may use third party web site analytic tools such as Google Analytics on our website that employ cookies to collect certain
            information concerning your use of our Services. However, you can disable cookies by changing your browser settings. Further
            information about the procedure to follow in order to disable cookies can be found on your Internet browser provider's website via
            your help screen.
          </p>
          <p>
            If you do not wish to receive personalized advertising that is delivered by third parties outside of the Service, you may be able to
            exercise that choice through opt-out programs that are administered by third parties.
          </p>
          <h2 className="dashboard-heading pt-3">Use of information</h2>
          <p>We only use the data collected by Google Analytics to track our growth. Your personal package data is not stored anywhere so;</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              Analysing and improving our site, e.g. collecting information about how you use our Services to optimize the design and placement of
              certain features;
            </li>
            <li>Tracking site growth.</li>
          </ul>
          <h2 className="dashboard-heading pt-3">Disclosure of information</h2>
          <p>
            Discord Package is not in the business of selling your information because we simply don't have any information of you.
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li>We do not store any form of data as we don't have any third party services.</li>
            <li>Our code is fully open sourced and available for inspection on the Github repository.</li>
            <li>We do not have a backend server. Everything runs on the frontend.</li>
            <li>We run the website using <a className="home-text-link" href="https://github.com/peterhanania/Discord-Package/deployments/activity_log?environment=github-pages">GitHub Pages</a> directly from the main repository</li>
            <li>No database, no storage or any other form of data is stored.</li>
          </ul>

          <h2 className="dashboard-heading pt-3">Third parties</h2>
          <ul className="list-disc space-y-1 pl-5">
            <li>Google Analytics</li>
          </ul>
          <h2 className="dashboard-heading pt-3">General Contact Information</h2>
          <p><a className="home-text-link" href="mailto:peter@peterhanania.com">peter@peterhanania.com</a></p>
          <p>If you have any questions about this Policy, please contact me at peter@peterhanania.com</p>
        </article>
      </main>
    </div>
  );
}
