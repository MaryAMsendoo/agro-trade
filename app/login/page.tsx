"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Wheat, Mail, Lock, Eye, EyeOff, ArrowRight,
  Radio, Truck, Warehouse,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useApp } from "@/context/AppContext";
import type { User } from "@/types";

//Stored account shape (email → user + hashed password)
interface StoredAccount {
  user: User;
  password: string; // plain for MVP — swap for hash when you add a backend
}

function loadAccounts(): Record<string, StoredAccount> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem("agrotrade_accounts");
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

const featureList: { Icon: LucideIcon; text: string }[] = [
  { Icon: Radio, text: "Announce harvests before they happen" },
  { Icon: Truck, text: "Connect directly with truck owners" },
  { Icon: Warehouse, text: "Find storage to prevent harvest loss" },
];

export default function LoginPage() {
  const { login } = useApp();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin() {
    setError("");
    if (!email || !password) { setError("Please fill in all fields."); return; }
    setLoading(true);

    // Simulate network delay
    await new Promise(r => setTimeout(r, 700));

    const key = email.trim().toLowerCase();
    const accounts = loadAccounts();
    const found = accounts[key];

    if (found && found.password === password) {
      login(found.user);
      router.push("/dashboard/overview");
      return;
    }

    setError("Invalid email or password.");
    setLoading(false);
  }

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">

      {/* ── Left panel ── */}
      <div className="relative hidden lg:flex flex-col justify-between bg-soil overflow-hidden p-14">
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: "linear-gradient(white 1px,transparent 1px),linear-gradient(90deg,white 1px,transparent 1px)", backgroundSize: "44px 44px" }} />
        <div className="absolute w-96 h-96 rounded-full bg-sage opacity-10 blur-[100px] -top-24 -right-24 pointer-events-none" />
        <div className="absolute w-72 h-72 rounded-full bg-amber opacity-10 blur-[80px] bottom-10 -left-16 pointer-events-none" />

        <div className="relative z-10">
          <div className="flex items-center gap-2.5 mb-16">
            <Image src="/logo2.png" alt="AgroTrade" width={100} height={24} />
          </div>

          <h2 className="font-serif text-[42px] font-black text-white leading-[1.1] tracking-[-2px] mb-4">
            Trade smarter.<br />
            <span className="text-sage">Grow bigger.</span>
          </h2>
          <p className="text-white/50 text-[15px] leading-[1.75] max-w-[300px] mb-10">
            Join thousands of Benue farmers, buyers, and traders on Nigeria&apos;s leading agricultural platform.
          </p>

          {featureList.map(({ Icon, text }) => (
            <div key={text} className="flex items-center gap-3 mb-3.5">
              <div className="w-8 h-8 rounded-[10px] bg-white/[0.07] border border-white/10 flex items-center justify-center flex-shrink-0">
                <Icon size={15} className="text-white/60" />
              </div>
              <span className="text-white/60 text-[13.5px] font-medium">{text}</span>
            </div>
          ))}
        </div>

        <p className="relative z-10 text-white/20 text-xs">© 2026 agrotrade · Benue State, Nigeria</p>
      </div>

      {/* ── Right panel ── */}
      <div className="flex items-center justify-center bg-cream px-6 py-14 lg:px-16">
        <div className="w-full max-w-[400px]">

          {/* Mobile logo */}
          <div className="flex items-center gap-2.5 mb-10 lg:hidden">
            <div className="w-9 h-9 bg-sage rounded-xl flex items-center justify-center">
              <Wheat size={18} className="text-white" />
            </div>
            <span className="font-serif text-[19px] font-bold text-soil">
              Agro<span className="text-amber">Trade</span>
            </span>
          </div>

          <h1 className="font-serif text-[28px] font-black text-soil tracking-tight mb-1.5">Welcome back</h1>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-[13px] font-medium px-4 py-3 rounded-xl mb-5">
              {error}
            </div>
          )}

          <div className="flex flex-col gap-4">
            <Input
              label="Email Address" type="email" placeholder="you@example.com"
              value={email} onChange={e => { setEmail(e.target.value); setError(""); }}
              leftIcon={<Mail size={15} />}
            />
            <Input
              label="Password" type={showPw ? "text" : "password"} placeholder="Your password"
              value={password} onChange={e => { setPassword(e.target.value); setError(""); }}
              leftIcon={<Lock size={15} />}
              rightIcon={showPw ? <EyeOff size={15} /> : <Eye size={15} />}
              onRightIconClick={() => setShowPw(!showPw)}
            />
            <Button variant="primary" fullWidth loading={loading} onClick={handleLogin}
              rightIcon={<ArrowRight size={15} />} size="lg">
              Sign In
            </Button>

            <p className="text-[#7A6550] text-sm mb-8">
              No account?{" "}
              <Link href="/register" className="text-sage font-semibold hover:underline">Create one free</Link>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}