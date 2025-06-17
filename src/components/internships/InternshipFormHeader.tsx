
import React from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

interface InternshipFormHeaderProps {
  termsAccepted: boolean;
  onTermsChange: (checked: boolean) => void;
  applicationTermsAccepted: boolean;
  onApplicationTermsChange: (checked: boolean) => void;
}

const InternshipFormHeader: React.FC<InternshipFormHeaderProps> = ({
  termsAccepted,
  onTermsChange,
  applicationTermsAccepted,
  onApplicationTermsChange
}) => {
  return (
    <>
      <div className="text-center space-y-4">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl shadow-lg mb-4">
          <span className="text-2xl">🚀</span>
        </div>
        <h2 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent mb-3">
          Internship Application
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Tell us about yourself and your aspirations. We'll help you find the perfect internship opportunity.
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mx-auto"></div>
      </div>

      {/* Terms and Conditions */}
      <div className="space-y-6 p-6 bg-white/70 rounded-2xl border border-gray-200">
        <div className="flex items-start space-x-3">
          <Checkbox
            id="termsAccepted"
            checked={termsAccepted}
            onCheckedChange={(checked) => onTermsChange(!!checked)}
            required
            className="mt-1"
          />
          <Label htmlFor="termsAccepted" className="text-sm leading-relaxed text-gray-700">
            I agree to the Terms and Conditions and Privacy Policy. I consent to sharing my information 
            with Your Talent and partner companies for internship matching purposes. *
          </Label>
        </div>

        <div className="flex items-start space-x-3">
          <Checkbox
            id="applicationTermsAccepted"
            checked={applicationTermsAccepted}
            onCheckedChange={(checked) => onApplicationTermsChange(!!checked)}
            required
            className="mt-1"
          />
          <Label htmlFor="applicationTermsAccepted" className="text-sm leading-relaxed text-gray-700">
            I agree that the facts I have stated here on this page are true to the best of my knowledge. 
            Your Talent are not responsible for statements made in my application. Falsification and 
            misrepresentation may invite unpleasant consequences and I take responsibility for the same. *
          </Label>
        </div>
      </div>
    </>
  );
};

export default InternshipFormHeader;
