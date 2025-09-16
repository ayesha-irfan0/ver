import Link from "next/link";
import React from "react";

const Contact: React.FC = () => {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="w-full bg-white shadow-sm py-4 px-8 flex justify-end gap-6 text-gray-700 text-sm">
        <Link href="/" className="hover:text-black">Home</Link>
        <Link href="/about" className="hover:text-black">About</Link>
        <Link href="/contact" className="hover:text-black">Contact</Link>
      </nav>

      {/* Content */}
      <section className="flex items-center justify-center px-8 py-28 max-w-3xl mx-auto text-center">
        <div>
          <h1 className="text-5xl font-bold text-gray-800 mb-6">Contact</h1>
          <p className="text-gray-600 text-lg leading-relaxed">
            Reach out at <span className="underline font-semibold">contact@example.com</span>.
          </p>
        </div>
      </section>
    </main>
  );
};

export default Contact;
