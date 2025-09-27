import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Checkbox } from "./ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { ArrowLeft, Upload, Loader2, X } from "lucide-react";
import manMitraLogo from 'figma:asset/4e51058c9f440c30883e17d80b1b430d52cfe2ac.png';

interface College {
  id: string;
  name: string;
  domain: string;
}

interface SignupFormData {
  displayName: string;
  email: string;
  collegeId: string;
  phone: string;
  // Counsellor specific
  qualification: string;
  licenseNumber: string;
  selectedSpecializations: string[];
  // Volunteer specific
  studentId: string;
  year: string;
  department: string;
  trainingCompleted: boolean;
  supervisorConsent: boolean;
  // Common
  termsAccepted: boolean;
}

interface SignupFormProps {
  role: "counsellor" | "volunteer";
  onBack: () => void;
  onSubmit: (data: any) => void;
}

const colleges: College[] = [
  { id: "MIT001", name: "MIT College of Engineering", domain: "mitcoe.edu" },
  { id: "BITS001", name: "BITS Pilani", domain: "bits-pilani.ac.in" },
  { id: "IIT001", name: "IIT Bombay", domain: "iitb.ac.in" },
  { id: "NIT001", name: "NIT Trichy", domain: "nitt.edu" }
];

const specializations = [
  "Anxiety Disorders",
  "Depression",
  "Career Counseling",
  "Relationship Issues",
  "Academic Stress",
  "Substance Abuse",
  "Trauma Counseling",
  "Family Therapy"
];

const departments = [
  "Computer Science",
  "Mechanical Engineering",
  "Electrical Engineering",
  "Civil Engineering",
  "Psychology",
  "Business Administration",
  "Arts & Sciences"
];

const years = ["1st Year", "2nd Year", "3rd Year", "4th Year", "Graduate"];

