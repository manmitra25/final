import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Loader2, CheckCircle } from "lucide-react";

interface College {
  id: string;
  name: string;
  domain: string;
}

interface ForgotPasswordFormData {
  email: string;
  collegeId: string;
  otp: string;
  newPassword: string;
  confirmPassword: string;
}

interface ForgotPasswordModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  colleges: College[];
}

export function ForgotPasswordModal({ open, onOpenChange, colleges }: ForgotPasswordModalProps) {
  const [step, setStep] = useState<"email" | "otp" | "newPassword" | "success">("email");
  const [formData, setFormData] = useState<ForgotPasswordFormData>({
    email: "",
    collegeId: "",
    otp: "",
    newPassword: "",
    confirmPassword: ""
  });
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [resendTimer, setResendTimer] = useState<number>(0);

  const handleSubmitEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    setTimeout(() => {
      if (!formData.email || !formData.collegeId) {
        setError("Please fill in all required fields");
        setIsLoading(false);
        return;
      }

      setIsLoading(false);
      setStep("otp");
      setResendTimer(60);
      
      const countdown = setInterval(() => {
        setResendTimer(prev => {
          if (prev <= 1) {
            clearInterval(countdown);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }, 1500);
  };

  const handleSubmitOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    setTimeout(() => {
      if (formData.otp.length !== 6) {
        setError("Please enter a valid 6-digit OTP");
        setIsLoading(false);
        return;
      }

      setIsLoading(false);
      setStep("newPassword");
    }, 1500);
  };

  const handleSubmitPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    setTimeout(() => {
      if (formData.newPassword.length < 8) {
        setError("Password must be at least 8 characters long");
        setIsLoading(false);
        return;
      }

      if (formData.newPassword !== formData.confirmPassword) {
        setError("Passwords do not match");
        setIsLoading(false);
        return;
      }

      setIsLoading(false);
      setStep("success");
    }, 1500);
  };

  const handleClose = () => {
    setStep("email");
    setFormData({
      email: "",
      collegeId: "",
      otp: "",
      newPassword: "",
      confirmPassword: ""
    });
    setError("");
    setResendTimer(0);
    onOpenChange(false);
  };

  const renderEmailStep = () => (
    <form onSubmit={handleSubmitEmail} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="reset-email" className="text-sm font-medium text-[#374151]">
          Email Address *
        </Label>
        <Input
          id="reset-email"
          type="email"
          value={formData.email}
          onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
          placeholder="your.email@college.edu"
          className="h-11 rounded-xl border-[#E6E9EF] focus:border-[#3A86FF] focus:ring-[#3A86FF]"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="reset-college" className="text-sm font-medium text-[#374151]">
          College *
        </Label>
        <Select value={formData.collegeId} onValueChange={(value) => setFormData(prev => ({ ...prev, collegeId: value }))}>
          <SelectTrigger className="h-11 rounded-xl border-[#E6E9EF] focus:border-[#3A86FF] focus:ring-[#3A86FF]">
            <SelectValue placeholder="Select your college" />
          </SelectTrigger>
          <SelectContent>
            {colleges.map((college) => (
              <SelectItem key={college.id} value={college.id}>
                {college.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-sm text-[#EF4444]">
          {error}
        </div>
      )}

      <Button
        type="submit"
        disabled={isLoading}
        className="w-full h-12 bg-[#3A86FF] hover:bg-[#2563EB] text-white font-medium rounded-xl transition-all duration-200 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
      >
        {isLoading ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Sending OTP...
          </>
        ) : (
          "Send OTP"
        )}
      </Button>
    </form>
  );

  const renderOTPStep = () => (
    <form onSubmit={handleSubmitOTP} className="space-y-4">
      <div className="text-center space-y-2">
        <p className="text-sm text-[#6B7280]">
          We sent a 6-digit OTP to
        </p>
        <p className="text-sm font-medium text-[#374151]">{formData.email}</p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="otp" className="text-sm font-medium text-[#374151]">
          Enter OTP *
        </Label>
        <Input
          id="otp"
          type="text"
          value={formData.otp}
          onChange={(e) => setFormData(prev => ({ ...prev, otp: e.target.value.replace(/\D/g, '').slice(0, 6) }))}
          placeholder="123456"
          className="h-11 rounded-xl border-[#E6E9EF] focus:border-[#3A86FF] focus:ring-[#3A86FF] text-center text-lg tracking-widest"
          maxLength={6}
          required
        />
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-sm text-[#EF4444]">
          {error}
        </div>
      )}

      <Button
        type="submit"
        disabled={isLoading}
        className="w-full h-12 bg-[#3A86FF] hover:bg-[#2563EB] text-white font-medium rounded-xl transition-all duration-200 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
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
          disabled={resendTimer > 0}
          className="text-sm text-[#3A86FF] hover:text-[#2563EB] hover:bg-transparent disabled:text-[#6B7280]"
        >
          {resendTimer > 0 ? `Resend in ${resendTimer}s` : "Resend OTP"}
        </Button>
      </div>
    </form>
  );

  const renderPasswordStep = () => (
    <form onSubmit={handleSubmitPassword} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="new-password" className="text-sm font-medium text-[#374151]">
          New Password *
        </Label>
        <Input
          id="new-password"
          type="password"
          value={formData.newPassword}
          onChange={(e) => setFormData(prev => ({ ...prev, newPassword: e.target.value }))}
          placeholder="Enter new password"
          className="h-11 rounded-xl border-[#E6E9EF] focus:border-[#3A86FF] focus:ring-[#3A86FF]"
          required
        />
        <p className="text-xs text-[#6B7280]">Minimum 8 characters required</p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="confirm-password" className="text-sm font-medium text-[#374151]">
          Confirm Password *
        </Label>
        <Input
          id="confirm-password"
          type="password"
          value={formData.confirmPassword}
          onChange={(e) => setFormData(prev => ({ ...prev, confirmPassword: e.target.value }))}
          placeholder="Confirm new password"
          className="h-11 rounded-xl border-[#E6E9EF] focus:border-[#3A86FF] focus:ring-[#3A86FF]"
          required
        />
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-sm text-[#EF4444]">
          {error}
        </div>
      )}

      <Button
        type="submit"
        disabled={isLoading}
        className="w-full h-12 bg-[#3A86FF] hover:bg-[#2563EB] text-white font-medium rounded-xl transition-all duration-200 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
      >
        {isLoading ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Updating...
          </>
        ) : (
          "Update Password"
        )}
      </Button>
    </form>
  );

  const renderSuccessStep = () => (
    <div className="text-center space-y-6">
      <div className="mx-auto w-16 h-16 bg-[#DCFCE7] rounded-full flex items-center justify-center">
        <CheckCircle className="w-8 h-8 text-[#10B981]" />
      </div>
      <div>
        <h3 className="text-lg font-semibold text-[#374151] mb-2">Password Updated</h3>
        <p className="text-sm text-[#6B7280]">
          Your password has been successfully updated. You can now log in with your new password.
        </p>
      </div>
      <Button
        onClick={handleClose}
        className="w-full h-12 bg-[#3A86FF] hover:bg-[#2563EB] text-white font-medium rounded-xl transition-all duration-200 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
      >
        Back to Login
      </Button>
    </div>
  );

  const stepTitles = {
    email: "Reset Password",
    otp: "Verify Email",
    newPassword: "Set New Password",
    success: "Success"
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md rounded-2xl border-[#E6E9EF]">
        <DialogHeader>
          <DialogTitle className="text-center text-xl font-semibold text-[#374151]">
            {stepTitles[step]}
          </DialogTitle>
        </DialogHeader>
        <div className="py-4">
          {step === "email" && renderEmailStep()}
          {step === "otp" && renderOTPStep()}
          {step === "newPassword" && renderPasswordStep()}
          {step === "success" && renderSuccessStep()}
        </div>
      </DialogContent>
    </Dialog>
  );
}