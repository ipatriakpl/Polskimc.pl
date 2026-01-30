import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";
import Navbar from "../components/Navbar";

const PAYMENT_METHODS = [
  { id: "psc", name: "Paysafecard" },
  { id: "blik", name: "BLIK" },
  { id: "card", name: "Karta / Przelew" },
];

const PRICES = {
  vip: 5,
  svip: 10,
  mvip: 25,
  polak: 35,
};

export default function Buy() {
  const { rank } = useParams();
  const navigate = useNavigate();

  const [nick, setNick] = useState("");
  const [payment, setPayment] = useState(null);
  const [acceptRules, setAcceptRules] = useState(false);
  const [onServer, setOnServer] = useState(false);
  const [captcha, setCaptcha] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const safeRank = rank?.toLowerCase();
  const price = PRICES[safeRank] ?? 0;

  // 🔥 STRIPE / BACKEND
  const handlePayment = async () => {
    if (!safeRank || price === 0) {
      setError("Nieprawidłowa ranga");
      return;
    }
    if (nick.length < 3) {
      setError("Nick musi mieć minimum 3 znaki");
      return;
    }
    if (!payment) {
      setError("Wybierz metodę płatności");
      return;
    }
    if (!acceptRules) {
      setError("Musisz zaakceptować regulamin");
      return;
    }
    if (!onServer) {
      setError("Musisz być obecny na serwerze");
      return;
    }
    if (!captcha) {
      setError("Potwierdź, że nie jesteś botem");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const res = await fetch(
        "http://localhost:3000/api/payments/create-session",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            rank: safeRank,
            nick,
            method: payment,
          }),
        }
      );

      if (!res.ok) {
        throw new Error("Request failed");
      }

      const data = await res.json();

      if (!data?.url) {
        setError("Błąd płatności – spróbuj ponownie");
        setLoading(false);
        return;
      }

      // 👉 PRZEKIEROWANIE DO STRIPE
      window.location.href = data.url;
    } catch (err) {
      console.error(err);
      setError("Backend nie odpowiada");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0D12] text-white">
      <Navbar />

      <motion.main
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="
          relative max-w-xl mx-auto mt-24 p-8
          bg-white/5 backdrop-blur-xl
          border border-white/10
          rounded-2xl shadow-2xl
        "
      >
        {/* ❌ Zamknij */}
        <button
          onClick={() => navigate("/")}
          className="
            absolute top-4 right-4 w-10 h-10
            flex items-center justify-center
            rounded-full bg-white/10
            hover:bg-red-600 transition
            text-xl font-bold
          "
        >
          ✕
        </button>

        <h1 className="text-4xl font-extrabold text-center mb-6">
          Zakup rangi
        </h1>

        {/* PODSUMOWANIE */}
        <div className="mb-8 p-4 rounded-xl bg-black/30 border border-white/10">
          <div className="flex justify-between mb-2">
            <span className="text-gray-400">Ranga</span>
            <span className="font-bold text-red-600 uppercase">
              {safeRank ?? "-"}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Cena</span>
            <span className="font-bold">{price.toFixed(2)} PLN</span>
          </div>
        </div>

        {/* Nick */}
        <input
          value={nick}
          onChange={(e) => setNick(e.target.value)}
          placeholder="Twój nick Minecraft"
          className="
            w-full p-3 rounded-xl mb-4
            bg-black/40 border border-white/10
            focus:outline-none focus:border-red-500
          "
        />

        {/* Płatności */}
        <div className="space-y-3 mb-6">
          {PAYMENT_METHODS.map((m) => (
            <button
              key={m.id}
              onClick={() => setPayment(m.id)}
              className={`
                w-full py-3 rounded-xl font-semibold
                transition-all
                ${
                  payment === m.id
                    ? "bg-red-600 shadow-[0_0_30px_rgba(225,6,0,0.7)]"
                    : "bg-white/5 hover:bg-white/10"
                }
              `}
            >
              {m.name}
            </button>
          ))}
        </div>

        {/* Checkboxy */}
        <div className="space-y-3 mb-6 text-sm">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={acceptRules}
              onChange={() => setAcceptRules(!acceptRules)}
              className="accent-red-600"
            />
            Akceptuję regulamin serwera
          </label>

          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={onServer}
              onChange={() => setOnServer(!onServer)}
              className="accent-red-600"
            />
            Jestem aktualnie na serwerze
          </label>
        </div>

        {/* reCAPTCHA (mock) */}
        <div className="mb-6 p-4 rounded-xl bg-white/5 border border-white/10">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={captcha}
              onChange={() => setCaptcha(!captcha)}
              className="accent-red-600"
            />
            <span className="text-sm">
              Nie jestem robotem{" "}
              <span className="text-gray-400">(reCAPTCHA)</span>
            </span>
          </label>
        </div>

        {error && (
          <div className="text-red-500 text-center mb-4">
            {error}
          </div>
        )}

        <button
          onClick={handlePayment}
          disabled={loading || price === 0}
          className="
            w-full py-3 rounded-xl font-bold
            bg-red-600 hover:bg-red-700
            transition-all
            shadow-[0_0_40px_rgba(225,6,0,0.7)]
            disabled:opacity-50
          "
        >
          {loading ? "Przekierowanie..." : "Przejdź do płatności"}
        </button>
      </motion.main>
    </div>
  );
}
