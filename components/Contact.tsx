import { site, socials, whatsapp, whatsappIcon, whatsappLink } from "@/lib/content";
import BrandIcon from "./BrandIcon";
import ContactForm from "./ContactForm";

const facebookIcon = socials.find((s) => s.name === "Facebook")!;

export default function Contact() {
  return (
    <section className="band contact" id="contact">
      <div className="wrap two">
        <div>
          <h2>যোগাযোগ করুন</h2>
          <p className="lead">
            মাছ, পোনা বা চাষ নিয়ে কোনো প্রশ্ন থাকলে লিখে পাঠান। WhatsApp বা ফেসবুক পেজেও সরাসরি মেসেজ দিতে পারেন।
          </p>
          <div className="follow">
            <a className="pill" href={whatsappLink()} target="_blank" rel="noopener">
              <BrandIcon color="#25d366" path={whatsappIcon} />
              <span>
                WhatsApp-এ মেসেজ করুন 👉 <b>{whatsapp.display}</b>
                <br />
                <small>দ্রুত উত্তর পেতে সরাসরি মেসেজ দিন</small>
              </span>
            </a>
            <a className="pill" href={site.facebook} target="_blank" rel="noopener">
              <BrandIcon color={facebookIcon.color} path={facebookIcon.icon} />
              <span>
                ফলো করুন 👉 <b>{site.name}</b>
                <br />
                <small>ফেসবুক পেজে নিয়মিত টিপস ও ভিডিও</small>
              </span>
            </a>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
