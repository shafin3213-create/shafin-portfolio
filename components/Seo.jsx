import Head from "next/head";

const SITE_URL = "https://shafinsport.vercel.app";
const DEFAULT_IMAGE = "https://shafinsport.vercel.app/images/cozy-amber-cover.png";

export default function Seo({ title, description, ogDescription, image, path = "/", keywords }) {
  const fullTitle = title;
  const url = `${SITE_URL}${path}`;
  const socialDescription = ogDescription || description;
  const socialImage = image || DEFAULT_IMAGE;

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={socialDescription} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={socialImage} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={socialDescription} />
      <meta name="twitter:image" content={socialImage} />
    </Head>
  );
}
