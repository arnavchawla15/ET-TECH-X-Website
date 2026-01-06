import { Link } from "react-router-dom";
import { FaTwitter, FaLinkedin, FaFacebook } from "react-icons/fa";
import {
  HiOutlineMail,
  HiOutlinePhone,
  HiOutlineLocationMarker,
} from "react-icons/hi";

const Footer = () => {
  return (
    <footer className="bg-black text-white">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-xl font-bold mb-4">ET TECH X</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Edu Expo Global Pvt Ltd - A pioneering company dedicated to promoting excellence in education through innovative solutions and platforms.
            </p>
            {/* Social Media Links */}
            <div className="flex gap-4">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:text-white hover:border-gray-500 transition-all"
              >
                <FaTwitter className="h-4 w-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:text-white hover:border-gray-500 transition-all"
              >
                <FaLinkedin className="h-4 w-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:text-white hover:border-gray-500 transition-all"
              >
                <FaFacebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Exhibitor Links */}
          <div>
            <h4 className="text-base font-semibold mb-4">Exhibitor</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/exhibitor-registration" className="text-gray-400 hover:text-white transition-colors">
                  Exhibitor Registration
                </Link>
              </li>
              <li>
                <Link to="/exhibitor-profile" className="text-gray-400 hover:text-white transition-colors">
                  Exhibitor Profile
                </Link>
              </li>
              <li>
                <Link to="/why-exhibit" className="text-gray-400 hover:text-white transition-colors">
                  Why Exhibit?
                </Link>
              </li>
              <li>
                <Link to="/sponsorship" className="text-gray-400 hover:text-white transition-colors">
                  Sponsorship
                </Link>
              </li>
              <li>
                <Link to="/stand-info" className="text-gray-400 hover:text-white transition-colors">
                  Stand Info
                </Link>
              </li>
            </ul>
          </div>

          {/* Useful Links */}
          <div>
            <h4 className="text-base font-semibold mb-4">Useful Links</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/privacy-policy" className="text-gray-400 hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/refund-policy" className="text-gray-400 hover:text-white transition-colors">
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-gray-400 hover:text-white transition-colors">
                  Terms of Use
                </Link>
              </li>
              <li>
                <Link to="/cookies" className="text-gray-400 hover:text-white transition-colors">
                  Cookies
                </Link>
              </li>
              <li>
                <Link to="/gdpr" className="text-gray-400 hover:text-white transition-colors">
                  GDPR Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="text-base font-semibold mb-4">Contact Us</h4>
            <div className="space-y-4 text-sm text-gray-400">
              <div>
                <h5 className="font-medium text-white mb-2">Hyderabad Office</h5>
                <p className="leading-relaxed mb-2">
                  Plot No. 47, PAR Richmond Park, Kondapur, Hyderabad, Telangana - 500084, India
                </p>
                <p className="mb-1">+91-9346407359</p>
                <p>info@ettechx.com</p>
              </div>
              <div>
                <h5 className="font-medium text-white mb-2">Noida Office</h5>
                <p className="leading-relaxed mb-2">
                  B-820, 8th Floor, Tower-B, Noida One IT Park, Sector-62, Noida – 201309, India
                </p>
                <p>+91-8130990660</p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800 text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} EDU EXPO GLOBAL PVT LTD. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
