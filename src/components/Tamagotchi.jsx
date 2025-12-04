import { useState, useEffect, useRef } from "react";

export function Tamagotchi() {
  const [hunger, setHunger] = useState(50);
  const [happiness, setHappiness] = useState(50);
  const [health, setHealth] = useState(100);
  const [tamagotchiState, setTamagotchiState] = useState("happy");
  const timer = useRef();

  useEffect(() => {
    timer.current = setInterval(() => {
      setHappiness((prev) => Math.max(prev - 1, 0));
      setHealth((prev) => Math.max(prev - 1, 0));
      setHunger((prev) => Math.max(prev - 1, 0));
    }, 3000);

    return () => clearInterval(timer.current);
  }, []);

  // Determinar el estado visual del Tamagotchi
  useEffect(() => {
    if (health < 30 || hunger < 20 || happiness < 20) {
      setTamagotchiState("sad");
    } else if (hunger < 30) {
      setTamagotchiState("hungry");
    } else if (happiness > 70 && health > 70) {
      setTamagotchiState("happy");
    } else {
      setTamagotchiState("normal");
    }
  }, [hunger, happiness, health]);

  const feed = () => {
    setHunger((prev) => Math.min(prev + 20, 100));
    setHealth((prev) => Math.min(prev + 5, 100));
    setHappiness((prev) => Math.min(prev + 5, 100));
  };

  const play = () => {
    setHappiness((prev) => Math.min(prev + 20, 100));
    setHunger((prev) => Math.max(prev - 5, 0));
    setHealth((prev) => Math.max(prev - 5, 0));
  };

  const sleep = () => {
    setHealth((prev) => Math.min(prev + 10, 100));
    setHunger((prev) => Math.max(prev - 5, 0));
    setHappiness((prev) => Math.max(prev - 5, 0));
  };

  const getProgressColor = (value) => {
    if (value > 60) return "bg-green-500";
    if (value > 20) return "bg-yellow-500";
    return "bg-red-500";
  };

  const getEmoji = () => {
    switch (tamagotchiState) {
      case "happy":
        return "😊";
      case "sad":
        return "😢";
      case "hungry":
        return "🍽️";
      default:
        return "😐";
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl shadow-xl border border-purple-100 dark:border-purple-800">
      <h1 className="text-3xl font-bold text-center mb-6 text-purple-700 dark:text-purple-300">
        Tamagotchi
      </h1>

      {/* Personaje */}
      <div className="flex justify-center mb-6">
        <div
          className={`text-8xl transition-transform duration-300 ${
            tamagotchiState === "happy" ? "animate-bounce" : ""
          }`}
        >
          {getEmoji()}
        </div>
      </div>

      {/* Barras de estado */}
      <div className="space-y-4 mb-6">
        <div className="flex items-center gap-3">
          <label className="w-24 font-semibold text-gray-700 dark:text-gray-300">Hambre:</label>
          <div className="flex-1 bg-gray-200 dark:bg-gray-700 h-6 rounded-full overflow-hidden shadow-inner">
            <div
              className={`${getProgressColor(hunger)} h-full transition-all duration-300 rounded-full`}
              style={{ width: `${hunger}%` }}
            />
          </div>
          <span className="w-12 text-right text-sm font-medium text-gray-600 dark:text-gray-400">
            {hunger}%
          </span>
        </div>

        <div className="flex items-center gap-3">
          <label className="w-24 font-semibold text-gray-700 dark:text-gray-300">Felicidad:</label>
          <div className="flex-1 bg-gray-200 dark:bg-gray-700 h-6 rounded-full overflow-hidden shadow-inner">
            <div
              className={`${getProgressColor(happiness)} h-full transition-all duration-300 rounded-full`}
              style={{ width: `${happiness}%` }}
            />
          </div>
          <span className="w-12 text-right text-sm font-medium text-gray-600 dark:text-gray-400">
            {happiness}%
          </span>
        </div>

        <div className="flex items-center gap-3">
          <label className="w-24 font-semibold text-gray-700 dark:text-gray-300">Salud:</label>
          <div className="flex-1 bg-gray-200 dark:bg-gray-700 h-6 rounded-full overflow-hidden shadow-inner">
            <div
              className={`${getProgressColor(health)} h-full transition-all duration-300 rounded-full`}
              style={{ width: `${health}%` }}
            />
          </div>
          <span className="w-12 text-right text-sm font-medium text-gray-600 dark:text-gray-400">
            {health}%
          </span>
        </div>
      </div>

      {/* Botones de acción */}
      <div className="flex flex-col sm:flex-row gap-3 mt-6">
        <button
          onClick={feed}
          className="flex-1 px-6 py-3 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 active:scale-95 transition-all duration-200 shadow-md hover:shadow-lg"
        >
          🍎 Alimentar
        </button>
        <button
          onClick={play}
          className="flex-1 px-6 py-3 bg-green-500 text-white rounded-lg font-semibold hover:bg-green-600 active:scale-95 transition-all duration-200 shadow-md hover:shadow-lg"
        >
          🎮 Jugar
        </button>
        <button
          onClick={sleep}
          className="flex-1 px-6 py-3 bg-purple-500 text-white rounded-lg font-semibold hover:bg-purple-600 active:scale-95 transition-all duration-200 shadow-md hover:shadow-lg"
        >
          😴 Dormir
        </button>
      </div>

      {/* Estado actual */}
      <div className="mt-6 text-center">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Estado:{" "}
          <span className="font-semibold text-purple-700 dark:text-purple-300 capitalize">
            {tamagotchiState === "happy"
              ? "Feliz"
              : tamagotchiState === "sad"
              ? "Triste"
              : tamagotchiState === "hungry"
              ? "Hambriento"
              : "Normal"}
          </span>
        </p>
      </div>
    </div>
  );
}
