"use client";

import { useEffect, useState } from "react";
import ReactConfetti from "react-confetti";

export default function Confetti() {
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [ativo, setAtivo] = useState(true);

  useEffect(() => {
    const atualizarDimensoes = () =>
      setDimensions({ width: window.innerWidth, height: window.innerHeight });

    atualizarDimensoes();
    window.addEventListener("resize", atualizarDimensoes);
    const timer = window.setTimeout(() => setAtivo(false), 5000);

    return () => {
      window.removeEventListener("resize", atualizarDimensoes);
      window.clearTimeout(timer);
    };
  }, []);

  if (!ativo || dimensions.width === 0) return null;

  return (
    <ReactConfetti
      width={dimensions.width}
      height={dimensions.height}
      numberOfPieces={180}
      recycle={false}
      aria-hidden="true"
      className="confete"
    />
  );
}
