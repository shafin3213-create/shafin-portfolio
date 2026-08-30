import Link from "next/link";
import Seo from "../components/Seo";
import Icon from "../components/icons";

export default function NotFound() {
  return (
    <>
      <Seo
        title="Page not found — Habitline"
        description="This page doesn't exist — head back to the Habitline home page."
        path="/404"
      />
      <div className="container notfound">
        <div className="notfound__code" aria-hidden="true">
          404
        </div>
        <h1>This page went off-track.</h1>
        <p>
          The link may be broken or the page may have moved. Let's get you back to building habits.
        </p>
        <Link href="/" className="btn btn--primary">
          Back to home
          <Icon name="ArrowRight" size={16} />
        </Link>
      </div>
    </>
  );
}
