"use client";

import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // For now just log the data (you can integrate API later)
    console.log(form);
    alert("Message sent successfully ✅");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section className="space-y-8">
      <h1 className="text-4xl font-bold text-blue-700">Contact Us</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow-lg max-w-lg space-y-4"
      >
        <input
          type="text"
          placeholder="Your Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full border rounded-lg p-2"
          required
        />
        <input
          type="email"
          placeholder="Your Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full border rounded-lg p-2"
          required
        />
        <textarea
          placeholder="Your Message"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full border rounded-lg p-2"
          rows={5}
          required
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Send Message
        </button>
      </form>

      <div>
        <p className="text-gray-700">
          📧 Email: <strong>mubashar@example.com</strong>
        </p>
        <p className="text-gray-700">
          📱 WhatsApp:{" "}
          <a
            href="https://wa.me/qr/ZS4HO46H2TEEF1"
            target="_blank"
            rel="noreferrer"
            className="text-blue-600 underline"
          >
            Click to Chat
          </a>
        </p>
      </div>
    </section>
  );
}
