import Seo from "../components/Seo";
import PageHero from "../components/PageHero";
import SelectedWorks from "../components/SelectedWorks";
import FAQ from "../components/FAQ";
import CTA from "../components/CTA";
import { meta } from "../components/data";

export default function Projects() {
  return (
    <>
      <Seo {...meta.projects} path="/projects" />
      <PageHero
        label="Selected Works"
        title={
          <>
            Work that <em>speaks</em>
          </>
        }
        intro="A few favourites from the archive — identities, websites and products built for founders, studios and teams who refuse to blend in."
      />
      <SelectedWorks heading={false} />
      <FAQ heading={false} />
      <CTA />
    </>
  );
}
