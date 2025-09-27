import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { ArrowLeft, Clock, CheckCircle, XCircle, AlertCircle } from "lucide-react";
import manMitraLogo from 'figma:asset/4e51058c9f440c30883e17d80b1b430d52cfe2ac.png';

interface Application {
  id: string;
  role: string;
  status: "pending" | "approved" | "rejected";
  submittedAt: string;
  lastUpdatedAt: string;
  applicantName: string;
  reviewerNotes?: string | null;
  nextSteps?: string;
}

interface ApplicationStatusProps {
  applicationId: string;
  onBack: () => void;
  onSetPassword: () => void;
  onReapply: () => void;
}

const mockApplications: Record<string, Application> = {
  "APP001": {
    id: "APP001",
    role: "counsellor",
    status: "pending",
    submittedAt: "2024-01-15T10:30:00Z",
    lastUpdatedAt: "2024-01-15T10:30:00Z",
    applicantName: "Dr. Sarah Johnson",
    reviewerNotes: null
  },
  "APP002": {
    id: "APP002", 
    role: "volunteer",
    status: "approved",
    submittedAt: "2024-01-10T14:20:00Z",
    lastUpdatedAt: "2024-01-12T09:15:00Z",
    applicantName: "Rahul Sharma",
    reviewerNotes: null,
    nextSteps: "You will receive an email with a secure set-password link. After setting password, sign in at portal login."
  },
  "APP003": {
    id: "APP003",
    role: "counsellor", 
    status: "rejected",
    submittedAt: "2024-01-08T16:45:00Z",
    lastUpdatedAt: "2024-01-11T11:30:00Z",
    applicantName: "John Doe",
    reviewerNotes: "License verification could not be completed. Please ensure all documents are clear and valid, then reapply."
  }
};

