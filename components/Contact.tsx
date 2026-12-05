import { site } from "@/lib/content";
import ContactForm from "./ContactForm";

export default function Contact() {
  return (
    <section className="band contact" id="contact">
      <div className="wrap two">
        <div>
          <h2>যোগাযোগ করুন</h2>
          <p className="lead">
            মাছ, পোনা বা চাষ নিয়ে কোনো প্রশ্ন থাকলে লিখে পাঠান। ফেসবুক পেজেও মেসেজ দিতে পারেন।
          </p>
          <div className="follow">
            <a className="pill" href={site.facebook} target="_blank" rel="noopener">
              ফলো করুন 👉 <b>{site.name}</b>
              <br />
              <small>ফেসবুক পেজে নিয়মিত টিপস ও ভিডিও</small>
            </a>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
