"use client";

import { useEffect, useState } from "react";
import { sdk } from "@farcaster/frame-sdk";

export default function Page() {
  const [status, setStatus] = useState("init");
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    async function run() {
      setStatus("waiting for sdk");
      await sdk.actions.ready();

      const ctx = sdk.context;
      setStatus(JSON.stringify(ctx));

      if (ctx?.user) {
        setUser(ctx.user);
      }
    }

    run();
  }, []);

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <h1 className="text-xl font-bold text-blue-500 mb-4">
        Farcaster Debug
      </h1>

      <pre className="text-xs bg-[#111] p-3 rounded mb-4">
        {status}
      </pre>

      {user && (
        <div className="bg-[#111] p-4 rounded">
          <p>FID: {user.fid}</p>
          <p>Username: @{user.username}</p>
        </div>
      )}
    </div>
  );
}
