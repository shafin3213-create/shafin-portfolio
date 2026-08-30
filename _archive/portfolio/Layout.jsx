import NavBar from "./NavBar";
import Footer from "./Footer";
import CustomCursor from "./CustomCursor";

export default function Layout({ children }) {
  return (
    <>
      <CustomCursor />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <NavBar />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
