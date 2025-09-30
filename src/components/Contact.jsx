import React, { useRef } from "react";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_9dn1v21",    // Service ID
        "template_27xbqxr",   // Template ID
        form.current,
        "ZocQ25_jc6O-iKyo0"   // Public Key
      )
      .then(
        () => {
          alert("✅ Message sent successfully!");
          form.current.reset();
        },
        (error) => {
          alert("❌ Failed to send. Please try again.");
          console.error(error);
        }
      );
  };

  return (
    <section
      id="contact"
      className="relative h-screen flex items-center justify-center bg-gradient-to-b from-white to-gray-50 overflow-hidden"
    >
      {/* Decorative background circle */}
      <div className="absolute w-[500px] h-[500px] bg-gradient-to-br from-gray-100 to-white rounded-full blur-3xl opacity-60 -top-40 -left-40"></div>
      <div className="absolute w-[400px] h-[400px] bg-gradient-to-tr from-gray-200 to-white rounded-full blur-3xl opacity-40 bottom-0 right-0"></div>

      {/* Grid Layout */}
      <div className="relative z-10 grid md:grid-cols-2 gap-16 max-w-6xl w-full px-10">
        
        {/* Left Info */}
        <div className="flex flex-col justify-center space-y-6">
          <h2 className="text-5xl font-extrabold bg-gradient-to-r from-black via-gray-700 to-gray-400 bg-clip-text text-transparent">
            Let’s Connect
          </h2>
          <p className="text-gray-600 text-lg">
            I’m always open to new opportunities, collaborations, and projects.
          </p>

          <div className="space-y-3 text-gray-700">
            <p>
              <span className="font-semibold">📧 Email:</span>{" "}
              <a
                href="mailto:shah.muskan3000@gmail.com"
                className="hover:underline"
              >
                shah.muskan3000@gmail.com
              </a>
            </p>
            <p>
              <span className="font-semibold">📱 Phone:</span> (706) 332-8815
            </p>
            <p>
              <span className="font-semibold">🔗 LinkedIn:</span>{" "}
              <a
                href="https://linkedin.com/in/muskanshah"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                Profile
              </a>
            </p>
          </div>
        </div>

        {/* Right Form */}
        <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-gray-200">
          <form ref={form} onSubmit={sendEmail} className="space-y-5">
            <input
              type="text"
              name="name"
              placeholder="Your name"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black shadow-sm"
            />
            <input
              type="email"
              name="email"
              placeholder="Your email"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black shadow-sm"
            />
            <input
              type="text"
              name="title"
              placeholder="Subject"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black shadow-sm"
            />
            <textarea
              name="message"
              rows="4"
              placeholder="Your message"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black shadow-sm"
            ></textarea>

            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-black text-white font-semibold shadow-md hover:bg-gray-800 hover:shadow-lg active:scale-95 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
