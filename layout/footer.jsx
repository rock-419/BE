export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-xl font-bold">MyBrand</div>

          <div className="flex space-x-6">
            <a href="#" className="hover:text-gray-400 transition">
              Home
            </a>
            <a href="#" className="hover:text-gray-400 transition">
              About
            </a>
            <a href="#" className="hover:text-gray-400 transition">
              Services
            </a>
            <a href="#" className="hover:text-gray-400 transition">
              Contact
            </a>
          </div>

          <div className="flex space-x-4">
            <a href="#" className="hover:text-gray-400 transition">
              🐦
            </a>
            <a href="#" className="hover:text-gray-400 transition">
              📘
            </a>
            <a href="#" className="hover:text-gray-400 transition">
              📸
            </a>
          </div>
        </div>

        <div className="mt-6 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} BE. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
