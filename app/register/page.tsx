"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Wheat, Mail, Lock, Eye, EyeOff, Phone,
  User as UserIcon, ArrowRight, Check,
  Tractor, Users, Truck, Store, SquarePercent,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { useApp } from "@/context/AppContext";
import { BENUE_LGAS } from "@/data/mockData";
import type { User, UserRole } from "@/types";
import Image from "next/image";

// Account storage helpers 
interface StoredAccount {
  user: User;
  password: string;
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

function saveAccount(email: string, account: StoredAccount) {
  const accounts = loadAccounts();
  accounts[email.toLowerCase()] = account;
  localStorage.setItem("agrotrade_accounts", JSON.stringify(accounts));
}

// Role options 
interface RoleOption {
  value: UserRole;
  label: string;
  Icon: LucideIcon;
  desc: string;
}

const roles: RoleOption[] = [
  { value: "farmer",        label: "Farmer",        Icon: Tractor,       desc: "Post harvests & sell produce" },
  { value: "buyer",         label: "Buyer",         Icon: Users,         desc: "Browse & buy direct from farms" },
  { value: "transporter",   label: "Transporter",   Icon: Truck,         desc: "List trucks & routes" },
  { value: "storage_owner", label: "Storage Owner", Icon: Store,         desc: "List storage facilities" },
  { value: "agent",         label: "Market Agent",  Icon: SquarePercent, desc: "Submit live market prices" },
];

function genId() { return Math.random().toString(36).slice(2, 9); }

export default function RegisterPage() {
  const { login } = useApp();
  const router    = useRouter();

  const [step,    setStep]    = useState<1 | 2>(1);
  const [role,    setRole]    = useState<UserRole | null>(null);
  const [showPw,  setShowPw]  = useState(false);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState("");
  const [form,    setForm]    = useState({
    name: "", email: "", phone: "", password: "", lga: "Makurdi",
  });

  const lgaOptions = BENUE_LGAS.map(l => ({ value: l, label: l }));

  function nextStep() {
    if (!role) { setError("Please select your role to continue."); return; }
    setError("");
    setStep(2);
  }

  async function handleRegister() {
    setError("");
    const { name, email, phone, password, lga } = form;

    if (!name || !email || !phone || !password || !lga) {
      setError("Please fill in all fields."); return;
    }
    if (!email.includes("@"))  { setError("Enter a valid email address."); return; }
    if (password.length < 6)   { setError("Password must be at least 6 characters."); return; }

    // Check if email already registered
    const existing = loadAccounts();
    if (existing[email.trim().toLowerCase()]) {
      setError("An account with this email already exists. Please sign in."); return;
    }

    setLoading(true);
    await new Promise(r => setTimeout(r, 800));

    const user: User = {
      id:        genId(),
      name:      name.trim(),
      email:     email.trim().toLowerCase(),
      phone,
      role:      role!,
      lga,
      state:     "Benue",
      createdAt: new Date().toISOString(),
    };

    // Persist account so login can find it after logout
    saveAccount(user.email, { user, password });

    // Log user in immediately
    login(user);
    router.push("/dashboard/overview");
  }

  const selectedRole = roles.find(r => r.value === role);

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">

      {/* Left panel */}
      <div className="relative hidden lg:flex flex-col justify-between bg-gradient-to-br from-[#3d5c1e] to-sage overflow-hidden p-14">
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: "linear-gradient(white 1px,transparent 1px),linear-gradient(90deg,white 1px,transparent 1px)", backgroundSize: "44px 44px" }} />
        <div className="absolute w-96 h-96 rounded-full bg-harvest opacity-10 blur-[100px] -top-24 -right-24 pointer-events-none" />

        <div className="relative z-10">
          <div className="flex items-center gap-2.5 mb-16">
            <Image src="/logo2.png" alt="AgroTrade" width={100} height={24} />
          </div>

          <h2 className="font-serif text-[42px] font-black text-white leading-[1.1] tracking-[-2px] mb-4">
            Join Benue&apos;s<br />
            <span className="text-harvest">agric revolution.</span>
          </h2>
          <p className="text-white/55 text-[15px] leading-[1.75] max-w-[300px] mb-10">
            Free forever. No hidden charges. Connect to Benue&apos;s agricultural value chain in minutes.
          </p>

          {/* Step progress */}
          <div className="flex flex-col gap-4">
            {([
              { n: 1 as const, label: "Choose your role" },
              { n: 2 as const, label: "Create your account" },
            ]).map(({ n, label }) => (
              <div key={n} className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 transition-all
                  ${step > n  ? "bg-harvest text-soil"
                  : step === n ? "bg-white text-sage"
                  : "bg-white/10 text-white/40"}`}>
                  {step > n ? <Check size={14} /> : n}
                </div>
                <span className={`text-[14px] font-medium transition-colors ${step >= n ? "text-white" : "text-white/35"}`}>
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <p className="relative z-10 text-white/20 text-xs">© 2026 agrotrade · Benue State, Nigeria</p>
      </div>

      {/* ── Right panel ── */}
      <div className="flex items-center justify-center bg-cream px-6 py-14 lg:px-16">
        <div className="w-full max-w-[420px]">

          {/* Mobile logo */}
          <div className="flex items-center gap-2.5 mb-8 lg:hidden">
            <div className="w-9 h-9 bg-sage rounded-xl flex items-center justify-center">
              <Wheat size={18} className="text-white" />
            </div>
            <span className="font-serif text-[19px] font-bold text-soil">
              Agro<span className="text-amber">Trade</span>
            </span>
          </div>

          {/* ── Step 1: Role selection ── */}
          {step === 1 ? (
            <>
              <h1 className="font-serif text-[26px] font-black text-soil tracking-tight mb-1">I am a...</h1>
              <p className="text-[#7A6550] text-sm mb-7">
                Already registered?{" "}
                <Link href="/login" className="text-sage font-semibold hover:underline">Sign in</Link>
              </p>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 text-[13px] font-medium px-4 py-3 rounded-xl mb-5">
                  {error}
                </div>
              )}

              <div className="flex flex-col gap-3 mb-7">
                {roles.map(r => (
                  <button key={r.value} onClick={() => { setRole(r.value); setError(""); }}
                    className={`flex items-center gap-4 px-5 py-4 rounded-2xl border-2 text-left transition-all
                      ${role === r.value
                        ? "border-sage bg-[rgba(90,122,58,0.06)] shadow-[0_0_0_3px_rgba(90,122,58,0.12)]"
                        : "border-[rgba(44,26,14,0.08)] bg-white hover:border-sage/30 hover:bg-mist"}`}>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors
                      ${role === r.value ? "bg-sage/15" : "bg-mist"}`}>
                      <r.Icon size={18} className={role === r.value ? "text-sage" : "text-[#7A6550]"} />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-[14.5px] text-soil">{r.label}</div>
                      <div className="text-[12px] text-[#7A6550] mt-0.5">{r.desc}</div>
                    </div>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all
                      ${role === r.value ? "border-sage bg-sage" : "border-[#CBD2D0]"}`}>
                      {role === r.value && <Check size={11} className="text-white" />}
                    </div>
                  </button>
                ))}
              </div>

              <Button variant="primary" fullWidth size="lg" onClick={nextStep} rightIcon={<ArrowRight size={15} />}>
                Continue
              </Button>
            </>

          ) : (
            /* ── Step 2: Details form ── */
            <>
              <button onClick={() => setStep(1)}
                className="flex items-center gap-1.5 text-[13px] text-[#7A6550] font-medium hover:text-soil mb-6 transition-colors">
                ← Back
              </button>

              <div className="flex items-center gap-3 mb-6">
                {selectedRole && (
                  <div className="w-11 h-11 rounded-xl bg-sage/10 flex items-center justify-center flex-shrink-0">
                    <selectedRole.Icon size={20} className="text-sage" />
                  </div>
                )}
                <div>
                  <h1 className="font-serif text-[24px] font-black text-soil tracking-tight leading-tight">
                    {selectedRole?.label}
                  </h1>
                  <p className="text-[12.5px] text-[#7A6550]">Fill in your details to get started</p>
                </div>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 text-[13px] font-medium px-4 py-3 rounded-xl mb-5">
                  {error}
                </div>
              )}

              <div className="flex flex-col gap-4 mb-6">
                <Input
                  label="Full Name" placeholder="e.g. Aondoaver Terkura"
                  value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                  leftIcon={<UserIcon size={15} />}
                />
                <Input
                  label="Email Address" type="email" placeholder="you@example.com"
                  value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                  leftIcon={<Mail size={15} />}
                />
                <Input
                  label="Phone Number" type="tel" placeholder="e.g. 08012345678"
                  value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))}
                  leftIcon={<Phone size={15} />}
                />
                <Select
                  label="Your LGA" options={lgaOptions}
                  value={form.lga} onChange={e => setForm(p => ({ ...p, lga: e.target.value }))}
                />
                <Input
                  label="Password" type={showPw ? "text" : "password"} placeholder="Min. 6 characters"
                  value={form.password} onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
                  leftIcon={<Lock size={15} />}
                  rightIcon={showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                  onRightIconClick={() => setShowPw(!showPw)}
                />
                <Button variant="primary" fullWidth size="lg" loading={loading} onClick={handleRegister}
                  rightIcon={<ArrowRight size={15} />}>
                  Create Account
                </Button>
              </div>
               <p className="text-[#7A6550] text-sm mb-8">
            Already have an account?{" "}
            <Link href="/login" className="text-sage font-semibold hover:underline">Sign in</Link>
          </p>

              <p className="text-[11.5px] text-[#7A6550] text-center leading-relaxed">
                By registering you agree to our{" "}
                <a href="#" className="text-sage font-semibold hover:underline">Terms</a> and{" "}
                <a href="#" className="text-sage font-semibold hover:underline">Privacy Policy</a>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}