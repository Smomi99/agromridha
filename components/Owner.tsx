import Image from "next/image";
import ownerPhoto from "@/public/owner.jpg";

export default function Owner() {
  return (
    <section className="band owner" id="owner">
      <div className="wrap ogrid">
        <figure className="ophoto">
          <Image
            src={ownerPhoto}
            alt="খাইরুল আলম, মৃধা এগ্রো ফার্মের মালিক ও প্রতিষ্ঠাতা"
            sizes="(max-width: 600px) 300px, 420px"
            placeholder="blur"
          />
        </figure>
        <div>
          <span className="role">মালিক ও প্রতিষ্ঠাতা</span>
          <h2>খাইরুল আলম</h2>
          <p className="lead">মৃধা এগ্রো ফার্মের প্রতিষ্ঠাতা ও মালিক। নিজের হাতে খামার গড়েছেন।</p>
          <p>
            অনেকগুলো পুকুরে নিজে মাছ চাষ করেন, দেশি ও কার্পসহ বিভিন্ন ধরনের মাছ। চাষ করতে গিয়ে যা শেখেন, তা সহজ বাংলায়
            টিপস আর অ্যানিমেশন ভিডিও বানিয়ে সবার সাথে ভাগ করেন, যাতে অন্য চাষিরাও উপকার পান।
          </p>
          <div className="cta">
            <a className="btn main" href="#contact">
              খাইরুল আলমের সাথে যোগাযোগ
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
