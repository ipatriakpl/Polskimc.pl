import { Link } from "react-router-dom";
import { useCart } from "../hooks/useCart";

export default function Navbar() {
  const { cart } = useCart();

  return (
    <nav className="w-full bg-zinc-900 px-6 py-4 flex justify-between items-center">
      
      {/* LOGO */}
      <Link to="/" className="text-xl font-extrabold text-red-500">
        TwojeLogo
      </Link>

      {/* STATUS SERWERA */}
      <div className="text-sm text-gray-300">
        🔴 Offline | Graczy online: 0
      </div>

      {/* KOSZYK */}
      <Link
        to="/cart"
        className="relative hover:scale-110 transition"
      >
        🛒
        {cart.length > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-600 text-xs px-2 py-0.5 rounded-full">
            {cart.length}
          </span>
        )}
      </Link>
    </nav>
  );
}
