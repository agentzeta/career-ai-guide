
import React from 'react';
import { Card } from '@/components/ui/card';
import { Scale, Shield, AlertTriangle, FileText } from 'lucide-react';
import BreadcrumbNav from '@/components/common/BreadcrumbNav';

const TermsConditions = () => {
  const breadcrumbItems = [
    { label: 'Home', path: '/dashboard' },
    { label: 'Terms & Conditions', current: true }
  ];

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <BreadcrumbNav items={breadcrumbItems} showBackButton={false} />
      
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex justify-center">
          <div className="p-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl">
            <Scale className="w-8 h-8 text-white" />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-gray-900">Terms & Conditions</h1>
        <p className="text-gray-600 text-lg">Last updated: {new Date().toLocaleDateString()}</p>
      </div>

      <Card className="p-8 space-y-8">
        {/* Introduction */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
            <FileText className="w-6 h-6 mr-2 text-blue-600" />
            Introduction
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Welcome to YourTalent ("we," "our," or "us"). These Terms and Conditions ("Terms") govern your use of our AI-powered career development platform, including our website, mobile applications, and related services (collectively, the "Service"). By accessing or using our Service, you agree to be bound by these Terms.
          </p>
        </section>

        {/* Service Description */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Service Description</h2>
          <div className="space-y-4 text-gray-700">
            <p>YourTalent provides:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>AI-powered resume building and analysis tools</li>
              <li>Career coaching and interview practice</li>
              <li>Job matching and application services</li>
              <li>Learning resources and skill assessments</li>
              <li>Professional networking and portfolio showcase features</li>
            </ul>
          </div>
        </section>

        {/* User Accounts */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">User Accounts</h2>
          <div className="space-y-4 text-gray-700">
            <p>To access certain features, you must create an account. You agree to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Provide accurate, current, and complete information</li>
              <li>Maintain the security of your account credentials</li>
              <li>Accept responsibility for all activities under your account</li>
              <li>Notify us immediately of any unauthorized access</li>
            </ul>
          </div>
        </section>

        {/* AI Services Disclaimer */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
            <AlertTriangle className="w-6 h-6 mr-2 text-orange-600" />
            AI Services Disclaimer
          </h2>
          <div className="bg-orange-50 p-6 rounded-lg border border-orange-200">
            <div className="space-y-4 text-gray-700">
              <p className="font-semibold">Important Notice Regarding AI-Generated Content:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Our AI tools provide suggestions and assistance but do not guarantee job placement or career success</li>
                <li>AI-generated content should be reviewed and customized by users before use</li>
                <li>We are not responsible for decisions made based on AI recommendations</li>
                <li>Users should verify all AI-generated information independently</li>
                <li>AI outputs may occasionally contain errors or biases</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Subscription and Payments */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Subscription and Payments</h2>
          <div className="space-y-4 text-gray-700">
            <p>We offer various subscription tiers:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>YourTalent Free:</strong> Basic features with limited AI usage</li>
              <li><strong>YourTalent Pro:</strong> Advanced AI features and premium templates</li>
              <li><strong>YourTalent Max:</strong> Full access to all features and priority support</li>
            </ul>
            <p className="mt-4">Payment terms:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Subscriptions are billed monthly or annually</li>
              <li>All payments are processed securely through Stripe</li>
              <li>Refunds are available within 30 days of purchase</li>
              <li>Subscriptions auto-renew unless cancelled</li>
            </ul>
          </div>
        </section>

        {/* Data Privacy */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
            <Shield className="w-6 h-6 mr-2 text-green-600" />
            Data Privacy and Security
          </h2>
          <div className="space-y-4 text-gray-700">
            <p>We take your privacy seriously:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Personal data is collected only for service improvement</li>
              <li>Resume and portfolio data is encrypted and securely stored</li>
              <li>We do not sell personal information to third parties</li>
              <li>Users can request data deletion at any time</li>
              <li>GDPR and CCPA compliance maintained</li>
            </ul>
          </div>
        </section>

        {/* Prohibited Uses */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Prohibited Uses</h2>
          <div className="space-y-4 text-gray-700">
            <p>You may not use our Service to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Create false or misleading professional profiles</li>
              <li>Spam or harass other users or employers</li>
              <li>Violate any applicable laws or regulations</li>
              <li>Attempt to reverse engineer our AI algorithms</li>
              <li>Upload malicious content or viruses</li>
              <li>Impersonate others or create fake accounts</li>
            </ul>
          </div>
        </section>

        {/* Limitation of Liability */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Limitation of Liability</h2>
          <div className="bg-gray-50 p-6 rounded-lg border">
            <div className="space-y-4 text-gray-700">
              <p className="font-semibold">IMPORTANT LIABILITY LIMITATIONS:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>We provide the Service "as is" without warranties of any kind</li>
                <li>We are not liable for employment decisions made by third parties</li>
                <li>Our total liability is limited to the amount paid for the Service</li>
                <li>We are not responsible for third-party content or services</li>
                <li>Users assume responsibility for career and employment outcomes</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Intellectual Property */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Intellectual Property</h2>
          <div className="space-y-4 text-gray-700">
            <p>Content ownership:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Users retain ownership of their uploaded content</li>
              <li>YourTalent owns the platform and AI algorithms</li>
              <li>Users grant us license to process their content for service delivery</li>
              <li>AI-generated content is owned by the user upon creation</li>
            </ul>
          </div>
        </section>

        {/* Termination */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Termination</h2>
          <div className="space-y-4 text-gray-700">
            <p>Either party may terminate:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Users can cancel subscriptions anytime</li>
              <li>We may suspend accounts for Terms violations</li>
              <li>Data export available for 30 days post-termination</li>
              <li>Refunds processed according to our refund policy</li>
            </ul>
          </div>
        </section>

        {/* Governing Law */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Governing Law</h2>
          <p className="text-gray-700">
            These Terms are governed by the laws of [Jurisdiction]. Any disputes will be resolved through binding arbitration in [Location]. If any provision is deemed invalid, the remaining provisions remain in effect.
          </p>
        </section>

        {/* Contact Information */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Contact Us</h2>
          <div className="space-y-2 text-gray-700">
            <p>For questions about these Terms, contact us:</p>
            <p>Email: legal@yourtalent.com</p>
            <p>Address: [Company Address]</p>
            <p>Phone: +1 (555) 123-LEGAL</p>
          </div>
        </section>

        {/* Changes to Terms */}
        <section className="border-t pt-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Changes to Terms</h2>
          <p className="text-gray-700">
            We reserve the right to modify these Terms at any time. Users will be notified of significant changes via email or platform notifications. Continued use of the Service after changes constitutes acceptance of the updated Terms.
          </p>
        </section>
      </Card>
    </div>
  );
};

export default TermsConditions;
