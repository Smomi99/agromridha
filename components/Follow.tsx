import { socials } from "@/lib/content";

export default function Follow() {
  return (
    <section className="band follow-sec" id="follow">
      <div className="wrap">
        <span className="role">Follow us</span>
        <h2>আমাদের সাথে যুক্ত থাকুন</h2>
        <p className="lead">Stay Connected With Mridha Agro Farm</p>
        <div className="socials">
          {socials.map((s) => (
            <a className="soc" key={s.name} href={s.url} target="_blank" rel="noopener">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect width="24" height="24" rx="6" fill={s.color} />
                <g transform="translate(3.6 3.6) scale(.7)">
                  <path d={s.icon} fill="#fff" fillRule="evenodd" />
                </g>
              </svg>
              <span>
                {s.name}
                <small>{s.label}</small>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
