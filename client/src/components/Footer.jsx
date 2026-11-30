import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-slate-300 mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <h3 className="text-white font-bold text-lg mb-3">
            HDS Neki Foundation
          </h3>
          <p className="text-sm leading-relaxed text-slate-400">
            A registered cooperative society serving communities in Peshawar and
            Khyber Pakhtunkhwa since 2020.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li>
              <Link to="/about" className="hover:text-brand-green transition">
                About Us
              </Link>
            </li>
            <li>
              <Link
                to="/programs"
                className="hover:text-brand-green transition"
              >
                Programs
              </Link>
            </li>
            <li>
              <Link to="/news" className="hover:text-brand-green transition">
                News
              </Link>
            </li>
            <li>
              <Link to="/donate" className="hover:text-brand-green transition">
                Donate
              </Link>
            </li>
            <li>
              <Link
                to="/admin/login"
                className="hover:text-brand-green transition"
              >
                Admin Login
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-slate-400">
            <li className="flex items-start gap-3">
              <MapPin
                size={18}
                className="mt-0.5 flex-shrink-0 text-brand-green"
              />
              Grace Plaza, Nisherabad, Peshawar, KP
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-brand-green" /> 0311-9003301
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-brand-green" />{" "}
              nekifoundation@gmail.com
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Follow Us</h4>
          <a
            href="https://facebook.com/HDSNeki"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-brand-green transition"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
            facebook.com/HDSNeki
          </a>
          <div className="mt-6">
            <Link
              to="/donate"
              className="inline-block bg-brand-green text-white px-6 py-2.5 rounded-full font-semibold hover:bg-green-600 transition text-sm"
            >
              Donate Now
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-700/50 py-6 text-center text-xs text-slate-500">
        <p>
          © {new Date().getFullYear()} HDS Neki Foundation Pakistan Cooperative
          Society (Regd).
        </p>
        <p className="mt-1">All rights reserved.</p>
      </div>
    </footer>
  );
}
