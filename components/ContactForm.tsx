"use client";

import { useState, type FormEvent } from "react";
import { contactSubjects, whatsapp, whatsappLink } from "@/lib/content";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState(contactSubjects[0]);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const n = name.trim();
    const p = phone.trim();
    if (!n || !p) {
      setStatus("অনুগ্রহ করে নাম ও মোবাইল নম্বর লিখুন।");
      return;
    }
    const text = `নাম: ${n}\nমোবাইল: ${p}\nবিষয়: ${subject}\nবার্তা: ${message.trim()}`;
    const url = whatsappLink(text);
    // নতুন ট্যাবে WhatsApp খুলুন; পপ-আপ আটকে গেলে এই ট্যাবেই খুলুন
    const win = window.open(url, "_blank");
    if (win) win.opener = null;
    else window.location.href = url;
    setStatus(
      `ধন্যবাদ! WhatsApp-এ আপনার বার্তা লেখা হয়ে গেছে, সেখানে Send চাপুন। WhatsApp না খুললে ${whatsapp.display} নম্বরে মেসেজ দিন।`,
    );
  };

  return (
    <form onSubmit={onSubmit} noValidate>
      <label>
        আপনার নাম
        <input value={name} onChange={(e) => setName(e.target.value)} required autoComplete="name" />
      </label>
      <label>
        মোবাইল নম্বর
        <input
          type="tel"
          inputMode="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
          autoComplete="tel"
        />
      </label>
      <label>
        বিষয়
        <select value={subject} onChange={(e) => setSubject(e.target.value)}>
          {contactSubjects.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
      <label>
        বার্তা
        <textarea rows={4} value={message} onChange={(e) => setMessage(e.target.value)} />
      </label>
      <button className="btn main" type="submit">
        WhatsApp-এ পাঠান
      </button>
      <div role="status" aria-live="polite">
        {status && <div className="ok">{status}</div>}
      </div>
    </form>
  );
}
