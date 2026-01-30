import { Search, ShoppingCart } from "lucide-react";
import { navLinks } from "../constants";
import Link from "next/link";

const Navbar = () => {
  return (
    <header
      className="bg-stone-900/60 backdrop-blur-md py-3 px-4 sticky top-0 border-b border-stone-500 z-100"
    >
      <nav className="flex-center justify-between">
        <img src="/logo.svg" alt="Apple logo" />

        <ul className="gap-5 hidden md:flex items-center">
          {navLinks.map(({ label }) => (
            <li key={label}>
              <Link
                href={label}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex-center gap-3">
          <button>
            <Search size={20} />
          </button>
          <button>
            <ShoppingCart size={20} />
          </button>
        </div>
      </nav>
    </header>
  )
}
export default Navbar;
