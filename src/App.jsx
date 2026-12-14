import LinkCard from "./components/LinkCard.jsx";
import { profile, links, footer } from "./data.js";

export default function App() {
  return (
    <main className="page">
      <div className="blob blob-1" />
      <div className="blob blob-2" />

      <section className="card">
        <div className="avatar">{profile.initials}</div>
        <h1 className="name">{profile.name}</h1>
        <p className="bio">{profile.bio}</p>

        <nav className="links">
          {links.map((item, i) => (
            <LinkCard key={item.id} index={i} {...item} />
          ))}
        </nav>

        <footer className="footer">{footer}</footer>
      </section>
    </main>
  );
}
