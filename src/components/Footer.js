import { Link } from "react-router-dom";
import { FaTwitter, FaLinkedin, FaFacebook } from "react-icons/fa";
import {
  HiOutlineMail,
  HiOutlinePhone,
  HiOutlineLocationMarker,
} from "react-icons/hi";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white relative overflow-hidden">
      {/* Decorative gradient overlay */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/5 rounded-full mix-blend-multiply filter blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600/5 rounded-full mix-blend-multiply filter blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">ET TECH X</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Edu Expo Global Pvt Ltd - A pioneering company dedicated to promoting excellence in education through innovative solutions and platforms.
            </p>
            {/* Social Media Links */}
            <div className="flex gap-3">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-gray-700 bg-gray-800/50 backdrop-blur-sm flex items-center justify-center text-gray-400 hover:text-blue-400 hover:border-blue-500 hover:bg-blue-500/10 transition-all duration-300 transform hover:scale-110"
              >
                <FaTwitter className="h-4 w-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-gray-700 bg-gray-800/50 backdrop-blur-sm flex items-center justify-center text-gray-400 hover:text-blue-400 hover:border-blue-500 hover:bg-blue-500/10 transition-all duration-300 transform hover:scale-110"
              >
                <FaLinkedin className="h-4 w-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-gray-700 bg-gray-800/50 backdrop-blur-sm flex items-center justify-center text-gray-400 hover:text-blue-400 hover:border-blue-500 hover:bg-blue-500/10 transition-all duration-300 transform hover:scale-110"
              >
                <FaFacebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Exhibitor Links */}
          <div>
            <h4 className="text-base font-bold mb-6 text-white">Exhibitor</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/exhibitor-registration" className="text-gray-400 hover:text-white transition-all duration-300 hover:pl-2 inline-block group">
                  <span className="group-hover:text-blue-400">Exhibitor Registration</span>
                </Link>
              </li>
              <li>
                <Link to="/exhibitor-profile" className="text-gray-400 hover:text-white transition-all duration-300 hover:pl-2 inline-block group">
                  <span className="group-hover:text-blue-400">Exhibitor Profile</span>
                </Link>
              </li>
              <li>
                <Link to="/why-exhibit" className="text-gray-400 hover:text-white transition-all duration-300 hover:pl-2 inline-block group">
                  <span className="group-hover:text-blue-400">Why Exhibit?</span>
                </Link>
              </li>
              <li>
                <Link to="/sponsorship" className="text-gray-400 hover:text-white transition-all duration-300 hover:pl-2 inline-block group">
                  <span className="group-hover:text-blue-400">Sponsorship</span>
                </Link>
              </li>
              <li>
                <Link to="/stand-info" className="text-gray-400 hover:text-white transition-all duration-300 hover:pl-2 inline-block group">
                  <span className="group-hover:text-blue-400">Stand Info</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Useful Links */}
          <div>
            <h4 className="text-base font-bold mb-6 text-white">Useful Links</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/privacy-policy" className="text-gray-400 hover:text-white transition-all duration-300 hover:pl-2 inline-block group">
                  <span className="group-hover:text-blue-400">Privacy Policy</span>
                </Link>
              </li>
              <li>
                <Link to="/refund-policy" className="text-gray-400 hover:text-white transition-all duration-300 hover:pl-2 inline-block group">
                  <span className="group-hover:text-blue-400">Refund Policy</span>
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-gray-400 hover:text-white transition-all duration-300 hover:pl-2 inline-block group">
                  <span className="group-hover:text-blue-400">Terms of Use</span>
                </Link>
              </li>
              <li>
                <Link to="/cookies" className="text-gray-400 hover:text-white transition-all duration-300 hover:pl-2 inline-block group">
                  <span className="group-hover:text-blue-400">Cookies</span>
                </Link>
              </li>
              <li>
                <Link to="/gdpr" className="text-gray-400 hover:text-white transition-all duration-300 hover:pl-2 inline-block group">
                  <span className="group-hover:text-blue-400">GDPR Policy</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="text-base font-bold mb-6 text-white">Contact Us</h4>
            <div className="space-y-5 text-sm text-gray-400">
              <div className="bg-gray-800/30 backdrop-blur-sm rounded-lg p-4 border border-gray-700/50">
                <h5 className="font-semibold text-white mb-3 flex items-center gap-2">
                  <HiOutlineLocationMarker className="h-4 w-4 text-blue-400" />
                  Hyderabad Office
                </h5>
                <p className="leading-relaxed mb-3 text-gray-300">
                  Plot No. 47, PAR Richmond Park, Kondapur, Hyderabad, Telangana - 500084, India
                </p>
                <div className="flex flex-col gap-1">
                  <a href="tel:+919346407359" className="text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-2">
                    <HiOutlinePhone className="h-4 w-4" />
                    +91-9346407359
                  </a>
                  <a href="mailto:info@ettechx.com" className="text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-2">
                    <HiOutlineMail className="h-4 w-4" />
                    info@ettechx.com
                  </a>
                </div>
              </div>
              <div className="bg-gray-800/30 backdrop-blur-sm rounded-lg p-4 border border-gray-700/50">
                <h5 className="font-semibold text-white mb-3 flex items-center gap-2">
                  <HiOutlineLocationMarker className="h-4 w-4 text-purple-400" />
                  Noida Office
                </h5>
                <p className="leading-relaxed mb-3 text-gray-300">
                  B-820, 8th Floor, Tower-B, Noida One IT Park, Sector-62, Noida – 201309, India
                </p>
                <a href="tel:+918130990660" className="text-purple-400 hover:text-purple-300 transition-colors flex items-center gap-2">
                  <HiOutlinePhone className="h-4 w-4" />
                  +91-8130990660
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800/50 text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} <span className="font-semibold text-gray-300">EDU EXPO GLOBAL PVT LTD</span>. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
