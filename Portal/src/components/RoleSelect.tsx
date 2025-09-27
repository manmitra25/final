import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ArrowLeft, UserCheck, Users } from "lucide-react";
import manMitraLogo from 'figma:asset/4e51058c9f440c30883e17d80b1b430d52cfe2ac.png';

interface Role {
  id: "admin" | "counsellor" | "volunteer";
  name: string;
  icon: typeof UserCheck | typeof Users;
  description: string;
  details: string;
}

interface RoleSelectProps {
  onBack: () => void;
  onRoleSelect: (role: string) => void;
}

export function RoleSelect({ onBack, onRoleSelect }: RoleSelectProps) {
  const [selectedRole, setSelectedRole] = useState<string>("");

  const roles: Role[] = [
    {
      id: "admin",
      name: "Admin",
      icon: UserCheck,
      description: "Institution admin",
      details: "Create admin account for your college"
    },
    {
      id: "counsellor",
      name: "Counsellor",
      icon: UserCheck,
      description: "Licensed mental health professional",
      details: "Upload license and enter specialization"
    },
    {
      id: "volunteer",
      name: "Volunteer", 
      icon: Users,
      description: "Current student",
      details: "Requires training completion and consent"
    }
  ];

  const handleContinue = () => {
    if (selectedRole) {
      onRoleSelect(selectedRole);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F9FAFB] via-[#F0F7FF] to-[#F9FAFB] flex items-center justify-center p-8">
      <div className="w-full max-w-lg">
        <Card className="p-8 shadow-xl border border-[#E6E9EF] rounded-3xl bg-white/90 backdrop-blur-sm">
          <div className="space-y-6">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={onBack}
                className="p-2 h-auto hover:bg-[#F9FAFB] rounded-xl transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-[#6B7280]" />
              </Button>
              <div className="flex-1">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center p-1">
                    <img src={manMitraLogo} alt="ManMitra Logo" className="w-full h-full object-contain" />
                  </div>
                  <div>
                    <h1 className="text-xl font-semibold text-[#374151]">Request Account</h1>
                    <p className="text-sm text-[#6B7280]">Choose your role to get started</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-sm text-[#6B7280]">
                Admin accounts are created by your institution's SuperAdmin. 
                Select your role below to request access.
              </p>

              <div className="space-y-3">
                {roles.map((role) => {
                  const IconComponent = role.icon;
                  const isSelected = selectedRole === role.id;
                  
                  return (
                    <div
                      key={role.id}
                      onClick={() => setSelectedRole(role.id)}
                      className={`
                        p-4 rounded-2xl border-2 cursor-pointer transition-all duration-200 hover:scale-[1.02] hover:shadow-md
                        ${isSelected 
                          ? 'border-[#3A86FF] bg-[#F0F7FF] shadow-lg' 
                          : 'border-[#E6E9EF] bg-white hover:border-[#CBD5E1]'
                        }
                      `}
                    >
                      <div className="flex items-start space-x-4">
                        <div className={`
                          p-2 rounded-xl 
                          ${isSelected 
                            ? 'bg-[#3A86FF] text-white' 
                            : 'bg-[#F9FAFB] text-[#6B7280]'
                          }
                        `}>
                          <IconComponent className="w-5 h-5" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <h3 className="font-medium text-[#374151]">{role.name}</h3>
                            {isSelected && (
                              <div className="w-2 h-2 bg-[#3A86FF] rounded-full"></div>
                            )}
                          </div>
                          <p className="text-sm text-[#374151] mb-1">{role.description}</p>
                          <p className="text-xs text-[#6B7280]">{role.details}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <Button
              onClick={handleContinue}
              disabled={!selectedRole}
              className="w-full h-12 bg-[#3A86FF] hover:bg-[#2563EB] text-white font-medium rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
            >
              Continue
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}