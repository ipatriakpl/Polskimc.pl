import { useRef } from "react";
import { useNavigate } from "react-router-dom";

const RANKS = {
  5: { name: "VIP", desc: "Budżetowa opcja" },
  10: { name: "SVIP", desc: "Idealna dla nowych graczy" },
  25: { name: "MVIP", desc: "Ranga dla zaawansowanych" },
  35: { name: "SZEF", desc: "Ekskluzywna ranga", boss: true },
};

export default function ShopCard({ price, popular }) {
  const ref = useRef(null);
  const navigate = useNavigate();

  // ✅ HARD SAFE
  const rank =
    RANKS[Number(price)] ?? {
      name: "SZEF",
      desc: "Ekskluzywna ranga",
      boss: true,
    };

  const isBoss = Boolean(rank.boss);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;

    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;

    const rotateX = -(y - r.height / 2) / 18;
    const rotateY = (x - r.width / 2) / 18;

    el.style.transform = `
      perspective(1200px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      scale(${isBoss ? 1.12 : 1.05})
    `;
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;

    el.style.transform = `
      perspective(1200px)
      rotateX(0deg)
      rotateY(0deg)
      scale(1)
    `;
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={() => navigate(`/buy/${rank.name.toLowerCase()}`)}
      className={`
        group relative cursor-pointer
        rounded-2xl p-6 overflow-hidden
        backdrop-blur-xl border
        transition-transform transition-shadow duration-300
        will-change-transform

        ${
          isBoss
            ? "bg-yellow-500/10 border-yellow-400/40 shadow-[0_0_140px_rgba(255,215,0,0.65)]"
            : "bg-white/5 border-white/10 hover:shadow-[0_0_90px_rgba(225,6,0,0.75)]"
        }
      `}
    >
      {/* 🌟 GOLD PARTICLES – SZEF */}
      {isBoss &&
        [...Array(18)].map((_, i) => (
          <span
            key={i}
            className="
              absolute w-1 h-1 rounded-full bg-yellow-300
              opacity-0 group-hover:opacity-100
              animate-ping pointer-events-none
            "
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2.5}s`,
            }}
          />
        ))}

      {/* ✨ SHINE */}
      <div
        className={`
          absolute inset-0 pointer-events-none
          transition-opacity duration-300
          ${
            isBoss
              ? "bg-gradient-to-br from-yellow-300/40 via-transparent to-transparent opacity-0 group-hover:opacity-100"
              : "bg-gradient-to-br from-white/10 to-transparent"
          }
        `}
      />

      {popular && (
        <span
          className={`
            absolute top-4 right-4 text-xs px-3 py-1 rounded-full
            ${isBoss ? "bg-yellow-400 text-black" : "bg-red-600 text-white"}
          `}
        >
          NAJCZĘŚCIEJ
        </span>
      )}

      <h2
        className={`
          text-3xl font-extrabold mb-2
          ${isBoss && "text-yellow-300 drop-shadow-[0_0_15px_rgba(255,215,0,1)]"}
        `}
      >
        {rank.name}
      </h2>

      <p className="text-gray-300 mb-4">{rank.desc}</p>
      <p className="text-gray-400 text-sm mb-6">
        Cena: {Number(price).toFixed(2)} PLN
      </p>

      <button
        className={`
          w-full py-3 rounded-xl font-bold transition-all duration-300
          ${
            isBoss
              ? "bg-yellow-400 text-black hover:bg-yellow-300 shadow-[0_0_80px_rgba(255,215,0,0.9)]"
              : "bg-red-600 hover:bg-red-700 text-white shadow-[0_0_35px_rgba(225,6,0,0.6)]"
          }
        `}
      >
        ZAKUP
      </button>
    </div>
  );
}
