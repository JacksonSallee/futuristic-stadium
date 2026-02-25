"use client"

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ZoomIn, ZoomOut, RotateCcw } from "lucide-react";
import type { Metadata } from 'next'
 
export const metadata: Metadata = {
  title: 'Futuristic Stadium?',
  description: 'Futuristic Stadium as described by ChatGPT',
}

export default function FuturisticStadium() {
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [start, setStart] = useState({ x: 0, y: 0 });

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const delta = e.deltaY * -0.001;
    const newScale = Math.min(Math.max(0.5, scale + delta), 3);
    setScale(newScale);
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    setDragging(true);
    setStart({ x: e.clientX - position.x, y: e.clientY - position.y });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!dragging) return;
    setPosition({
      x: e.clientX - start.x,
      y: e.clientY - start.y,
    });
  };

  const handleMouseUp = () => setDragging(false);

  const resetView = () => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
  };

  return (
    <div className="w-full h-screen bg-gradient-to-br from-slate-950 to-slate-900 text-white flex flex-col">
      <div className="p-4 flex gap-3 items-center justify-between">
        <h1 className="text-2xl font-bold">🛸 The HyperFlux Arena</h1>
        <div className="flex gap-2">
          <Button onClick={() => setScale((s) => Math.min(s + 0.2, 3))}>
            <ZoomIn className="w-4 h-4" />
          </Button>
          <Button onClick={() => setScale((s) => Math.max(s - 0.2, 0.5))}>
            <ZoomOut className="w-4 h-4" />
          </Button>
          <Button onClick={resetView}>
            <RotateCcw className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div
        className="flex-1 overflow-hidden cursor-grab active:cursor-grabbing"
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <motion.div
          animate={{ x: position.x, y: position.y, scale }}
          transition={{ type: "spring", stiffness: 80, damping: 20 }}
          className="w-[2000px] h-[2000px] relative"
        >
          {/* Outer Floating Ring */}
          <div className="absolute w-[1600px] h-[1600px] rounded-full border-4 border-cyan-400 top-[200px] left-[200px]" />

          {/* Anti-Gravity Seating Pods */}
          {[...Array(12)].map((_, i) => {
            const angle = (i / 12) * 2 * Math.PI;
            const radius = 700;
            const x = 1000 + radius * Math.cos(angle);
            const y = 1000 + radius * Math.sin(angle);
            return (
              <div
                key={i}
                className="absolute w-40 h-40 bg-purple-600/40 backdrop-blur-xl rounded-2xl shadow-2xl flex items-center justify-center text-xs text-center p-2"
                style={{ left: x - 80, top: y - 80 }}
              >
                Pod {i + 1}
                <br />
                Anti-Gravity
                <br />
                360° Rotation
              </div>
            );
          })}

          {/* Central Morphing Field */}
          <div className="absolute w-[600px] h-[400px] bg-green-500/30 border-2 border-green-400 rounded-xl top-[800px] left-[700px] flex items-center justify-center text-sm text-center p-4">
            Morphing Smart Field
            <br />
            ⚡ Converts: Football → Concert → Hologram Arena
            <br />
            Surface: Reactive Nano-Turf
          </div>

          {/* Underground Neon River */}
          <div className="absolute w-[1000px] h-20 bg-blue-500/30 rounded-full top-[960px] left-[500px] blur-xl" />
          <div className="absolute top-[930px] left-[500px] text-xs text-cyan-300">
            Subterranean Energy River
            <br />
            Powers full stadium grid
          </div>

          {/* Sky Drone Ports */}
          {[...Array(6)].map((_, i) => (
            <div
              key={"drone" + i}
              className="absolute w-28 h-28 bg-yellow-400/30 border border-yellow-300 rounded-full flex items-center justify-center text-[10px] text-center"
              style={{
                top: 200,
                left: 400 + i * 250,
              }}
            >
              Drone Port {i + 1}
              <br />
              Live Camera Swarm
            </div>
          ))}

          {/* Holographic Skyline Screen */}
          <div className="absolute w-[1200px] h-48 bg-pink-500/20 border border-pink-400 rounded-2xl top-[300px] left-[400px] flex items-center justify-center text-xs text-center">
            360° Holographic Skyline Display
            <br />
            AI-Controlled Weather Simulation
          </div>

          {/* VIP Quantum Tunnel */}
          <div className="absolute w-64 h-32 bg-indigo-500/30 border border-indigo-300 rounded-2xl top-[1500px] left-[900px] flex items-center justify-center text-xs text-center">
            VIP Quantum Arrival Tunnel
            <br />
            Teleport-Compatible Dock
          </div>
        </motion.div>
      </div>

      <Card className="m-4 bg-slate-800/60 border-slate-700">
        <CardContent className="p-4 text-sm text-slate-300">
          🧭 Controls: Scroll to zoom • Drag to pan • Buttons for precision zoom • Reset anytime.
        </CardContent>
      </Card>
    </div>
  );
}