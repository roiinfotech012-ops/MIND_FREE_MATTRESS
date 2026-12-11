import React from 'react';
import { ShieldCheck, Lock, Eye, Database, Mail, Phone, ArrowLeft } from 'lucide-react';
import { useNavigation } from '../../context/NavigationContext';

export const MindfreePrivacyPolicyPage: React.FC = () => {
  const { navigateToHome, navigateToContact, navigateToTerms } = useNavigation();

  return (
    <div className="bg-[#F8FAFC] min-h-screen text-[#0A2540]">
      {/* Hero Header */}
      <section className="bg-[#0A2E73] text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-4xl mx-auto space-y-4">
          <button
            type="button"
            onClick={navigateToHome}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/80 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </button>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[11px] font-semibold uppercase tracking-widest text-white">
            <ShieldCheck className="w-3.5 h-3.5 text-[#E3262E]" />
            <span>Legal &amp; Data Protection</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-sm text-white/80 max-w-2xl leading-relaxed">
            Mindfree Sleep Systems Pvt. Ltd. respects your privacy and is committed to protecting the personal information you share with us when browsing, ordering, or contacting our Sleep Concierge.
          </p>
          <p className="text-xs font-mono text-white/65">
            Last Updated: December 2026
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-6">
        <div className="bg-white rounded-3xl border border-[#E2E8F0] p-6 sm:p-8 shadow-xs space-y-3">
          <div className="flex items-center gap-2.5 text-[#0A2E73]">
            <Database className="w-5 h-5 text-[#E3262E]" />
            <h2 className="font-serif text-xl font-bold">1. Information We Collect</h2>
          </div>
          <p className="text-sm text-[#475569] leading-relaxed">
            When you place an order, subscribe to our Sleep Club newsletter, or submit a Sleep Concierge inquiry, we may collect your full name, email address, phone number, delivery address, pincode, and order configuration details (mattress model, dimensions, thickness, and accessories).
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-[#E2E8F0] p-6 sm:p-8 shadow-xs space-y-3">
          <div className="flex items-center gap-2.5 text-[#0A2E73]">
            <Eye className="w-5 h-5 text-[#E3262E]" />
            <h2 className="font-serif text-xl font-bold">2. How We Use Your Information</h2>
          </div>
          <ul className="list-disc pl-5 space-y-2 text-sm text-[#475569] leading-relaxed">
            <li>To manufacture, dispatch, and deliver your custom mattress or pillow order to your doorstep.</li>
            <li>To provide live order status updates, tracking waybills, and white-glove installation coordination.</li>
            <li>To process 100-Night Trial requests, warranty claims, and customer support inquiries.</li>
            <li>To send sleep care tips and member updates if you opt in to our newsletter.</li>
          </ul>
        </div>

        <div className="bg-white rounded-3xl border border-[#E2E8F0] p-6 sm:p-8 shadow-xs space-y-3">
          <div className="flex items-center gap-2.5 text-[#0A2E73]">
            <Lock className="w-5 h-5 text-[#E3262E]" />
            <h2 className="font-serif text-xl font-bold">3. Data Security &amp; Third-Party Sharing</h2>
          </div>
          <p className="text-sm text-[#475569] leading-relaxed">
            We do not sell, rent, or trade your personal data. Information is shared strictly with verified logistics and payment partners solely to fulfill your delivery and payment securely. Local browser storage is used only to preserve your cart, wishlist, and session preferences.
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-[#E2E8F0] p-6 sm:p-8 shadow-xs space-y-3">
          <h2 className="font-serif text-xl font-bold text-[#0A2E73]">
            4. Your Rights &amp; Contact
          </h2>
          <p className="text-sm text-[#475569] leading-relaxed">
            You may request access to, correction of, or deletion of your personal information at any time by contacting our Sleep Concierge team:
          </p>
          <div className="flex flex-wrap gap-4 pt-2 text-xs font-semibold text-[#0A2E73]">
            <a href="mailto:concierge@mindfree.com" className="inline-flex items-center gap-1.5 hover:text-[#E3262E]">
              <Mail className="w-4 h-4 text-[#E3262E]" />
              <span>concierge@mindfree.com</span>
            </a>
            <a href="tel:+918005557533" className="inline-flex items-center gap-1.5 hover:text-[#E3262E]">
              <Phone className="w-4 h-4 text-[#E3262E]" />
              <span>+91 (0) 800 555 7533</span>
            </a>
          </div>
          <div className="pt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={navigateToTerms}
              className="px-4 py-2.5 rounded-xl bg-[#0A2E73] text-white text-xs font-semibold hover:bg-[#071F52] cursor-pointer transition-colors"
            >
              Read Terms &amp; Conditions
            </button>
            <button
              type="button"
              onClick={navigateToContact}
              className="px-4 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-[#0A2E73] text-xs font-semibold hover:border-[#0A2E73] cursor-pointer transition-colors"
            >
              Contact Sleep Concierge
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
