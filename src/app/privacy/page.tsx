import type { Metadata } from "next";
import { ProsePage } from "@/components/prose-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy — what this site stores",
  description:
    "BodyCalcPro does not collect the numbers you enter. How the site handles hosting logs, the theme setting, ads and affiliate cookies.",
  alternates: { canonical: "/privacy/" },
};

export default function PrivacyPage() {
  return (
    <ProsePage
      title="Privacy"
      lede="The calculators run on your device. We do not collect, store or sell the health numbers you enter."
      updated="13 December 2026"
    >
      <h2>What you enter</h2>
      <p>
        Height, weight, age, sleep times and lab values stay in your browser's memory for the tab you are using. They
        are not sent to a server, written to a database, attached to an account or shared with an advertiser. Closing or
        reloading the tab clears them.
      </p>

      <h2>What is stored on your device</h2>
      <ul>
        <li>
          <strong>Theme choice.</strong> A single local-storage key (<code>bcp-theme</code>) remembers light or dark mode.
          It contains no personal data and can be cleared from your browser settings.
        </li>
        <li>
          <strong>Offline cache.</strong> A service worker caches pages and assets so the calculators work without a
          connection. Clear site data to remove it.
        </li>
      </ul>

      <h2>Server logs</h2>
      <p>
        The site is served by Cloudflare. Like any web host, Cloudflare processes technical request data — IP address,
        user agent, requested URL, timestamp — to deliver the page and protect against abuse. We do not combine those
        logs with anything you calculate.
      </p>

      <h2>Advertising and analytics</h2>
      <p>
        Pages may include Google AdSense. Google and its partners may use cookies or device identifiers to serve and
        measure ads, including personalised ads where permitted. You can review or change your Google ad settings at{" "}
        <a href="https://myadcenter.google.com/" rel="noopener noreferrer" className="font-semibold text-brand-ink hover:underline">
          My Ad Center
        </a>{" "}
        and manage cookies at{" "}
        <a href="https://www.google.com/settings/ads" rel="noopener noreferrer" className="font-semibold text-brand-ink hover:underline">
          Google Ads Settings
        </a>
        . Where required, a consent banner is shown before non-essential cookies are set.
      </p>
      <p>
        We do not run third-party analytics that profile individual readers. Aggregate hosting statistics may be used to
        understand which pages load slowly or break.
      </p>

      <h2>Affiliate links</h2>
      <p>
        Marked partner links open a third-party publisher's site through ClickBank or Digistore24. Those networks may set
        a cookie to attribute a sale to this site. The cookie is set by the network, not by us, and is governed by their
        privacy policy. Following an affiliate link does not tell us who you are.
      </p>

      <h2>Children</h2>
      <p>
        The site is written for adults and is not directed at children under 13. We do not knowingly collect data from
        children; there is no account or form through which they could send us any.
      </p>

      <h2>Your choices and rights</h2>
      <ul>
        <li>Clear site data in your browser to remove the theme setting and offline cache.</li>
        <li>Block third-party cookies or use a browser that blocks them; the calculators still work.</li>
        <li>
          For a privacy request under GDPR, UK GDPR or CCPA, write to{" "}
          <a href={`mailto:${site.email}`} className="font-semibold text-brand-ink hover:underline">
            {site.email}
          </a>
          . Because we hold no account data, most requests resolve to a confirmation that nothing is stored.
        </li>
      </ul>

      <h2>Changes</h2>
      <p>
        Material changes to this policy will be dated at the top of this page. The site is operated by the publisher of
        BodyCalcPro; contact is by email at {site.email}.
      </p>
    </ProsePage>
  );
}
