"use client";

import dynamic from "next/dynamic";

const PhaserGame = dynamic(() => import("./game/PhaserGame"), { ssr: false });

import { useState } from 'react';
import Link from 'next/link';

export default function GameClient() {
  const [showGame, setShowGame] = useState(false);

  if (!showGame) {
    return (
      <div className="relative flex flex-1 flex-col overflow-hidden bg-[#141838] text-zinc-100 select-none min-h-screen items-center justify-center text-center">
        <h1 className="text-5xl font-bold text-[#7ee8b2] mb-4">우주 냠냠</h1>
        <p className="text-xl text-zinc-300 mb-8">Phaser Arcade Physics 적용 버전</p>

        <div className="flex gap-4">
          <Link
            href="/"
            className="border-2 border-zinc-500 text-zinc-400 px-6 py-2 rounded hover:bg-zinc-800 transition"
          >
            뒤로 가기
          </Link>
          <button
            onClick={() => setShowGame(true)}
            className="border-[3px] border-[#7ee8b2] bg-[#7ee8b2]/20 text-[#7ee8b2] font-bold px-8 py-2 text-2xl hover:scale-105 transition-transform"
          >
            게임 시작
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="absolute top-4 right-4 z-50">
        <Link
          href="/"
          className="bg-[#141838]/80 text-zinc-400 px-4 py-2 border border-zinc-600 rounded shadow-lg backdrop-blur"
        >
          종료
        </Link>
      </div>
      <PhaserGame />
    </>
  );
}
