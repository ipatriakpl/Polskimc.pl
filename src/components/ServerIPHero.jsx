import { useState } from "react";

export default function ServerIPHero() {
  const ip = "polskimc.pl";
  const [copied, setCopied] = useState(false);

  const copyIP = async () => {
    await navigator.clipboard.writeText(ip);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex justify-center mt-14">
      <div
        onClick={copyIP}
        className="
          cursor-pointer select-none
          px-10 py-6 rounded-2xl
          bg-gradient-to-b from-[#141824] to-[#0E111B]
          border border-white/10
          transition-transform duration-200 ease-out
          hover:scale-[1.03]
        "
      >
        <p className="text-[10px] tracking-[0.3em] text-gray-400 text-center mb-2">
          {copied
            ? "SKOPIOWANO DO SCHOWKA"
            : "SKOPIUJ IP SERWERA I WBIJAJ DO GRY"}
        </p>

        <p className="text-2xl md:text-3xl font-extrabold italic tracking-wide text-white text-center">
          {ip.toUpperCase()}
        </p>
      </div>
    </div>
  );
}
