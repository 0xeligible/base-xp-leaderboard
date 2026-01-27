"use client";

import { useEffect, useState } from "react";
import { sdk } from "@farcaster/frame-sdk";

export default function Page() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    async function init() {
      // INI YANG HILANG DI APP KAMU
      await sdk.actions.ready();

      const ctx = sdk.context;
      if (ctx?.user) {
        setUser(ctx.user);
      }
    }

    init();
  }, []);

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <h1 className="text-xl font-bold text-blue-500 mb-4">
        Farcaster Mini App
      </h1>

      {!user && (
        <p className="text-gray-400">
          No Farcaster context detected
        </p>
      )}

      {user && (
        <div className="bg-[#111] p-4 rounded">
          <p>FID: {user.fid}</p>
          <p>@{user.username}</p>
        </div>
      )}
    </div>
  );
}
