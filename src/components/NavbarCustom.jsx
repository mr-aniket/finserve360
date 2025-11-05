import { useState } from 'react';
import logo from '../assets/icons/logo.png';

const navLinks = [
  { name: 'About', to: 'about-us' },
  { name: 'Profit Recovery Audit', to: 'profit-recovery-audit' },
  { name: 'Services', to: 'services' },
  { name: 'Testimonials', to: 'testimonials' },
  { name: 'Articles', to: 'articles' },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-40 min-h-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <a href="/" className="flex items-center space-x-2">
            <img src={logo} alt="Logo" className="h-16 w-auto" />
            {/* <span className="font-bold text-xl text-gray-900">YourBrand</span> */}
          </a> 

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            <a href="#home" className="text-white hover:text-blue-300 px-3 py-2 rounded-md text-l font-medium">About</a>
            <a href="#features" className="text-white hover:text-blue-300 px-3 py-2 rounded-md text-l font-medium">Profit Recovery Audit</a>
            <a href="#services" className="text-white hover:text-blue-300 px-3 py-2 rounded-md text-l font-medium">Services</a>
            <a href="#testimonials" className="text-white hover:text-blue-300 px-3 py-2 rounded-md text-l font-medium">Testimonials</a>
            <a href="#articles" className="text-white hover:text-blue-300 px-3 py-2 rounded-md text-l font-medium">Articles</a>
          </div>

          {/* Try Now Button */}
          <div className="hidden md:flex">
            {/* <button class="bg-blue-400 text-white font-semibold py-2 px-4 rounded-xl"> */}
            <button 
                className="
                    bg-[radial-gradient(circle_at_center,#6ba9ef,#61a1e2)]
                    rounded-xl inline-block text-white text-l py-2 px-4 hover:text-gray-600 hover:bg-[radial-gradient(circle_at_center,#61a1e2,#6ba9ef)] font-semibold
                "
                >
                Book a Call
            </button>
          </div>
          {/* <div className="hidden md:flex">
            <a
              href="#try-now"
              className="inline-block bg-blue-300 text-white px-4 py-2 rounded-md text-sm font-semibold hover:bg-blue-500 transition"
            >
              Book a Call
            </a>
          </div> */}

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-white hover:text-gray-800 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
              aria-expanded={isOpen}
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-transparent border-gray-200">
            <a href="#home" className="block text-white text-center hover:text-blue-300 px-3 py-2 rounded-md text-l font-medium">About</a>
            <a href="#features" className="block text-white text-center hover:text-blue-300 px-3 py-2 rounded-md text-l font-medium">Profit Recovery Audit</a>
            <a href="#services" className="block text-white text-center hover:text-blue-300 px-3 py-2 rounded-md text-l font-medium">Services</a>
            <a href="#testimonials" className="block text-white text-center hover:text-blue-300 px-3 py-2 rounded-md text-l font-medium">Testimonials</a>
            <a href="#articles" className="block text-white text-center hover:text-blue-300 px-3 py-2 rounded-md text-l font-medium">Articles</a>
          {/* <a href="#home" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Home</a>
          <a href="#features" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Features</a>
          <a href="#pricing" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Pricing</a>
          <a href="#contact" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Contact</a>
          <a
            href="#try-now"
            className="block mx-4 my-2 text-center bg-blue-600 text-white px-4 py-2 rounded-md font-semibold hover:bg-blue-700 transition"
          >
            Try Now
          </a> */}
          <div className='items-center'>
            <button 
                className="
                    bg-[radial-gradient(circle_at_center,#6ba9ef,#61a1e2)]
                    rounded-xl w-full text-center text-l text-white py-2 px-4 font-semibold
                "
                >
                Book a Call
            </button>
            </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
