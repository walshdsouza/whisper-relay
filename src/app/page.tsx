"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Shield, Radio, QrCode, Zap, Lock, Unlock } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { generateSignature } from "@/lib/crypto";

export default function Home() {
  // Agent Console State
  const [p, setP] = useState("23");
  const [q, setQ] = useState("11");
  const [g, setG] = useState("2");
  const [x, setX] = useState("4");
  const [k, setK] = useState("7");
  const [message, setMessage] = useState("Operation Midnight");
  
  // Generated Signature State
  const [sig, setSig] = useState<{ y: string; r: string; e: string; s: string } | null>(null);

  // Wiretap State
  const [interceptedMessage, setInterceptedMessage] = useState("");
  
  // URL State
  const [origin, setOrigin] = useState("");

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const handleGenerate = () => {
    try {
      const result = generateSignature(
        BigInt(p),
        BigInt(q),
        BigInt(g),
        BigInt(x),
        BigInt(k),
        message
      );
      
      const newSig = {
        y: result.y.toString(),
        r: result.r.toString(),
        e: result.e.toString(),
        s: result.s.toString(),
      };
      
      setSig(newSig);
      setInterceptedMessage(message); // Prefill wiretap with original message
    } catch (err) {
      alert("Invalid numeric inputs");
    }
  };

  const currentUrlParams = new URLSearchParams();
  if (sig) {
    currentUrlParams.set("msg", interceptedMessage); // Use the wiretap's potentially tampered message
    currentUrlParams.set("p", p);
    currentUrlParams.set("q", q);
    currentUrlParams.set("g", g);
    currentUrlParams.set("y", sig.y);
    currentUrlParams.set("r", sig.r);
    currentUrlParams.set("s", sig.s);
  }
  
  const verifyUrl = `${origin}/mobile-verify?${currentUrlParams.toString()}`;

  return (
    <main className="flex-1 p-6 flex flex-col items-center">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-bold tracking-widest text-emerald-500 uppercase flex items-center justify-center gap-3 drop-shadow-[0_0_15px_rgba(16,185,129,0.5)]">
          <Shield className="w-10 h-10" />
          The Whisper Relay
        </h1>
        <p className="text-slate-400 mt-2 text-sm tracking-wider uppercase">
          Schnorr Digital Signature Protocol / Terminal Active
        </p>
      </header>

      <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Column 1: Agent Console */}
        <motion.div 
          className="cyber-panel p-6 rounded-xl flex flex-col gap-4"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
        >
          <div className="flex items-center gap-2 mb-2 border-b border-slate-700 pb-2">
            <Radio className="text-emerald-500 w-5 h-5" />
            <h2 className="text-xl font-bold text-slate-200 uppercase tracking-widest">Agent Console</h2>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-slate-400 mb-1">Prime (p)</label>
              <input type="text" value={p} onChange={(e) => setP(e.target.value)} className="w-full input-cyber p-2 rounded text-sm" />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Subprime (q)</label>
              <input type="text" value={q} onChange={(e) => setQ(e.target.value)} className="w-full input-cyber p-2 rounded text-sm" />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Generator (g)</label>
              <input type="text" value={g} onChange={(e) => setG(e.target.value)} className="w-full input-cyber p-2 rounded text-sm" />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Private Key (x)</label>
              <input type="text" value={x} onChange={(e) => setX(e.target.value)} className="w-full input-cyber p-2 rounded text-sm" />
            </div>
            <div className="col-span-2">
              <label className="block text-xs text-slate-400 mb-1">Ephemeral Key (k)</label>
              <input type="text" value={k} onChange={(e) => setK(e.target.value)} className="w-full input-cyber p-2 rounded text-sm" />
            </div>
          </div>

          <div>
            <label className="block text-xs text-slate-400 mb-1">Secure Payload</label>
            <textarea 
              value={message} 
              onChange={(e) => setMessage(e.target.value)}
              className="w-full input-cyber p-3 rounded h-24 text-sm resize-none"
            />
          </div>

          <motion.button 
            onClick={handleGenerate}
            animate={{ boxShadow: ["0px 0px 5px rgba(6,182,212,0.4)", "0px 0px 20px rgba(6,182,212,0.8)", "0px 0px 5px rgba(6,182,212,0.4)"] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-4 rounded uppercase tracking-wider text-sm flex justify-center items-center gap-2"
          >
            <Zap className="w-4 h-4" />
            Generate Signature
          </motion.button>

          {sig && (
            <motion.div 
              initial={{ opacity: 0, rotateX: -90, transformOrigin: "top" }}
              animate={{ opacity: 1, rotateX: 0 }}
              transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
              className="mt-4 bg-slate-900/80 p-4 rounded border border-slate-700"
            >
              <h3 className="text-xs uppercase text-slate-500 mb-3 border-b border-slate-800 pb-1">Calculated Variables</h3>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="flex justify-between p-1 bg-slate-950 rounded">
                  <span className="text-slate-400">Public Key (y)</span>
                  <span className="text-emerald-400 font-bold">{sig.y}</span>
                </div>
                <div className="flex justify-between p-1 bg-slate-950 rounded">
                  <span className="text-slate-400">Random (r)</span>
                  <span className="text-emerald-400 font-bold">{sig.r}</span>
                </div>
                <div className="flex justify-between p-1 bg-slate-950 rounded">
                  <span className="text-slate-400">Hash (e)</span>
                  <span className="text-emerald-400 font-bold">{sig.e}</span>
                </div>
                <div className="flex justify-between p-1 bg-slate-950 rounded">
                  <span className="text-slate-400">Sig (s)</span>
                  <span className="text-emerald-400 font-bold">{sig.s}</span>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Column 2: The Wiretap */}
        <motion.div 
          className="cyber-panel p-6 rounded-xl flex flex-col gap-4"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25, ease: "easeOut" }}
        >
          <div className="flex items-center gap-2 mb-2 border-b border-red-900 pb-2">
            <Unlock className="text-red-500 w-5 h-5" />
            <h2 className="text-xl font-bold text-slate-200 uppercase tracking-widest">The Wiretap</h2>
          </div>
          
          <p className="text-xs text-slate-400">
            Intercept and modify the transmission in transit. The signature cannot be easily forged without the private key.
          </p>

          <div className="flex-1 flex flex-col">
            <label className="block text-xs text-red-400 mb-1">Intercepted Payload</label>
            <textarea 
              value={interceptedMessage} 
              onChange={(e) => setInterceptedMessage(e.target.value)}
              disabled={!sig}
              className="w-full bg-slate-950/80 border border-red-900/50 focus:border-red-500 focus:shadow-[0_0_10px_rgba(239,68,68,0.2)] text-red-400 p-3 rounded flex-1 min-h-[150px] text-sm resize-none transition-all outline-none disabled:opacity-50"
              placeholder="Waiting for transmission..."
            />
          </div>

          <div className="bg-slate-900/80 p-4 rounded border border-slate-700">
            <h3 className="text-xs uppercase text-slate-500 mb-3 border-b border-slate-800 pb-1 flex items-center gap-2">
              <Lock className="w-3 h-3" /> Locked Signature Params
            </h3>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between p-2 bg-slate-950 rounded border border-slate-800">
                <span className="text-slate-400">Public Key (y)</span>
                <span className="text-slate-300">{sig ? sig.y : "---"}</span>
              </div>
              <div className="flex justify-between p-2 bg-slate-950 rounded border border-slate-800">
                <span className="text-slate-400">Random (r)</span>
                <span className="text-slate-300">{sig ? sig.r : "---"}</span>
              </div>
              <div className="flex justify-between p-2 bg-slate-950 rounded border border-slate-800">
                <span className="text-slate-400">Signature (s)</span>
                <span className="text-slate-300">{sig ? sig.s : "---"}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Column 3: Transmission Hub */}
        <motion.div 
          className="cyber-panel p-6 rounded-xl flex flex-col gap-4"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
        >
          <div className="flex items-center gap-2 mb-2 border-b border-blue-900 pb-2">
            <QrCode className="text-blue-500 w-5 h-5" />
            <h2 className="text-xl font-bold text-slate-200 uppercase tracking-widest">Transmission Hub</h2>
          </div>

          <p className="text-xs text-slate-400 mb-4">
            Scan to securely receive and verify the payload on a mobile device.
          </p>

          <div className="flex-1 flex items-center justify-center">
            {sig ? (
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-white p-4 rounded-xl shadow-[0_0_30px_rgba(59,130,246,0.3)]"
              >
                <QRCodeSVG 
                  value={verifyUrl} 
                  size={200}
                  bgColor={"#ffffff"}
                  fgColor={"#020617"}
                  level={"Q"}
                />
              </motion.div>
            ) : (
              <div className="w-[232px] h-[232px] border-2 border-dashed border-slate-700 rounded-xl flex items-center justify-center text-slate-600 text-sm uppercase tracking-wider">
                Awaiting Signal
              </div>
            )}
          </div>

          <div className="mt-4">
            <label className="block text-xs text-slate-500 mb-1">Direct Link</label>
            <input 
              type="text" 
              readOnly 
              value={sig ? verifyUrl : ""} 
              className="w-full bg-slate-950 border border-slate-800 text-slate-400 p-2 rounded text-xs outline-none"
              placeholder="..."
            />
          </div>
        </motion.div>
      </div>
    </main>
  );
}
