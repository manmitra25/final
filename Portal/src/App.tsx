import React, { useState } from "react";
import { PortalLanding } from "./components/PortalLanding";
import { LoginForm } from "./components/LoginForm";
import { RoleSelect } from "./components/RoleSelect";
import { SignupForm } from "./components/SignupForm";
import AdminSignupForm from "./components/AdminSignupForm";
import VolunteerSignupForm from "./components/VolunteerSignupForm";
import { OTPVerification } from "./components/OTPVerification";
import { ApplicationSubmitted } from "./components/ApplicationSubmitted";
import { ApplicationStatus } from "./components/ApplicationStatus";
import { Toaster } from "./components/ui/sonner";
import manMitraLogo from 'figma:asset/4e51058c9f440c30883e17d80b1b430d52cfe2ac.png';

interface ApplicationData {
  role: string;
  displayName: string;
  email: string;
  collegeId: string;
  phone?: string;
  extra?: Record<string, any>;
}

interface NavigationData {
  role?: string;
  applicationData?: ApplicationData;
  applicationId?: string;
}

export default function App() {
  const [currentView, setCurrentView] = useState<string>("landing");
  const [selectedRole, setSelectedRole] = useState<string>("");
  const [applicationData, setApplicationData] = useState<ApplicationData | null>(null);
  const [applicationId, setApplicationId] = useState<string>("");

  const handleNavigation = (view: string, data: NavigationData | null = null) => {
    setCurrentView(view);
    if (data) {
      if (data.role) setSelectedRole(data.role);
      if (data.applicationData) setApplicationData(data.applicationData);
      if (data.applicationId) setApplicationId(data.applicationId);
    }
  };

  const generateApplicationId = (): string => {
    return "APP" + Date.now().toString().slice(-6);
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case "landing":
        return (
          <PortalLanding
            onLogin={() => handleNavigation("login")}
            onRequestAccount={() => handleNavigation("roleSelect")}
          />
        );

      case "login":
        return (
          <LoginForm
            onBack={() => handleNavigation("landing")}
            onLoginSuccess={(user: { role: string; token: string }) => {
              // Redirect to correct workspace dashboard by role
              switch (user.role) {
                case "admin":
                  window.location.href = "http://localhost:3001/dashboard";
                  break;
                case "volunteer":
                  window.location.href = "http://localhost:3003/dashboard";
                  break;
                case "counsellor":
                case "therapist":
                  window.location.href = "http://localhost:3004/counsellor/dashboard";
                  break;
                default:
                  // student/user
                  window.location.href = "http://localhost:3000/dashboard";
              }
            }}
          />
        );

      case "roleSelect":
        return (
          <RoleSelect
            onBack={() => handleNavigation("landing")}
            onRoleSelect={(role: string) => handleNavigation("signup", { role })}
          />
        );

      case "signup":
        if (selectedRole === "admin") {
          return (
            <AdminSignupForm
              onBack={() => handleNavigation("roleSelect")}
              onSuccess={(email: string) => {
                // After admin signup, route to login to authenticate via backend
                handleNavigation("login", { role: "admin" as any });
              }}
            />
          );
        }
        if (selectedRole === "volunteer") {
          return (
            <VolunteerSignupForm
              onBack={() => handleNavigation("roleSelect")}
              onSuccess={(email: string) => {
                // After volunteer signup, show Application Submitted page (pending admin approval)
                const appId = generateApplicationId();
                setApplicationId(appId);
                handleNavigation("applicationSubmitted", { role: "volunteer" as any, applicationId: appId });
              }}
            />
          );
        }
        if (selectedRole === "counsellor") {
          return (
            <SignupForm
              role="counsellor"
              onBack={() => handleNavigation("roleSelect")}
              onSubmit={(data: ApplicationData) => {
                setApplicationData(data);
                handleNavigation("otpVerification");
              }}
            />
          );
        }
        // Fallback to existing SignupForm for counsellor flow
        return (
          <SignupForm
            role={selectedRole}
            onBack={() => handleNavigation("roleSelect")}
            onSubmit={(data: ApplicationData) => {
              setApplicationData(data);
              handleNavigation("otpVerification");
            }}
          />
        );

      case "otpVerification":
        return (
          <OTPVerification
            email={applicationData?.email || "user@example.com"}
            tempId="temp123"
            onVerifySuccess={() => {
              const appId = generateApplicationId();
              setApplicationId(appId);
              handleNavigation("applicationSubmitted");
            }}
          />
        );

      case "applicationSubmitted":
        return (
          <ApplicationSubmitted
            applicationId={applicationId}
            role={selectedRole}
            onViewStatus={() => handleNavigation("applicationStatus", { applicationId })}
            onBackToLogin={() => handleNavigation("login")}
          />
        );

      case "applicationStatus":
        return (
          <ApplicationStatus
            applicationId={applicationId || "APP002"}
            onBack={() => handleNavigation("landing")}
            onSetPassword={() => {
              alert("Set password functionality would redirect to secure password setup page");
              handleNavigation("login");
            }}
            onReapply={() => handleNavigation("roleSelect")}
          />
        );

      case "loginSuccess":
        return (
          <div className="min-h-screen bg-gradient-to-br from-[#F9FAFB] via-[#F0F7FF] to-[#F9FAFB] flex items-center justify-center p-8">
            <div className="text-center space-y-6">
              <div className="w-24 h-24 mx-auto bg-white rounded-2xl flex items-center justify-center shadow-lg p-2">
                <img src={manMitraLogo} alt="ManMitra Logo" className="w-full h-full object-contain" />
              </div>
              <div>
                <h1 className="text-2xl font-semibold text-[#374151] mb-2">Welcome to ManMitra Portal</h1>
                <p className="text-[#6B7280]">Login successful! You would be redirected to the main dashboard.</p>
              </div>
              <button
                onClick={() => handleNavigation("landing")}
                className="px-8 py-3 bg-[#3A86FF] text-white rounded-xl hover:bg-[#2563EB] transition-all duration-200 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] font-medium"
              >
                Back to Portal
              </button>
            </div>
          </div>
        );

      default:
        return (
          <PortalLanding
            onLogin={() => handleNavigation("login")}
            onRequestAccount={() => handleNavigation("roleSelect")}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      {renderCurrentView()}
      <Toaster />
    </div>
  );
}