import Head from "next/head";
import { Inter, Fraunces } from "next/font/google";
import Layout from "../components/Layout";
import { site } from "../components/data";
import "../styles/globals.css";

// Self-hosted at build time — no runtime requests to Google Fonts.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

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
        <meta property="og:type" content="website" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </Head>
      <div className={`fonts ${inter.variable} ${fraunces.variable}`}>
        <Layout>
          <Component {...pageProps} />
        </Layout>
      </div>
    </>
  );
}
