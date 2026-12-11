import React from 'react';
import { FileText, ShieldCheck, Truck, RotateCcw, ArrowLeft } from 'lucide-react';
import { useNavigation } from '../../context/NavigationContext';

export const MindfreeTermsPage: React.FC = () => {
  const { navigateToHome, navigateToPrivacyPolicy, navigateToContact } = useNavigation();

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
            <FileText className="w-3.5 h-3.5 text-[#E3262E]" />
            <span>Terms of Service</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight">
            Terms &amp; Conditions
          </h1>
          <p className="text-sm text-white/80 max-w-2xl leading-relaxed">
            Please read these Terms &amp; Conditions carefully before using the Mindfree website or purchasing mattresses, pillows, and bedding accessories from Mindfree Sleep Systems Pvt. Ltd.
          </p>
          <p className="text-xs font-mono text-white/65">
            Last Updated: December 2026
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-6">
        <div className="bg-white rounded-3xl border border-[#E2E8F0] p-6 sm:p-8 shadow-xs space-y-3">
          <h2 className="font-serif text-xl font-bold text-[#0A2E73]">
            1. Orders, Pricing &amp; Specifications
          </h2>
          <p className="text-sm text-[#475569] leading-relaxed">
            All prices displayed on the website are in Indian Rupees (INR) and inclusive of applicable taxes unless stated otherwise. Product dimensions are measured in standard Indian mattress inches and feet; a manufacturing tolerance of ±0.5 inch in length/width and ±0.25 inch in thickness is standard across handcrafted sleep systems.
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-[#E2E8F0] p-6 sm:p-8 shadow-xs space-y-3">
          <div className="flex items-center gap-2.5 text-[#0A2E73]">
            <Truck className="w-5 h-5 text-[#E3262E]" />
            <h2 className="font-serif text-xl font-bold">2. Shipping &amp; Delivery</h2>
          </div>
          <p className="text-sm text-[#475569] leading-relaxed">
            We offer free doorstep delivery across serviceable Indian pin codes. Dispatch timelines vary by model and custom dimension. You can track real-time manufacturing and white-glove dispatch updates from your Account &amp; Order Tracking portal.
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-[#E2E8F0] p-6 sm:p-8 shadow-xs space-y-3">
          <div className="flex items-center gap-2.5 text-[#0A2E73]">
            <RotateCcw className="w-5 h-5 text-[#E3262E]" />
            <h2 className="font-serif text-xl font-bold">3. 100-Night Trial &amp; Returns</h2>
          </div>
          <p className="text-sm text-[#475569] leading-relaxed">
            Eligible standard-size mattresses include a 100-Night Home Sleep Trial from the date of delivery. Returned products must be clean, undamaged, free of stains or liquid damage, and accompanied by original order proof. Custom-cut non-standard sizes may be eligible for size/comfort exchange under our concierge policy.
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-[#E2E8F0] p-6 sm:p-8 shadow-xs space-y-3">
          <div className="flex items-center gap-2.5 text-[#0A2E73]">
            <ShieldCheck className="w-5 h-5 text-[#E3262E]" />
            <h2 className="font-serif text-xl font-bold">4. Manufacturer Warranty</h2>
          </div>
          <p className="text-sm text-[#475569] leading-relaxed">
            Every Mindfree mattress carries a model-specific manufacturer warranty (24 to 120 months as specified on the product card) covering manufacturing defects and abnormal core sagging beyond 1.5 inches when used on a flat, supportive bed base. Normal fabric wear, stains, burns, or improper support frames are excluded.
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-[#E2E8F0] p-6 sm:p-8 shadow-xs space-y-3">
          <h2 className="font-serif text-xl font-bold text-[#0A2E73]">
            5. Governing Law &amp; Support
          </h2>
          <p className="text-sm text-[#475569] leading-relaxed">
            These terms are governed by the laws of India, with jurisdiction in Bengaluru, Karnataka. For any warranty, trial, or order assistance, please reach out to our Sleep Concierge desk.
          </p>
          <div className="pt-3 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={navigateToPrivacyPolicy}
              className="px-4 py-2.5 rounded-xl bg-[#0A2E73] text-white text-xs font-semibold hover:bg-[#071F52] cursor-pointer transition-colors"
            >
              Read Privacy Policy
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
