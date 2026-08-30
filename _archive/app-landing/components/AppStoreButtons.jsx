import { Apple } from "lucide-react";

export function GooglePlayIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
    </svg>
  );
}

/** Two dark App-Store-style pills (two-line labels). Used in hero + final CTA. */
export default function AppStoreButtons() {
  return (
    <>
      <a href="#apps" className="btn btn--app" aria-label="Download for iPhone on the App Store">
        <span className="app-top">Download for iPhone</span>
        <span className="app-main">
          <Apple size={18} fill="currentColor" />
          iPhone
        </span>
      </a>
      <a href="#apps" className="btn btn--app" aria-label="Get it on Android on Google Play">
        <span className="app-top">Get it on Android</span>
        <span className="app-main">
          <GooglePlayIcon />
          Android
        </span>
      </a>
    </>
  );
}
