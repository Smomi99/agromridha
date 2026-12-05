import { socials } from "@/lib/content";
import BrandIcon from "./BrandIcon";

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
              <BrandIcon color={s.color} path={s.icon} />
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
