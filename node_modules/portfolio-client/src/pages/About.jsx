import TechTag from '../components/TechTag.jsx';

export default function About() {
  return (
    <div className="container block">
      <div className="card card-pad" style={{ marginBottom: 20 }}>
        <div className="eyebrow">about me</div>
        <h2>About me</h2>
        <p style={{ marginTop: 14, maxWidth: '70ch' }}>
          I am a passionate developer with a love for meaningful digital
          products. My experience spans frontend development, backend APIs,
          and product design. I enjoy solving complex user problems through
          clean code and intuitive interfaces.
        </p>
      </div>

      <div className="two-col">
        <div className="card card-pad">
          <div className="eyebrow">education</div>
          <h3>Education</h3>
          <ul className="list-clean" style={{ marginTop: 14 }}>
            <li>B.Sc. in Computer Science</li>
            <li>Professional Certificate in Web Development</li>
            <li>Workshops in UX Design and Accessibility</li>
          </ul>
        </div>

        <div className="card card-pad">
          <div className="eyebrow">skills</div>
          <h3>Skills</h3>
          <div className="tag-row" style={{ marginTop: 14 }}>
            <TechTag tech="JavaScript" />
            <TechTag tech="Node.js" />
            <TechTag tech="Express" />
            <TechTag tech="MongoDB" />
            <TechTag tech="HTML &amp; CSS" />
            <TechTag tech="React" />
          </div>
        </div>
      </div>

      <div className="card card-pad" style={{ marginTop: 20 }}>
        <div className="eyebrow">contact me</div>
        <h3>Contact</h3>
        <div style={{ marginTop: 14 }}>
          <div className="contact-line"><span className="k">email</span> senuri2net@gmail.com</div>
          <div className="contact-line"><span className="k">phone</span> +94 76 019 48 15</div>
          <div className="contact-line"><span className="k">linkedin</span> linkedin.com/in/senu-hettiarachchi</div>
        </div>
      </div>
    </div>
  );
}
