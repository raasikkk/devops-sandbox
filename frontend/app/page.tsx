"use client";
import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [visits, setVisits] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

  async function handleClick() {
    try {
      const res = await fetch(`${apiUrl}/api/visits`);
      const data = await res.json();
      setVisits(data.visits);
      setError(null);
    } catch (err) {
      setError("Не удалость достучаться до АПИ");
    }
  }

  return (
    <div>
      <h1>Devops sandbox</h1>
      <p>Next.js front + Node API + Postgres through docker compose</p>
      <button onClick={handleClick}>Register visit</button>
      {visits !== null && (
        <p>
          Всего визитов в БД <p className="font-bold">{visits}</p>
        </p>
      )}
      {error && <p>{error}</p>}
    </div>
  );
}
