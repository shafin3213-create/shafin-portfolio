import Link from "next/link";
import Seo from "../components/Seo";
import PageHero from "../components/PageHero";

export default function NotFound() {
  return (
    <>
      <Seo
        title="Page not found — Shafin"
        description="This page doesn't exist — head back to the Shafin home page."
        path="/404"
      />
      <PageHero
        label="404"
        title={
          <>
            This page went <em>off-course</em>
          </>
        }
        intro="The link may be broken or the page may have moved. Let's get you back to the work."
      />
      <div className="container" style={{ paddingBottom: "8rem" }}>
        <Link href="/" className="btn btn--gold">
          Back to home
        </Link>
      </div>
    </>
  );
}
