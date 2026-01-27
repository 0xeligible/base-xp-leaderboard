"use client";

import { useEffect, useState } from "react";
import { sdk } from "@farcaster/frame-sdk";

export default function Page() {
  const [user, setUser] = useState<{
    fid?: number;
    username?: string;
  }>({});

  useEffect(() => {
    async function init() {
      await sdk.actions.ready();

      const context = sdk.context;
      if (context?.user) {
        setUser({
          fid: context.user.fid,
          username: context.user.username,
        });
      }
    }

    init();
  }, []);

  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center gap-4">
      <h1 className="text-2xl font-bold text-blue-500">Base XP</h1>

      {user.fid ? (
        <div className="bg-[#111] border border-blue-500/30 rounded-xl p-4 w-full max-w-sm">
          <p>FID: <b>{user.fid}</b></p>
          <p>Username: <b>@{user.username}</b></p>
        </div>
      ) : (
        <p className="text-gray-500">Loading Farcaster user…</p>
      )}
    </main>
  );
}        <div className="text-4xl font-bold text-blue-500">{currentXP} XP</div>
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
