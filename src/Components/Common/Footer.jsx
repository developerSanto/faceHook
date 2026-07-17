import logo from "../../assets/images/logo.svg";
export default function Footer() {
  return (
    <footer className="mt-auto border-t border-[#3F3F3F] bg-deepDark py-6 lg:py-8">
      <div className="container mx-auto max-w-[1020px] px-4">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          {/* Left Side: Logo & Brand Name */}
          <div className="flex items-center gap-2">
            <img className="max-h-8 w-auto" src={logo} alt="facehook logo" />
            <span className="text-lg font-bold text-gray-100 lg:text-xl">
              facehook
            </span>
          </div>

          {/* Center: Quick Links or Status */}
          <div className="flex gap-6 text-sm text-gray-400 lg:text-base">
            <a href="#" className="transition-all hover:text-green-400">
              Home
            </a>
            <a href="#" className="transition-all hover:text-green-400">
              Terms
            </a>
            <a href="#" className="transition-all hover:text-green-400">
              Privacy
            </a>
          </div>

          {/* Right Side: Copyright */}
          <div className="text-center text-sm text-gray-400 sm:text-right lg:text-base">
            <p>Developed by Rokibul Santo</p>
            <p>© 2026 Learn with Sumit. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
