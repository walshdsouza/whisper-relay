"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { CheckCircle2, XOctagon, Loader2, ShieldCheck, ShieldAlert } from "lucide-react";
import axios from "axios";

function VerificationContent() {
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<"verifying" | "valid" | "tampered" | "error">("verifying");
  const [details, setDetails] = useState<{e_check?: string; left_side?: string; right_side?: string} | null>(null);

  const message = searchParams.get("msg");
  const p = searchParams.get("p");
  const q = searchParams.get("q");
  const g = searchParams.get("g");
  const y = searchParams.get("y");
  const r = searchParams.get("r");
  const s = searchParams.get("s");

  useEffect(() => {
    async function verify() {
      if (!message || !p || !q || !g || !y || !r || !s) {
        setStatus("error");
        return;
      }

      try {
        const res = await axios.post("/api/verify", {
          message,
          p: parseInt(p),
          q: parseInt(q),
          g: parseInt(g),
          y: parseInt(y),
          r: parseInt(r),
          s: parseInt(s)
        });

        if (res.data.is_valid) {
          setStatus("valid");
        } else {
          setStatus("tampered");
        }
        setDetails({
          e_check: res.data.e_check,
          left_side: res.data.left_side,
          right_side: res.data.right_side
        });
      } catch (err) {
        setStatus("error");
      }
    }

    // Small delay for dramatic effect
    const timer = setTimeout(verify, 1500);
    return () => clearTimeout(timer);
  }, [message, p, q, g, y, r, s]);

  return (
    <div className="w-full max-w-md w-full cyber-panel p-6 sm:p-8 rounded-2xl flex flex-col items-center">
      
      {/* Title */}
      <h1 className="text-2xl font-bold uppercase tracking-widest text-slate-200 mb-8 text-center border-b border-slate-700 pb-4 w-full">
        Signature Auth
      </h1>

      {/* Verification Well */}
      <div className="w-full flex flex-col items-center justify-center min-h-[300px] mb-6">
        
        {status === "verifying" && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center gap-4 text-blue-500"
          >
            <Loader2 className="w-20 h-20 animate-spin" />
            <p className="uppercase tracking-widest font-bold animate-pulse">Computing Matrix...</p>
          </motion.div>
        )}

        {status === "valid" && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            className="flex flex-col items-center gap-4 text-emerald-500 drop-shadow-[0_0_20px_rgba(16,185,129,0.8)]"
          >
            <ShieldCheck className="w-24 h-24" />
            <h2 className="text-3xl font-bold uppercase tracking-widest text-center">Verified</h2>
            <p className="text-slate-300 text-center text-sm uppercase">Integrity Confirmed</p>
          </motion.div>
        )}

        {status === "tampered" && (
          <motion.div 
            initial={{ opacity: 0, scale: 1.2, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="flex flex-col items-center gap-4 text-red-600 drop-shadow-[0_0_30px_rgba(220,38,38,0.9)]"
          >
            <motion.div
              animate={{ scale: [1, 1.15, 1], filter: ["brightness(1)", "brightness(1.5)", "brightness(1)"] }}
              transition={{ repeat: Infinity, duration: 0.7, ease: "easeInOut" }}
            >
              <ShieldAlert className="w-24 h-24" />
            </motion.div>
            <h2 className="text-3xl font-bold uppercase tracking-widest text-center">Tamper Alert</h2>
            <p className="text-slate-300 text-center text-sm uppercase">Payload Compromised</p>
          </motion.div>
        )}

        {status === "error" && (
          <div className="flex flex-col items-center gap-4 text-yellow-500">
            <XOctagon className="w-20 h-20" />
            <h2 className="text-xl font-bold uppercase tracking-widest text-center">Invalid Data</h2>
          </div>
        )}

      </div>

      {/* Math Details */}
      {details && (status === "valid" || status === "tampered") && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="w-full bg-slate-900/80 p-4 rounded-xl border border-slate-700/50"
        >
          <h3 className="text-xs uppercase text-slate-500 mb-3 border-b border-slate-800 pb-1 text-center">
            Verification Matrix
          </h3>
          <div className="space-y-3 text-xs">
            <div className="flex justify-between items-center bg-slate-950 p-2 rounded">
              <span className="text-slate-400">Target Hash (e')</span>
              <span className="font-bold text-blue-400">{details.e_check}</span>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-2">
              <div className="bg-slate-950 p-2 rounded flex flex-col items-center justify-center border border-slate-800">
                <span className="text-slate-500 mb-1">Left Side <br/>(g^s mod p)</span>
                <span className={`font-bold text-lg ${status === 'valid' ? 'text-emerald-400' : 'text-red-400'}`}>{details.left_side}</span>
              </div>
              <div className="bg-slate-950 p-2 rounded flex flex-col items-center justify-center border border-slate-800">
                <span className="text-slate-500 mb-1">Right Side <br/>(r * y^e' mod p)</span>
                <span className={`font-bold text-lg ${status === 'valid' ? 'text-emerald-400' : 'text-red-400'}`}>{details.right_side}</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Payload Display */}
      {message && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="w-full mt-6"
        >
          <label className="block text-xs uppercase text-slate-500 mb-2 tracking-wider">Received Payload</label>
          <div className={`p-4 rounded border text-sm ${status === 'valid' ? 'bg-emerald-950/30 border-emerald-900/50 text-emerald-200' : status === 'tampered' ? 'bg-red-950/30 border-red-900/50 text-red-200' : 'bg-slate-900/50 border-slate-800 text-slate-300'}`}>
            {message}
          </div>
        </motion.div>
      )}

    </div>
  );
}

export default function MobileVerifyPage() {
  return (
    <main className="flex-1 min-h-screen flex items-center justify-center p-4">
      <Suspense fallback={
        <div className="flex items-center justify-center text-emerald-500 gap-2">
          <Loader2 className="animate-spin w-6 h-6" /> Loading Matrix...
        </div>
      }>
        <VerificationContent />
      </Suspense>
    </main>
  );
}
