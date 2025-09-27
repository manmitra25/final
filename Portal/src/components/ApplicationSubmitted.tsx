import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { CheckCircle, Clock, Mail } from "lucide-react";
import manMitraLogo from 'figma:asset/4e51058c9f440c30883e17d80b1b430d52cfe2ac.png';

interface ApplicationSubmittedProps {
  applicationId: string;
  role: string;
  onViewStatus: () => void;
  onBackToLogin: () => void;
}

export function ApplicationSubmitted({ applicationId, role, onViewStatus, onBackToLogin }: ApplicationSubmittedProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F9FAFB] via-[#F0F7FF] to-[#F9FAFB] flex items-center justify-center p-8">
      <div className="w-full max-w-lg">
        <Card className="p-8 shadow-xl border border-[#E6E9EF] rounded-3xl bg-white/90 backdrop-blur-sm">
          <div className="text-center space-y-6">
            <div className="relative">
              <div className="w-24 h-24 mx-auto bg-white rounded-2xl flex items-center justify-center shadow-lg p-2">
                <img src={manMitraLogo} alt="ManMitra Logo" className="w-full h-full object-contain" />
              </div>
              <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-[#DCFCE7] rounded-full flex items-center justify-center shadow-lg">
                <CheckCircle className="w-6 h-6 text-[#10B981]" />
              </div>
            </div>

            <div>
              <h1 className="text-2xl font-semibold text-[#374151] mb-3">
                Application Submitted
              </h1>
              <p className="text-[#6B7280] mb-4">
                Thank you for applying to join ManMitra as a {role}. 
                Your application is now under review.
              </p>
              
              <div className="p-4 bg-[#F0F7FF] border border-[#BFDBFE] rounded-xl text-left">
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-[#3A86FF] rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-sm font-medium">1</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[#374151]">Application ID: {applicationId}</p>
                      <p className="text-xs text-[#6B7280]">Keep this for your records</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-[#E6E9EF] rounded-full flex items-center justify-center flex-shrink-0">
                      <Clock className="w-4 h-4 text-[#6B7280]" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[#374151]">Review Timeline</p>
                      <p className="text-xs text-[#6B7280]">We will notify you within 48–72 hours</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-[#DCFCE7] rounded-full flex items-center justify-center flex-shrink-0">
                      <Mail className="w-4 h-4 text-[#10B981]" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[#374151]">Email Confirmation</p>
                      <p className="text-xs text-[#6B7280]">Check your inbox for confirmation details</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <Button
                onClick={onViewStatus}
                className="w-full h-12 bg-[#3A86FF] hover:bg-[#2563EB] text-white font-medium rounded-xl transition-all duration-200 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
              >
                View Application Status
              </Button>
              
              <Button
                onClick={onBackToLogin}
                variant="outline"
                className="w-full h-12 border-2 border-[#3A86FF] text-[#3A86FF] hover:bg-[#3A86FF] hover:text-white font-medium rounded-xl transition-all duration-200 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
              >
                Return to Login
              </Button>
            </div>

            <div className="p-4 bg-[#F9FAFB] rounded-xl">
              <p className="text-xs text-[#6B7280] mb-2">
                <strong>What happens next?</strong>
              </p>
              <ul className="text-xs text-[#6B7280] space-y-1 text-left">
                <li>• Our team will review your application and documents</li>
                <li>• You'll receive an email update on your application status</li>
                <li>• If approved, you'll get login credentials to access the portal</li>
                <li>• For urgent inquiries, contact support@manmitra.org</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}