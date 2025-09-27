import React, { useState } from "react";
import axios from "axios";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { ArrowLeft, Loader2, CheckCircle2 } from "lucide-react";
import { OTPVerification } from "./OTPVerification";

interface AdminSignupFormProps {
  onBack: () => void;
  onSuccess: (email: string) => void;
}

export default function AdminSignupForm({ onBack, onSuccess }: AdminSignupFormProps) {
  const [step, setStep] = useState<"form" | "otp" | "complete">("form");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [collegeName, setCollegeName] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<string>("");
  const [error, setError] = useState<string>("");

  const API_BASE = (import.meta as any).env?.VITE_API_BASE_URL || "http://localhost:5000";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setIsLoading(true);

    try {
      // Step 1: send OTP
      await axios.post(`${API_BASE}/api/otp/send`, {
        email,
        purpose: 'signup'
      }, { headers: { 'Content-Type': 'application/json' } });
      setStep("otp");
    } catch (err: any) {
      setError(err?.response?.data?.message || err?.message || "Signup failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const isValid = name && email && password && collegeName;

  // OTP step UI
  if (step === 'otp') {
    return (
      <OTPVerification
        email={email}
        tempId="admin_signup"
        purpose="signup"
        onVerifySuccess={async () => {
          try {
            setIsLoading(true);
            setError("");
            await axios.post(`${API_BASE}/api/admin/signup`, {
              name,
              email,
              password,
              collegeName,
            }, {
              headers: { "Content-Type": "application/json" },
            });
            setMessage("Admin registered successfully. You can now login from the Portal.");
            setStep('complete');
            onSuccess(email);
          } catch (err: any) {
            setError(err?.response?.data?.message || err?.message || 'Admin signup failed after OTP');
            setStep('form');
          } finally {
            setIsLoading(false);
          }
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F9FAFB] via-[#F0F7FF] to-[#F9FAFB] flex items-center justify-center p-8">
      <div className="w-full max-w-md">
        <Card className="p-8 shadow-xl border border-[#E6E9EF] rounded-3xl bg-white/90 backdrop-blur-sm">
          <div className="space-y-6">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" onClick={onBack} className="p-2 h-auto hover:bg-[#F9FAFB] rounded-xl transition-colors">
                <ArrowLeft className="w-5 h-5 text-[#6B7280]" />
              </Button>
              <div className="flex-1">
                <h1 className="text-xl font-semibold text-[#374151]">Admin Signup</h1>
                <p className="text-sm text-[#6B7280]">Create an admin account for your institution</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-sm font-medium text-[#374151]">Full Name *</Label>
                <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium text-[#374151]">Email *</Label>
                <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your.email@college.edu" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="collegeName" className="text-sm font-medium text-[#374151]">College Name *</Label>
                <Input id="collegeName" value={collegeName} onChange={(e) => setCollegeName(e.target.value)} placeholder="Institution / College name" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium text-[#374151]">Password *</Label>
                <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Create a secure password" required />
              </div>

              {error && (
                <div className="p-3 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-sm text-[#EF4444]">{error}</div>
              )}

              {message && (
                <div className="p-3 rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] text-sm text-[#166534] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />{message}
                </div>
              )}

              <Button type="submit" disabled={!isValid || isLoading} className="w-full h-11">
                {isLoading ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" />Creating...</> : "Create Admin Account"}
              </Button>
            </form>
          </div>
        </Card>
      </div>
    </div>
  );
}
