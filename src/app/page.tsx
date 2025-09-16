import Link from "next/link";
import Image from "next/image";
import React from "react";

const Home: React.FC = () => {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="w-full bg-white shadow-sm py-4 px-8 flex justify-end gap-6 text-gray-700 text-sm">
        <Link href="/" className="hover:text-black">Home</Link>
        <Link href="/about" className="hover:text-black">About</Link>
        <Link href="/contact" className="hover:text-black">Contact</Link>
      </nav>

      {/* Content */}
      <section className="flex flex-col md:flex-row items-center justify-center px-8 py-20 gap-12 max-w-6xl mx-auto">
        {/* Text */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-5xl font-bold text-gray-800 mb-6">
            Classic Split Layout
          </h1>
          <p className="text-gray-600 text-lg leading-relaxed">
            A professional and balanced look with text on the left and image on the right.
          </p>
        </div>

        {/* Image */}
        <div className="flex-1">
          <Image
            src="/home.jpg"
            alt="Workspace"
            width={500}
            height={350}
            className="rounded-lg shadow-md"
          />
        </div>
      </section>
    </main>
  );
};

export default Home;
