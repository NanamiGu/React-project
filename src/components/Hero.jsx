import React from "react";

const Hero = () => {
  return (
    <section className="bg-gray-950 text-white min-h-[90vh] flex items-center">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <div>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Build Amazing
              <span className="text-cyan-400"> Web Apps</span>
            </h1>

            <p className="mt-6 text-lg text-gray-300 max-w-lg">
              Create modern, responsive, and high-performance websites
              with React and Tailwind CSS.
            </p>

            <div className="mt-8 flex gap-4">
              <button className="bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-lg font-semibold transition">
                Get Started
              </button>

              <button className="border border-gray-600 hover:border-cyan-400 px-6 py-3 rounded-lg font-semibold transition">
                Learn More
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex justify-center">
            <img
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
              alt="Developer"
              className="rounded-2xl shadow-2xl w-full max-w-lg object-cover"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;