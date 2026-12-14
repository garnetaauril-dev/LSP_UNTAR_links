import Icon from "./Icon.jsx";

export default function LinkCard({ label, icon, url, index }) {
  const isMail = url.startsWith("mailto:");

  return (
    <a
      className="link-card"
      href={url}
      target={isMail ? undefined : "_blank"}
      rel="noopener noreferrer"
      style={{ animationDelay: `${0.25 + index * 0.1}s` }}
    >
      <span className="link-icon">
        <Icon name={icon} />
      </span>
      <span className="link-label">{label}</span>
      <span className="link-arrow" aria-hidden="true">
        →
      </span>
    </a>
  );
}
