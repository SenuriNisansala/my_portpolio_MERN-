import TechTag from '../components/TechTag.jsx';

export default function Home() {
  return (
    <div className="container hero">
      <div className="hero-grid">
        <div className="card hero-avatar">
          <img src="/profile.jpeg" alt="H.A.Senuri Nisansala" />
          <span className="hero-avatar__glyph"></span>
        </div>

        <div className="card hero-copy">
          <div className="eyebrow">hello, i&apos;m</div>
          <h1 className="hero-name">
            H.A.Senuri Nisansala<span className="cursor" aria-hidden="true" />
          </h1>
          <p className="role-line">ICT Undergraduate, University of Sri Jayawardenepura</p>
          <p className="lede">
            I build thoughtful web experiences that help businesses grow. My
            focus is creating usable, accessible, and modern interfaces
            backed by reliable backend systems.
          </p>
          <div className="tag-row">
            <TechTag tech="MongoDB" />
            <TechTag tech="Express" />
            <TechTag tech="React" />
            <TechTag tech="Node.js" />
          </div>
        </div>
      </div>
    </div>
  );
}
