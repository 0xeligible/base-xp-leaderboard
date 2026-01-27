"use client";

import React, { useState, useMemo } from "react";

const XP_RULES = { POST: 10, REPLY: 3, LIKE: 1 };

const GET_TIER = (xp: number) => {
  if (xp >= 5000) return "Base God";
  if (xp >= 2000) return "Based Legend";
  if (xp >= 750) return "Based Builder";
  if (xp >= 150) return "Resident";
  return "Onlooker";
};

export default function Page() {
  const [user, setUser] = useState({ name: "", posts: 0, replies: 0, likes: 0 });
  const [leaderboard, setLeaderboard] = useState([
    { name: "Vitalik.eth", xp: 4500 },
    { name: "Jesse.base.eth", xp: 3800 },
    { name: "Briansky", xp: 1200 },
  ]);

  const currentXP = useMemo(() => {
    return (
      user.posts * XP_RULES.POST +
      user.replies * XP_RULES.REPLY +
      user.likes * XP_RULES.LIKE
    );
  }, [user]);

  const handleJoin = () => {
    if (!user.name) return;
    const updated = [...leaderboard, { name: user.name, xp: currentXP }]
      .sort((a, b) => b.xp - a.xp);
    setLeaderboard(updated);
  };

  const shareOnFarcaster = () => {
    const rank = leaderboard.findIndex((u) => u.name === user.name) + 1;
    const text = `I'm ranked #${rank} on the Base XP Leaderboard with ${currentXP} XP 🔵`;
    window.open(
      `https://warpcast.com/~/compose?text=${encodeURIComponent(text)}`,
      "_blank"
    );
  };

  return (
    <div className="min-h-screen bg-black text-white p-4 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-blue-500">BASE XP</h1>

      <input
        placeholder="Farcaster username"
        className="w-full p-3 bg-zinc-900 rounded mb-4"
        onChange={(e) => setUser({ ...user, name: e.target.value })}
      />

      <div className="grid grid-cols-3 gap-2 mb-4">
        {["posts", "replies", "likes"].map((k) => (
          <input
            key={k}
            type="number"
            placeholder={k}
            className="p-2 bg-zinc-900 rounded text-center"
            onChange={(e) =>
              setUser({ ...user, [k]: parseInt(e.target.value) || 0 })
            }
          />
        ))}
      </div>

      <div className="text-center mb-4">
        <div className="text-4xl font-bold text-blue-500">{currentXP} XP</div>
        <div className="text-sm text-zinc-400">{GET_TIER(currentXP)}</div>
      </div>

      <button
        onClick={handleJoin}
        className="w-full bg-blue-600 py-3 rounded mb-6"
      >
        Join Leaderboard
      </button>

      {leaderboard.map((u, i) => (
        <div key={i} className="flex justify-between py-2 border-b border-zinc-800">
          <span>#{i + 1} {u.name}</span>
          <span className="text-blue-400">{u.xp} XP</span>
        </div>
      ))}

      {user.name && (
        <button
          onClick={shareOnFarcaster}
          className="mt-6 w-full border border-blue-500 py-3 rounded"
        >
          Share on Farcaster 🔵
        </button>
      )}
    </div>
  );
}
