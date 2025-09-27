import React, { useState } from "react";
import axios from "axios";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { ArrowLeft, Loader2, CheckCircle2 } from "lucide-react";
import { OTPVerification } from "./OTPVerification";

interface VolunteerSignupFormProps {
  onBack: () => void;
  onSuccess: (email: string) => void;
}

const skillsOptions = [
  "Active Listening",
  "Crisis Support",
  "Peer Mentoring",
  "Community Moderation",
  "Event Coordination",
];

export default function VolunteerSignupForm({ onBack, onSuccess }: VolunteerSignupFormProps) {
  const [step, setStep] = useState<"form" | "otp" | "complete">("form");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [skills, setSkills] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<string>("");
  const [error, setError] = useState<string>("");

  const API_BASE = (import.meta as any).env?.VITE_API_BASE_URL || "http://localhost:5000";

  const toggleSkill = (skill: string) => {
    setSkills(prev => prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]);
  };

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

  const isValid = name && email && password;

  if (step === 'otp') {
    return (
      <OTPVerification
        email={email}
        tempId="volunteer_signup"
        purpose="signup"
        onVerifySuccess={async () => {
          try {
            setIsLoading(true);
            setError("");
            const resp = await axios.post(`${API_BASE}/api/volunteer/signup`, {
              name,
              email,
              password,
              skills,
            }, {
              headers: { "Content-Type": "application/json" },
            });
            const msg = resp?.data?.message || 'Volunteer account created. Waiting for admin approval.';
            setMessage(msg);
            setStep('complete');
            onSuccess(email);
          } catch (err: any) {
            setError(err?.response?.data?.message || err?.message || 'Volunteer signup failed after OTP');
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
                <h1 className="text-xl font-semibold text-[#374151]">Volunteer Signup</h1>
                <p className="text-sm text-[#6B7280]">Apply to be a ManMitra volunteer</p>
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
                <Label htmlFor="password" className="text-sm font-medium text-[#374151]">Password *</Label>
                <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Create a secure password" required />
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium text-[#374151]">Skills (optional)</Label>
                <div className="grid grid-cols-2 gap-2">
                  {skillsOptions.map((s) => (
                    <button
                      type="button"
                      key={s}
                      onClick={() => toggleSkill(s)}
                      className={`text-left p-2 rounded-lg border ${skills.includes(s) ? 'border-[#3A86FF] bg-[#F0F7FF]' : 'border-[#E6E9EF] bg-white'}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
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
                {isLoading ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" />Submitting...</> : "Create Volunteer Account"}
              </Button>
            </form>
          </div>
        </Card>
      </div>
    </div>
  );
}
