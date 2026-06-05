

const Navbar = () => {
  return (
    <nav className="bg-gray-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <div className="text-2xl font-bold">
            MyApp
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex space-x-8">
            <a href="/" className="hover:text-cyan-400 transition">
              Home
            </a>
            <a href="/about" className="hover:text-cyan-400 transition">
              About
            </a>
            <a href="/services" className="hover:text-cyan-400 transition">
              Services
            </a>
            <a href="/contact" className="hover:text-cyan-400 transition">
              Contact
            </a>
          </div>

          {/* Button */}
          <button className="bg-cyan-500 hover:bg-cyan-600 px-4 py-2 rounded-lg transition">
            Login
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;