import { Button } from "./ui/button";
import { Card } from "./ui/card";
import manMitraLogo from 'figma:asset/4e51058c9f440c30883e17d80b1b430d52cfe2ac.png';

interface PortalLandingProps {
  onLogin: () => void;
  onRequestAccount: () => void;
}

export function PortalLanding({ onLogin, onRequestAccount }: PortalLandingProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F9FAFB] via-[#F0F7FF] to-[#F9FAFB] flex items-center justify-center p-8">
      <div className="w-full max-w-md">
        <Card className="p-8 shadow-xl border border-[#E6E9EF] rounded-3xl bg-white/90 backdrop-blur-sm">
          <div className="text-center space-y-6">
            <div className="space-y-4">
              <div className="w-20 h-20 mx-auto bg-white rounded-2xl flex items-center justify-center shadow-lg p-2">
                <img src={manMitraLogo} alt="ManMitra Logo" className="w-full h-full object-contain" />
              </div>
              <div>
                <h1 className="text-2xl font-semibold text-[#374151] mb-2">
                  Portal Access
                </h1>
                <h2 className="text-lg text-[#374151] mb-3">
                  Admins, Counsellors & Volunteers
                </h2>
                <p className="text-sm text-[#6B7280] leading-relaxed">
                  If you're an administrator your account is created by Super Admin. 
                  Counsellors and Volunteers can request accounts here.
                </p>
              </div>
            </div>
            
            <div className="space-y-3">
              <Button 
                onClick={onLogin}
                className="w-full h-12 bg-[#3A86FF] hover:bg-[#2563EB] text-white font-medium rounded-xl transition-all duration-200 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
              >
                Login
              </Button>
              <Button 
                onClick={onRequestAccount}
                variant="outline"
                className="w-full h-12 border-2 border-[#3A86FF] text-[#3A86FF] hover:bg-[#3A86FF] hover:text-white font-medium rounded-xl transition-all duration-200 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
              >
                Request Account
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}