export function SignupForm({ role, onBack, onSubmit }: SignupFormProps) {
  const [formData, setFormData] = useState<SignupFormData>({
    displayName: "",
    email: "",
    collegeId: "",
    phone: "",
    // Counsellor specific
    qualification: "",
    licenseNumber: "",
    selectedSpecializations: [],
    // Volunteer specific
    studentId: "",
    year: "",
    department: "",
    trainingCompleted: false,
    supervisorConsent: false,
    // Common
    termsAccepted: false
  });
  
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (field: keyof SignupFormData, value: string | boolean | string[]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  const handleSpecializationToggle = (spec: string) => {
    setFormData(prev => ({
      ...prev,
      selectedSpecializations: prev.selectedSpecializations.includes(spec)
        ? prev.selectedSpecializations.filter(s => s !== spec)
        : [...prev.selectedSpecializations, spec]
    }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        setErrors(prev => ({ ...prev, file: "File size must be less than 5MB" }));
        return;
      }
      if (!['application/pdf', 'image/jpeg', 'image/png'].includes(file.type)) {
        setErrors(prev => ({ ...prev, file: "Only PDF, JPEG, and PNG files are allowed" }));
        return;
      }
      setUploadedFile(file);
      setErrors(prev => ({ ...prev, file: "" }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.displayName.trim()) newErrors.displayName = "Display name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    if (!formData.collegeId) newErrors.collegeId = "College selection is required";
    if (!formData.termsAccepted) newErrors.terms = "You must accept the terms and privacy policy";

    if (role === "counsellor") {
      if (!formData.qualification.trim()) newErrors.qualification = "Professional qualification is required";
      if (!formData.licenseNumber.trim()) newErrors.licenseNumber = "License number is required";
      if (!uploadedFile) newErrors.file = "License document is required";
      if (formData.selectedSpecializations.length === 0) newErrors.specializations = "Select at least one specialization";
    }

    if (role === "volunteer") {
      if (!formData.studentId.trim()) newErrors.studentId = "Student ID is required";
      if (!formData.year) newErrors.year = "Year is required";
      if (!formData.department) newErrors.department = "Department is required";
      if (!formData.trainingCompleted) newErrors.training = "Training completion is required";
      if (!formData.supervisorConsent) newErrors.consent = "Supervisor consent is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsLoading(true);

    // Simulate API submission
    setTimeout(() => {
      const applicationData = {
        role,
        displayName: formData.displayName,
        email: formData.email,
        collegeId: formData.collegeId,
        phone: formData.phone,
        extra: role === "counsellor" ? {
          licenseNumber: formData.licenseNumber,
          qualification: formData.qualification,
          specializations: formData.selectedSpecializations,
          licenseFileUrl: "s3://uploads/license_" + Date.now() + ".pdf"
        } : {
          studentId: formData.studentId,
          department: formData.department,
          year: formData.year,
          trainingCompleted: formData.trainingCompleted
        }
      };

      console.log("Application submitted:", applicationData);
      setIsLoading(false);
      onSubmit(applicationData);
    }, 2000);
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
                    <h1 className="text-xl font-semibold text-[#374151]">
                      Apply as {role === "counsellor" ? "Counsellor" : "Volunteer"}
                    </h1>
                    <p className="text-sm text-[#6B7280]">Fill in your details to request access</p>
                  </div>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Common Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="displayName" className="text-sm font-medium text-[#374151]">
                    Full Name *
                  </Label>
                  <Input
                    id="displayName"
                    value={formData.displayName}
                    onChange={(e) => handleInputChange("displayName", e.target.value)}
                    placeholder="As you'd like it to appear"
                    className="h-11 rounded-xl border-[#E6E9EF] focus:border-[#3A86FF] focus:ring-[#3A86FF]"
                    required
                  />
                  {errors.displayName && <p className="text-xs text-[#EF4444]">{errors.displayName}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium text-[#374151]">
                    Email Address *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    placeholder="your.email@college.edu"
                    className="h-11 rounded-xl border-[#E6E9EF] focus:border-[#3A86FF] focus:ring-[#3A86FF]"
                    required
                  />
                  <p className="text-xs text-[#6B7280]">Use your college email for faster verification</p>
                  {errors.email && <p className="text-xs text-[#EF4444]">{errors.email}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="college" className="text-sm font-medium text-[#374151]">
                    College *
                  </Label>
                  <Select value={formData.collegeId} onValueChange={(value) => handleInputChange("collegeId", value)}>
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
                  {errors.collegeId && <p className="text-xs text-[#EF4444]">{errors.collegeId}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-sm font-medium text-[#374151]">
                    Phone {role === "counsellor" ? "*" : "(Optional)"}
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    placeholder="+91 98765 43210"
                    className="h-11 rounded-xl border-[#E6E9EF] focus:border-[#3A86FF] focus:ring-[#3A86FF]"
                    required={role === "counsellor"}
                  />
                  {role === "counsellor" && (
                    <p className="text-xs text-[#6B7280]">Emergency contact for counsellors</p>
                  )}
                </div>
              </div>

              {/* Counsellor Specific Fields */}
              {role === "counsellor" && (
                <div className="space-y-4 p-4 bg-[#F0F7FF] rounded-xl border border-[#BFDBFE]">
                  <h3 className="font-medium text-[#374151]">Professional Information</h3>
                  
                  <div className="space-y-2">
                    <Label htmlFor="qualification" className="text-sm font-medium text-[#374151]">
                      Professional Qualification *
                    </Label>
                    <Textarea
                      id="qualification"
                      value={formData.qualification}
                      onChange={(e) => handleInputChange("qualification", e.target.value)}
                      placeholder="e.g., M.Phil Clinical Psychology, M.A. Counseling Psychology"
                      className="rounded-xl border-[#E6E9EF] focus:border-[#3A86FF] focus:ring-[#3A86FF]"
                      rows={2}
                      required
                    />
                    {errors.qualification && <p className="text-xs text-[#EF4444]">{errors.qualification}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="licenseNumber" className="text-sm font-medium text-[#374151]">
                      License Number *
                    </Label>
                    <Input
                      id="licenseNumber"
                      value={formData.licenseNumber}
                      onChange={(e) => handleInputChange("licenseNumber", e.target.value)}
                      placeholder="Enter your professional license number"
                      className="h-11 rounded-xl border-[#E6E9EF] focus:border-[#3A86FF] focus:ring-[#3A86FF]"
                      required
                    />
                    {errors.licenseNumber && <p className="text-xs text-[#EF4444]">{errors.licenseNumber}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-[#374151]">
                      Upload License Document *
                    </Label>
                    <div className="relative border-2 border-dashed border-[#E6E9EF] rounded-xl p-4 text-center">
                      {uploadedFile ? (
                        <div className="flex items-center justify-between p-2 bg-[#F9FAFB] rounded-lg">
                          <span className="text-sm text-[#374151]">{uploadedFile.name}</span>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => setUploadedFile(null)}
                            className="h-6 w-6 p-0 hover:bg-[#EF4444] hover:text-white rounded-full"
                          >
                            <X className="w-3 h-3" />
                          </Button>
                        </div>
                      ) : (
                        <div>
                          <Upload className="w-8 h-8 text-[#6B7280] mx-auto mb-2" />
                          <p className="text-sm text-[#6B7280] mb-1">Click to upload or drag and drop</p>
                          <p className="text-xs text-[#6B7280]">PDF, JPEG, PNG (max 5MB)</p>
                          <input
                            type="file"
                            accept=".pdf,.jpg,.jpeg,.png"
                            onChange={handleFileUpload}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                          />
                        </div>
                      )}
                    </div>
                    <p className="text-xs text-[#6B7280]">Documents are stored encrypted and used only for verification</p>
                    {errors.file && <p className="text-xs text-[#EF4444]">{errors.file}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-[#374151]">
                      Specializations * (Select all that apply)
                    </Label>
                    <div className="grid grid-cols-2 gap-2">
                      {specializations.map((spec) => (
                        <div key={spec} className="flex items-center space-x-2">
                          <Checkbox
                            id={spec}
                            checked={formData.selectedSpecializations.includes(spec)}
                            onCheckedChange={() => handleSpecializationToggle(spec)}
                            className="data-[state=checked]:bg-[#3A86FF] data-[state=checked]:border-[#3A86FF]"
                          />
                          <Label 
                            htmlFor={spec}
                            className="text-xs text-[#374151] cursor-pointer"
                          >
                            {spec}
                          </Label>
                        </div>
                      ))}
                    </div>
                    {errors.specializations && <p className="text-xs text-[#EF4444]">{errors.specializations}</p>}
                  </div>
                </div>
              )}

              {/* Volunteer Specific Fields */}
              {role === "volunteer" && (
                <div className="space-y-4 p-4 bg-[#F0FDF4] rounded-xl border border-[#BBF7D0]">
                  <h3 className="font-medium text-[#374151]">Student Information</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="studentId" className="text-sm font-medium text-[#374151]">
                        Student ID *
                      </Label>
                      <Input
                        id="studentId"
                        value={formData.studentId}
                        onChange={(e) => handleInputChange("studentId", e.target.value)}
                        placeholder="e.g., 2021CS001"
                        className="h-11 rounded-xl border-[#E6E9EF] focus:border-[#3A86FF] focus:ring-[#3A86FF]"
                        required
                      />
                      {errors.studentId && <p className="text-xs text-[#EF4444]">{errors.studentId}</p>}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="year" className="text-sm font-medium text-[#374151]">
                        Year *
                      </Label>
                      <Select value={formData.year} onValueChange={(value) => handleInputChange("year", value)}>
                        <SelectTrigger className="h-11 rounded-xl border-[#E6E9EF] focus:border-[#3A86FF] focus:ring-[#3A86FF]">
                          <SelectValue placeholder="Select year" />
                        </SelectTrigger>
                        <SelectContent>
                          {years.map((year) => (
                            <SelectItem key={year} value={year}>
                              {year}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors.year && <p className="text-xs text-[#EF4444]">{errors.year}</p>}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="department" className="text-sm font-medium text-[#374151]">
                        Department *
                      </Label>
                      <Select value={formData.department} onValueChange={(value) => handleInputChange("department", value)}>
                        <SelectTrigger className="h-11 rounded-xl border-[#E6E9EF] focus:border-[#3A86FF] focus:ring-[#3A86FF]">
                          <SelectValue placeholder="Select department" />
                        </SelectTrigger>
                        <SelectContent>
                          {departments.map((dept) => (
                            <SelectItem key={dept} value={dept}>
                              {dept}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors.department && <p className="text-xs text-[#EF4444]">{errors.department}</p>}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <Checkbox
                        id="training"
                        checked={formData.trainingCompleted}
                        onCheckedChange={(checked) => handleInputChange("trainingCompleted", !!checked)}
                        className="mt-1 data-[state=checked]:bg-[#3A86FF] data-[state=checked]:border-[#3A86FF]"
                      />
                      <div>
                        <Label 
                          htmlFor="training" 
                          className="text-sm text-[#374151] cursor-pointer"
                        >
                          I have completed the required volunteer training *
                        </Label>
                        <p className="text-xs text-[#6B7280]">Training completion will be verified during review</p>
                      </div>
                    </div>
                    {errors.training && <p className="text-xs text-[#EF4444]">{errors.training}</p>}

                    <div className="flex items-start space-x-3">
                      <Checkbox
                        id="consent"
                        checked={formData.supervisorConsent}
                        onCheckedChange={(checked) => handleInputChange("supervisorConsent", !!checked)}
                        className="mt-1 data-[state=checked]:bg-[#3A86FF] data-[state=checked]:border-[#3A86FF]"
                      />
                      <div>
                        <Label 
                          htmlFor="consent" 
                          className="text-sm text-[#374151] cursor-pointer"
                        >
                          I consent to supervision by licensed counsellors *
                        </Label>
                        <p className="text-xs text-[#6B7280]">Volunteers work under professional supervision</p>
                      </div>
                    </div>
                    {errors.consent && <p className="text-xs text-[#EF4444]">{errors.consent}</p>}
                  </div>
                </div>
              )}

              {/* Terms and Conditions */}
              <div className="flex items-start space-x-3">
                <Checkbox
                  id="terms"
                  checked={formData.termsAccepted}
                  onCheckedChange={(checked) => handleInputChange("termsAccepted", !!checked)}
                  className="mt-1 data-[state=checked]:bg-[#3A86FF] data-[state=checked]:border-[#3A86FF]"
                />
                <div>
                  <Label htmlFor="terms" className="text-sm text-[#374151] cursor-pointer">
                    I accept the Terms of Service and Privacy Policy *
                  </Label>
                  <p className="text-xs text-[#6B7280]">
                    We store documents securely and only use them to verify identity
                  </p>
                </div>
              </div>
              {errors.terms && <p className="text-xs text-[#EF4444]">{errors.terms}</p>}

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-12 bg-[#3A86FF] hover:bg-[#2563EB] text-white font-medium rounded-xl transition-all duration-200 disabled:opacity-50 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Submitting Application...
                  </>
                ) : (
                  "Submit Application"
                )}
              </Button>
            </form>
          </div>
        </Card>
      </div>
    </div>
  );
}