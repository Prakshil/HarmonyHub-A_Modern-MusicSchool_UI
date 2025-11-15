import Link from "next/link";

function Footer() {
  return (
    <footer className="relative bg-black text-neutral-400 py-16 md:py-20 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16 px-6 md:px-12">
        <div>
          <h2 className="text-white text-xl font-heading font-bold mb-6">About Us</h2>
          <p className="text-sm md:text-base font-sans leading-relaxed text-neutral-400">
            Music School is a premier institution dedicated to teaching the art
            and science of music. We nurture talent from the ground up,
            fostering a vibrant community of musicians.
          </p>
        </div>
        <div>
          <h2 className="text-white text-xl font-heading font-bold mb-6">Quick Links</h2>
          <ul className="space-y-3">
            <li>
              <Link
                href="/"
                className="text-sm md:text-base font-sans text-neutral-400 hover:text-teal-400 transition-colors duration-300 inline-block"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/Courses"
                className="text-sm md:text-base font-sans text-neutral-400 hover:text-teal-400 transition-colors duration-300 inline-block"
              >
                Courses
              </Link>
            </li>
            <li>
              <Link
                href="/Contact"
                className="text-sm md:text-base font-sans text-neutral-400 hover:text-teal-400 transition-colors duration-300 inline-block"
              >
                Contact
              </Link>
            </li>
            <li>
              <Link
                href="/"
                className="text-sm md:text-base font-sans text-neutral-400 hover:text-teal-400 transition-colors duration-300 inline-block"
              >
                Webinars
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-white text-xl font-heading font-bold mb-6">Follow Us</h2>
          <div className="flex flex-col space-y-3">
            <a
              href="#"
              className="text-sm md:text-base font-sans text-neutral-400 hover:text-teal-400 transition-colors duration-300 inline-block w-fit"
            >
              Facebook
            </a>
            <a
              href="#"
              className="text-sm md:text-base font-sans text-neutral-400 hover:text-teal-400 transition-colors duration-300 inline-block w-fit"
            >
              Twitter
            </a>
            <a
              href="#"
              className="text-sm md:text-base font-sans text-neutral-400 hover:text-teal-400 transition-colors duration-300 inline-block w-fit"
            >
              Instagram
            </a>
            <a
              href="#"
              className="text-sm md:text-base font-sans text-neutral-400 hover:text-teal-400 transition-colors duration-300 inline-block w-fit"
            >
              YouTube
            </a>
          </div>
        </div>
        <div>
          <h2 className="text-white text-xl font-heading font-bold mb-6">Contact Us</h2>
          <div className="space-y-2 text-sm md:text-base font-sans text-neutral-400">
            <p>New Delhi, India</p>
            <p>Delhi 10001</p>
            <p>
              <a href="mailto:info@musicschool.com" className="hover:text-teal-400 transition-colors duration-300">
                info@musicschool.com
              </a>
            </p>
            <p>
              <a href="tel:+1234567890" className="hover:text-teal-400 transition-colors duration-300">
                (123) 456-7890
              </a>
            </p>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-12 pt-8 border-t border-neutral-900">
        <p className="text-center text-xs md:text-sm font-sans text-neutral-500">
          © 2025 Music School. All rights reserved.
        </p>
        <p className="text-center text-xs md:text-sm font-sans text-neutral-500">
          Made with ♥ by Prakshil Patel
        </p>
      </div>
    </footer>
  )
}

export default Footer;