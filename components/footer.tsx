import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from "lucide-react"
import Link from "next/link"

export default function Footer() {
  return (
    <footer className="w-full bg-gradient-to-r from-white via-teal-50 to-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand & About */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center">
                <span className="text-white font-bold text-sm">PD</span>
              </div>
              <span className="text-lg font-bold text-gray-900">PTSD DETECTOR</span>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed mb-4">
              Early detection for PTSD through advanced AI technology. Empowering mental health professionals with
              intelligent diagnostic tools.
            </p>
            <div className="flex gap-3">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-teal-600 transition"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-teal-600 transition"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-teal-600 transition"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Product</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/features" className="text-gray-600 hover:text-teal-600 transition text-sm">
                  Features
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="text-gray-600 hover:text-teal-600 transition text-sm">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/security" className="text-gray-600 hover:text-teal-600 transition text-sm">
                  Security
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Resources</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/blog" className="text-gray-600 hover:text-teal-600 transition text-sm">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/guides" className="text-gray-600 hover:text-teal-600 transition text-sm">
                  Guides
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-gray-600 hover:text-teal-600 transition text-sm">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Company</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-gray-600 hover:text-teal-600 transition text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-600 hover:text-teal-600 transition text-sm">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Contact</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:ptsddetector@gmail.com"
                  className="flex items-center gap-2 text-gray-600 hover:text-teal-600 transition text-sm"
                >
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  <span>ptsddetector@gmail.com</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+923705954448"
                  className="flex items-center gap-2 text-gray-600 hover:text-teal-600 transition text-sm"
                >
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  <span>+92 370 5954448</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-2 text-gray-600 text-sm">
                  <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>Foundation University, Rawalpindi</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-gray-600 text-sm border-t border-gray-200 pt-6 mt-8">
          <div className="flex flex-wrap items-center gap-4 md:gap-6">
            <Link href="/privacy" className="hover:text-teal-600 transition">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-teal-600 transition">
              Terms of Service
            </Link>
            <Link href="/cookies" className="hover:text-teal-600 transition">
              Cookie Policy
            </Link>
            <span className="inline-flex items-center text-xs md:text-sm text-teal-700 font-semibold border border-teal-200 rounded-full px-3 py-1">
              24/7 Support
            </span>
          </div>
          <p className="text-xs md:text-sm text-gray-500">&copy; 2025 PTSD DETECTOR. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
