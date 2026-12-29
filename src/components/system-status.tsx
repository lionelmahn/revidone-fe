"use client";

import { useEffect, useState } from "react";
import { getHealth, type Health } from "@/lib/api";

const ALL_DOWN: Health = { api: "down", database: "down", redis: "down" };

const SERVICES: { key: keyof Health; name: string }[] = [
  { key: "api", name: "API" },
  { key: "database", name: "Database" },
  { key: "redis", name: "Redis" },
];

export function SystemStatus() {
  const [health, setHealth] = useState<Health | null>(null);

  useEffect(() => {
    getHealth()
      .then(setHealth)
      .catch(() => setHealth(ALL_DOWN));
  }, []);

  if (!health) {
    return <p>Đang kiểm tra...</p>;
  }

  return (
    <ul className="w-72 divide-y divide-zinc-200 rounded-lg border border-zinc-200">
      {SERVICES.map(({ key, name }) => (
        <li key={key} className="flex justify-between px-4 py-3">
          <span>{name}</span>
          {health[key] === "up" ? (
            <span className="text-green-600">Hoạt động</span>
          ) : (
            <span className="text-red-600">Mất kết nối</span>
          )}
        </li>
      ))}
    </ul>
  );
}
