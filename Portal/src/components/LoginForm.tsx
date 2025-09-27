import React, { useState } from "react";
import axios from "axios";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { ArrowLeft, Eye, EyeOff, Loader2 } from "lucide-react";
import { ForgotPasswordModal } from "./ForgotPasswordModal";

interface College {
  id: string;
  name: string;
  domain: string;
}

interface LoginFormData {
  email: string;
  collegeId: string;
  role: string;
  password: string;
}

interface LoginFormProps {
  onBack: () => void;
  onLoginSuccess?: (user: { role: string; token: string }) => void;
}

const colleges: College[] = [
  { id: "MIT001", name: "MIT College of Engineering", domain: "mitcoe.edu" },
  { id: "BITS001", name: "BITS Pilani", domain: "bits-pilani.ac.in" },
  { id: "IIT001", name: "IIT Bombay", domain: "iitb.ac.in" },
  { id: "NIT001", name: "NIT Trichy", domain: "nitt.edu" },
];

const roles = ["admin", "volunteer", "counsellor"];

export function LoginForm({ onBack, onLoginSuccess }: LoginFormProps) {
  const [formData, setFormData] = useState<LoginFormData>({
    email: "",
    collegeId: "MIT001",
    role: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [showForgotPassword, setShowForgotPassword] = useState(false);

  const handleInputChange = (field: keyof LoginFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (error) setError("");
  };

  const isFormValid = (): boolean => {
    const { email, collegeId, role, password } = formData;
    if (!role) return false;
    if (role === "admin") return !!email && !!password;
    if (role === "volunteer") return !!email && !!collegeId && !!password;
    if (role === "counsellor") return !!email && !!password;
    return false;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const { email, collegeId, role, password } = formData;

      if (!isFormValid()) {
        setError("Please fill in all required fields.");
        setIsLoading(false);
        return;
      }

      const API_BASE = (import.meta as any).env?.VITE_API_BASE_URL || "http://localhost:5000";

      let loginUrl = "";
      let storageKey = "";

      if (role === "admin") {
        loginUrl = `${API_BASE}/api/admin/login`;
        storageKey = "mm_admin_token";
      } else if (role === "volunteer") {
        loginUrl = `${API_BASE}/api/volunteer/login`;
        storageKey = "mm_volunteer_token";
      } else if (role === "counsellor") {
        // Counselor auth via portal endpoint -> therapist login
        loginUrl = `${API_BASE}/api/portal/therapist/login`;
        storageKey = "mm_counselor_token";
      } else {
        setError("Unsupported role selected.");
        setIsLoading(false);
        return;
      }

      const payload = role === "admin" ? { email, password } : { email, collegeId, password };

      const resp = await axios.post(loginUrl, payload, {
        headers: { "Content-Type": "application/json" },
      });

      const token: string = resp?.data?.token;
      if (!token) throw new Error("No token received from server");

      localStorage.setItem(storageKey, token);
      // Notify parent with role for redirect handling
      onLoginSuccess?.({ role, token });
      setIsLoading(false);
      return;
    } catch (err: any) {
      setError(err?.response?.data?.message || err?.message || "Login failed. Please try again.");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F9FAFB] via-[#F0F7FF] to-[#F9FAFB] flex items-center justify-center p-8">
      <div className="w-full max-w-md">
        <Card className="p-8 shadow-xl border border-[#E6E9EF] rounded-3xl bg-white/90 backdrop-blur-sm">
          <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" onClick={onBack} className="p-2 h-auto hover:bg-[#F9FAFB] rounded-xl transition-colors">
                <ArrowLeft className="w-5 h-5 text-[#6B7280]" />
              </Button>
              <div className="flex-1">
                <h1 className="text-xl font-semibold text-[#374151]">Login to Portal</h1>
                <p className="text-sm text-[#6B7280]">Access your institutional account</p>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Role Selector */}
              <div className="space-y-2">
                <Label htmlFor="role" className="text-sm font-medium text-[#374151]">Role *</Label>
                <Select value={formData.role} onValueChange={(value) => handleInputChange("role", value)}>
                  <SelectTrigger className="h-11 rounded-xl border-[#E6E9EF] focus:border-[#3A86FF] focus:ring-[#3A86FF]">
                    <SelectValue placeholder="Select your role" />
                  </SelectTrigger>
                  <SelectContent>
                    {roles.map(role => (
                      <SelectItem key={role} value={role}>{role.charAt(0).toUpperCase() + role.slice(1)}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Email */}
              {formData.role && (
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium text-[#374151]">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    placeholder="your.email@college.edu"
                    className="h-11 rounded-xl border-[#E6E9EF] focus:border-[#3A86FF] focus:ring-[#3A86FF]"
                    required
                  />
                </div>
              )}

              {/* College (only for Volunteer) */}
              {formData.role === "volunteer" && (
                <div className="space-y-2">
                  <Label htmlFor="college" className="text-sm font-medium text-[#374151]">College *</Label>
                  <Select value={formData.collegeId} onValueChange={(value) => handleInputChange("collegeId", value)}>
                    <SelectTrigger className="h-11 rounded-xl border-[#E6E9EF] focus:border-[#3A86FF] focus:ring-[#3A86FF]">
                      <SelectValue placeholder="Select your college" />
                    </SelectTrigger>
                    <SelectContent>
                      {colleges.map(college => (
                        <SelectItem key={college.id} value={college.id}>
                          {college.name} ({college.domain})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {/* Password */}
              {formData.role && (
                <div className="space-y-2 relative">
                  <Label htmlFor="password" className="text-sm font-medium text-[#374151]">Password *</Label>
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={(e) => handleInputChange("password", e.target.value)}
                    placeholder="Enter your password"
                    className="h-11 rounded-xl border-[#E6E9EF] focus:border-[#3A86FF] focus:ring-[#3A86FF] pr-10"
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-2 top-1/2 -translate-y-1/2 h-7 w-7 p-0 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4 text-[#6B7280]" /> : <Eye className="h-4 w-4 text-[#6B7280]" />}
                  </Button>
                </div>
              )}

              {/* Error */}
              {error && (
                <div className="p-3 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-sm text-[#EF4444]">
                  {error}
                </div>
              )}

              {/* Submit */}
              {formData.role && (
                <Button type="submit" disabled={isLoading || !isFormValid()}>
                  {isLoading ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" />Signing in...</> : "Login"}
                </Button>
              )}

              <div className="text-center">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setShowForgotPassword(true)}
                  className="text-sm text-[#3A86FF] hover:text-[#2563EB] hover:bg-transparent"
                >
                  Forgot password?
                </Button>
              </div>
            </form>
          </div>
        </Card>
      </div>

      <ForgotPasswordModal
        open={showForgotPassword}
        onOpenChange={setShowForgotPassword}
        colleges={colleges}
      />
    </div>
  );
}
