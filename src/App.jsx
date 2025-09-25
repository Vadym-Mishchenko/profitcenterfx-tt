import { useState } from "react";
import { useStats } from "./hooks/useStats";
import "./App.css";

export const App = () => {
  const { start, getStats, isReceiving, isStarted, isConnected } = useStats();

  const [stats, setStats] = useState(null);
  const [message, setMessage] = useState("");

  const handleStart = () => {
    start();
    setMessage("");
  };

  const handleStats = () => {
    if (!isStarted) {
      setMessage("⚠️ Нажмите «Старт», чтобы подключиться к котировкам");
      setStats(null);
      return;
    }

    const s = getStats();
    if (!s) {
      setMessage("⚠️ Данных пока нет. Подождите поступления котировок…");
      setStats(null);
      return;
    }

    setStats(s);
    setMessage("");
  };

  return (
    <div className="main-container">
      <div className="btn-container">
        <button onClick={handleStart}>Старт</button>
        <button onClick={handleStats}>Статистика</button>

        <span className="indicator-container">{isConnected ? "🟢" : "🔴"}</span>
      </div>

      {isStarted && !isReceiving && <p>⏳ Ожидание данных...</p>}

      {message && <p>{message}</p>}

      {stats && (
        <div className="stats-container">
          <p>📊 Среднее: {stats.mean}</p>
          <p>📊 Стандартное отклонение: {stats.stddev}</p>
          <p>📊 Медиана: {stats.median}</p>
          <p>📊 Мода: {stats.mode}</p>
          <p>📊 Потерянные котировки: {stats.lost}</p>
          <p>⏱ Время расчёта (мс): {stats.elapsed}</p>
        </div>
      )}
    </div>
  );
};
