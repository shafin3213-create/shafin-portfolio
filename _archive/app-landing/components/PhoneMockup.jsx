/** CSS/SVG device frame. Render any app UI inside it. */
export default function PhoneMockup({ children, className = "" }) {
  return (
    <div className={`phone ${className}`}>
      <div className="phone__notch" aria-hidden="true" />
      <div className="phone__screen">{children}</div>
    </div>
  );
}