export function ApplicationStatus({ applicationId = "APP002", onBack, onSetPassword, onReapply }: ApplicationStatusProps) {
  const application = mockApplications[applicationId] || mockApplications.APP002;

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock className="w-5 h-5 text-[#6B7280]" />;
      case "approved":
        return <CheckCircle className="w-5 h-5 text-[#10B981]" />;
      case "rejected":
        return <XCircle className="w-5 h-5 text-[#EF4444]" />;
      default:
        return <AlertCircle className="w-5 h-5 text-[#6B7280]" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      pending: "bg-[#FEF3C7] text-[#92400E] border-[#F59E0B]",
      approved: "bg-[#DCFCE7] text-[#065F46] border-[#10B981]", 
      rejected: "bg-[#FEE2E2] text-[#991B1B] border-[#EF4444]"
    };

    return (
      <Badge 
        className={`${variants[status as keyof typeof variants]} rounded-full px-3 py-1 font-medium text-xs border`}
      >
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F9FAFB] via-[#F0F7FF] to-[#F9FAFB] flex items-center justify-center p-8">
      <div className="w-full max-w-2xl">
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
                    <h1 className="text-xl font-semibold text-[#374151]">Application Status</h1>
                    <p className="text-sm text-[#6B7280]">Track your application progress</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              {/* Application Overview */}
              <div className="p-4 bg-[#F9FAFB] rounded-xl">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(application.status)}
                    <div>
                      <h3 className="font-medium text-[#374151]">
                        {application.role.charAt(0).toUpperCase() + application.role.slice(1)} Application
                      </h3>
                      <p className="text-sm text-[#6B7280]">ID: {application.id}</p>
                    </div>
                  </div>
                  {getStatusBadge(application.status)}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-[#6B7280]">Submitted</p>
                    <p className="font-medium text-[#374151]">{formatDate(application.submittedAt)}</p>
                  </div>
                  <div>
                    <p className="text-[#6B7280]">Last Updated</p>
                    <p className="font-medium text-[#374151]">{formatDate(application.lastUpdatedAt)}</p>
                  </div>
                </div>
              </div>

              {/* Status-specific content */}
              {application.status === "pending" && (
                <div className="p-4 bg-[#FFFBEB] border border-[#FDE68A] rounded-xl">
                  <div className="flex items-start space-x-3">
                    <Clock className="w-5 h-5 text-[#F59E0B] mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium text-[#92400E] mb-1">Under Review</h4>
                      <p className="text-sm text-[#92400E] mb-2">
                        Your application is being reviewed by our team. We'll notify you via email once the review is complete.
                      </p>
                      <p className="text-xs text-[#92400E]">
                        Expected timeline: 48-72 hours from submission
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {application.status === "approved" && (
                <div className="p-4 bg-[#F0FDF4] border border-[#BBF7D0] rounded-xl">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-[#10B981] mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium text-[#065F46] mb-1">Application Approved</h4>
                      <p className="text-sm text-[#065F46] mb-3">
                        Congratulations! Your application has been approved.
                      </p>
                      {application.nextSteps && (
                        <div className="p-3 bg-white rounded-lg border border-[#BBF7D0]">
                          <p className="text-sm text-[#374151]">
                            <strong>Next Steps:</strong> {application.nextSteps}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {application.status === "rejected" && (
                <div className="p-4 bg-[#FEF2F2] border border-[#FECACA] rounded-xl">
                  <div className="flex items-start space-x-3">
                    <XCircle className="w-5 h-5 text-[#EF4444] mt-0.5 flex-shrink-0" />
                    <div className="w-full">
                      <h4 className="font-medium text-[#991B1B] mb-1">Application Not Approved</h4>
                      <p className="text-sm text-[#991B1B] mb-3">
                        Unfortunately, we cannot approve your application at this time.
                      </p>
                      
                      {application.reviewerNotes && (
                        <div className="p-3 bg-white rounded-lg border border-[#FECACA] mb-3">
                          <p className="text-sm text-[#374151]">
                            <strong>Feedback:</strong> {application.reviewerNotes}
                          </p>
                        </div>
                      )}

                      <div className="flex space-x-3">
                        <Button
                          onClick={onReapply}
                          size="sm"
                          className="bg-[#3A86FF] hover:bg-[#2563EB] text-white rounded-lg"
                        >
                          Apply Again
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-[#EF4444] text-[#EF4444] hover:bg-[#EF4444] hover:text-white rounded-lg"
                          onClick={() => window.open('mailto:support@manmitra.org?subject=Application Appeal - ' + application.id)}
                        >
                          Contact Support
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Set Password Action for Approved Applications */}
              {application.status === "approved" && (
                <div className="flex space-x-3">
                  <Button
                    onClick={onSetPassword}
                    className="flex-1 h-12 bg-[#3A86FF] hover:bg-[#2563EB] text-white font-medium rounded-xl transition-all duration-200 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
                  >
                    Set Account Password
                  </Button>
                  <Button
                    onClick={onBack}
                    variant="outline"
                    className="flex-1 h-12 border-2 border-[#3A86FF] text-[#3A86FF] hover:bg-[#3A86FF] hover:text-white font-medium rounded-xl transition-all duration-200 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
                  >
                    Back to Login
                  </Button>
                </div>
              )}

              {/* General Actions */}
              {application.status === "pending" && (
                <div className="text-center">
                  <Button
                    onClick={onBack}
                    variant="outline"
                    className="h-12 px-8 border-2 border-[#3A86FF] text-[#3A86FF] hover:bg-[#3A86FF] hover:text-white font-medium rounded-xl transition-all duration-200 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
                  >
                    Back to Login
                  </Button>
                </div>
              )}

              {/* Support Information */}
              <div className="p-4 bg-[#F9FAFB] rounded-xl">
                <h4 className="font-medium text-[#374151] mb-2">Need Help?</h4>
                <div className="text-sm text-[#6B7280] space-y-1">
                  <p>• For urgent inquiries, email us at <a href="mailto:support@manmitra.org" className="text-[#3A86FF] hover:underline">support@manmitra.org</a></p>
                  <p>• Include your Application ID ({application.id}) in your message</p>
                  <p>• Check our <a href="#" className="text-[#3A86FF] hover:underline">FAQ section</a> for common questions</p>
                </div>
              </div>

              {/* Application Timeline */}
              <div className="p-4 bg-white border border-[#E6E9EF] rounded-xl">
                <h4 className="font-medium text-[#374151] mb-3">Application Timeline</h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-[#10B981] rounded-full"></div>
                    <div>
                      <p className="text-sm font-medium text-[#374151]">Application Submitted</p>
                      <p className="text-xs text-[#6B7280]">{formatDate(application.submittedAt)}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className={`w-2 h-2 rounded-full ${
                      application.status !== "pending" ? "bg-[#10B981]" : "bg-[#E6E9EF]"
                    }`}></div>
                    <div>
                      <p className={`text-sm font-medium ${
                        application.status !== "pending" ? "text-[#374151]" : "text-[#6B7280]"
                      }`}>
                        Review {application.status === "pending" ? "In Progress" : "Completed"}
                      </p>
                      <p className="text-xs text-[#6B7280]">
                        {application.status !== "pending" ? formatDate(application.lastUpdatedAt) : "Pending"}
                      </p>
                    </div>
                  </div>

                  {application.status === "approved" && (
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-[#E6E9EF] rounded-full"></div>
                      <div>
                        <p className="text-sm font-medium text-[#6B7280]">Account Setup</p>
                        <p className="text-xs text-[#6B7280]">Pending password setup</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}