import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Loader2, Mail } from "lucide-react";
import manMitraLogo from 'figma:asset/4e51058c9f440c30883e17d80b1b430d52cfe2ac.png';

interface OTPVerificationProps {
  email: string;
  onVerifySuccess: () => void;
  tempId: string;
  purpose?: 'signup' | 'reset';
}

export function OTPVerification({ email, onVerifySuccess, tempId, purpose = 'signup' }: OTPVerificationProps) {
  const [otp, setOTP] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [resendTimer, setResendTimer] = useState<number>(60);
  const [canResend, setCanResend] = useState<boolean>(false);
  const [attempts, setAttempts] = useState<number>(0);
  const maxAttempts = 5;
  const API_BASE = (import.meta as any).env?.VITE_API_BASE_URL || "http://localhost:5000";

  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => {
        setResendTimer(resendTimer - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [resendTimer]);

  const handleOTPChange = (value: string) => {
    // Only allow numbers and limit to 6 digits
    const numericValue = value.replace(/\D/g, '').slice(0, 6);
    setOTP(numericValue);
    if (error) setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (otp.length !== 6) {
      setError("Please enter a valid 6-digit OTP");
      return;
    }

    if (attempts >= maxAttempts) {
      setError("Too many attempts. Please try again after some time or contact support.");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const res = await fetch(`${API_BASE}/api/otp/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, purpose, code: otp })
      });
      const data = await res.json().catch(() => ({} as any));
      if (!res.ok || !data?.ok) {
        setAttempts(prev => prev + 1);
        const remain = Math.max(0, maxAttempts - (attempts + 1));
        setError(data?.message || `Invalid OTP. ${remain} attempts remaining.`);
        setIsLoading(false);
        setOTP("");
        return;
      }
      setIsLoading(false);
      onVerifySuccess();
    } catch (err: any) {
      setIsLoading(false);
      setError(err?.message || 'Failed to verify OTP');
    }
  };

  const handleResend = async () => {
    if (!canResend) return;

    setCanResend(false);
    setResendTimer(60);
    setError("");
    setOTP("");
    try {
      const res = await fetch(`${API_BASE}/api/otp/send`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, purpose })
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({} as any));
        setError(data?.message || 'Failed to resend OTP');
      }
    } catch (err: any) {
      setError(err?.message || 'Failed to resend OTP');
    }
  };

  const isBlocked = attempts >= maxAttempts;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F9FAFB] via-[#F0F7FF] to-[#F9FAFB] flex items-center justify-center p-8">
      <div className="w-full max-w-md">
        <Card className="p-8 shadow-xl border border-[#E6E9EF] rounded-3xl bg-white/90 backdrop-blur-sm">
          <div className="space-y-6">
            <div className="text-center space-y-4">
              <div className="w-20 h-20 mx-auto bg-white rounded-2xl flex items-center justify-center shadow-lg p-2">
                <img src={manMitraLogo} alt="ManMitra Logo" className="w-full h-full object-contain" />
              </div>
              
              <div>
                <h1 className="text-xl font-semibold text-[#374151] mb-2">
                  Verify Your Email
                </h1>
                <p className="text-sm text-[#6B7280] mb-1">
                  We sent a 6-digit OTP to your email
                </p>
                <p className="text-sm font-medium text-[#374151]">
                  {email}
                </p>
              </div>

              <div className="p-3 bg-[#F0F7FF] border border-[#BFDBFE] rounded-xl">
                <p className="text-xs text-[#374151]">
                  If you used a personal email, you will also be asked to verify 
                  your college email as part of the process.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="otp" className="text-sm font-medium text-[#374151]">
                  Enter 6-digit OTP *
                </Label>
                <Input
                  id="otp"
                  type="text"
                  value={otp}
                  onChange={(e) => handleOTPChange(e.target.value)}
                  placeholder="000000"
                  className="h-12 rounded-xl border-[#E6E9EF] focus:border-[#3A86FF] focus:ring-[#3A86FF] text-center text-lg tracking-[0.5em] font-medium"
                  maxLength={6}
                  disabled={isBlocked}
                  required
                />
              </div>

              {error && (
                <div className="p-3 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-sm text-[#EF4444]">
                  {error}
                </div>
              )}

              {isBlocked && (
                <div className="p-3 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-sm text-[#EF4444]">
                  <p className="font-medium mb-1">Account temporarily locked</p>
                  <p>Please contact support at support@manmitra.org or try again later.</p>
                </div>
              )}

              <div className="space-y-3">
                <Button
                  type="submit"
                  disabled={isLoading || otp.length !== 6 || isBlocked}
                  className="w-full h-12 bg-[#3A86FF] hover:bg-[#2563EB] text-white font-medium rounded-xl transition-all duration-200 disabled:opacity-50 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    "Verify OTP"
                  )}
                </Button>

                <div className="text-center">
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={handleResend}
                    disabled={!canResend || isBlocked}
                    className="text-sm text-[#3A86FF] hover:text-[#2563EB] hover:bg-transparent disabled:text-[#6B7280] disabled:cursor-not-allowed"
                  >
                    {!canResend ? (
                      `Resend OTP in ${resendTimer}s`
                    ) : (
                      "Resend OTP"
                    )}
                  </Button>
                </div>
              </div>
            </form>

            <div className="text-center">
              <p className="text-xs text-[#6B7280]">
                Didn't receive the code? Check your spam folder or try resending.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}