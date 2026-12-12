import Head from "next/head";
import { DM_Mono, Inter, Fraunces } from "next/font/google";
import Layout from "../components/Layout";
import ScrollProgress from "../components/ScrollProgress";
import { site } from "../components/data";
import "../styles/globals.css";

// Self-hosted at build time — no runtime requests to Google Fonts.
// DM Mono: headings, logo, stat numbers, step numbers, index numbers, eyebrow labels.
const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-heading",
  display: "swap",
});

// Inter: body text, navigation, buttons, card descriptions.
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

// Fraunces: preserved for the italic gold accent words inside headings
// (e.g. "built" in "Things I've built", "me" in "About me") and other
// decorative editorial uses — intentionally NOT replaced by this swap.
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#fbfaf8" />
        <meta property="og:site_name" content={site.name} />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </Head>
      <div className={`fonts ${dmMono.variable} ${inter.variable} ${fraunces.variable}`}>
        <ScrollProgress />
        <Layout>
          <Component {...pageProps} />
        </Layout>
      </div>
    </>
  );
}
