import Head from "next/head";
import type { AppProps } from "next/app";
import posthog from "posthog-js";
import { PostHogProvider } from "posthog-js/react";
import { Caveat, Space_Grotesk } from "next/font/google";

import "../styles/index.css";

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-hand",
  display: "swap",
});

if (typeof window !== "undefined" && process.env.NODE_ENV === "production") {
  // checks that we are client-side
  posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY!, {
    api_host:
      process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com",
    person_profiles: "identified_only", // or 'always' to create profiles for anonymous users as well
    loaded: (posthog) => {
      if (process.env.NODE_ENV === "development") posthog.debug(); // debug mode in development
    },
  });
}

// The resume is a print-ready document with its own styling: it stays outside
// the site theme (fonts, page colours, heading tweaks) entirely.
const UNTHEMED_PAGES = ["/resume"];

const CustomApp = ({ Component, pageProps, router }: AppProps) => {
  const themed = !UNTHEMED_PAGES.includes(router.pathname);
  return (
    <>
      <Head>
        <link rel="shortcut icon" href="/favicon/favicon.ico" />
        <meta name="theme-color" content={themed ? "#FFEB3B" : "#667eea"} />
        <link
          rel="alternate"
          type="application/rss+xml"
          title="RSS for blog posts"
          href="https://logan.codes/feed.xml"
        />
      </Head>
      {/* expose the fonts as variables; .nb-site (styles/index.css) applies them */}
      <style jsx global>{`
        :root {
          --font-grotesk: ${grotesk.style.fontFamily};
          --font-hand: ${caveat.style.fontFamily};
        }
      `}</style>
      <PostHogProvider client={posthog}>
        {themed ? (
          <div className="nb-site">
            <Component {...pageProps} />
          </div>
        ) : (
          <Component {...pageProps} />
        )}
      </PostHogProvider>
    </>
  );
};

const App = (props: AppProps) => {
  return <CustomApp {...props} />;
};

export default App;
