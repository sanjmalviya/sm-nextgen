"use client";

import React, { useState } from "react";
import {
  Building,
  MapPin,
  Globe,
  Phone,
  Clock,
  ArrowRight,
  ArrowLeft,
  Check,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";

const BUSINESS_CATEGORIES = [
  "Digital Marketing & Tech Agency",
  "Retail Store & Boutique",
  "Restaurant, Cafe & Dining",
  "Healthcare Clinic & Diagnostic",
  "Salon, Spa & Wellness",
  "Real Estate & Property Consultant",
  "Chartered Accountant & Legal Advisory",
  "Education & Coaching Institute",
  "Hotel, Resort & Hospitality",
  "Automobile Dealership & Service",
  "Manufacturing & Industrial Exporter",
  "Home Services (Plumbing, Electrical, Interior)",
  "Other Local Service Business",
];

const GROWTH_GOALS = [
  "Get more inbound customer calls",
  "Dominate Google Maps 3-Pack in local city",
  "Increase website visits and quote requests",
  "Automate 5-star review collection and responses",
  "Drive more physical storefront foot traffic",
];

export default function OnboardingFlow({ onComplete, onCancel }) {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const [name, setName] = useState("");
  const [category, setCategory] = useState(BUSINESS_CATEGORIES[0]);
  const [customCategory, setCustomCategory] = useState("");
  const [country, setCountry] = useState("India");
  const [city, setCity] = useState("Udaipur, Rajasthan");
  const [address, setAddress] = useState("");
  const [website, setWebsite] = useState("");
  const [phone, setPhone] = useState("+91 70735 38077");
  const [description, setDescription] = useState("");
  const [servicesInput, setServicesInput] = useState("");
  const [openingHours, setOpeningHours] = useState("Mon-Sat: 09:00 AM - 07:00 PM | Sun: Closed");
  const [primaryGoal, setPrimaryGoal] = useState(GROWTH_GOALS[0]);

  const validateStep1 = () => {
    if (!name.trim() || name.trim().length < 2) {
      setErrorMsg("Please enter your official business name (minimum 2 characters).");
      return false;
    }
    const finalCat = category === "Other Local Service Business" ? customCategory : category;
    if (!finalCat.trim()) {
      setErrorMsg("Please select or specify your business category.");
      return false;
    }
    if (!country.trim() || !city.trim() || !address.trim()) {
      setErrorMsg("Please fill Country, City, and Primary Address.");
      return false;
    }
    setErrorMsg("");
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep1()) {
      setStep(1);
      return;
    }
    setIsSubmitting(true);
    setErrorMsg("");
    try {
      const finalCat = category === "Other Local Service Business" && customCategory.trim() ? customCategory.trim() : category;
      const servicesArray = servicesInput.split(",").map((s) => s.trim()).filter(Boolean);
      const res = await fetch("/api/growth-os/business", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          category: finalCat,
          country: country.trim(),
          city: city.trim(),
          address: address.trim(),
          website: website.trim(),
          phone: phone.trim(),
          description: description.trim(),
          services: servicesArray,
          openingHours: openingHours.trim(),
          primaryGoal,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success && data.business) {
        onComplete(data.business);
      } else {
        setErrorMsg(data.error || "Failed to save business profile.");
      }
    } catch (err) {
      setErrorMsg("Network error: Could not save business profile.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="gos-shell min-h-screen bg-[#F5F9FB] text-[#172B3A] flex flex-col justify-center py-12 px-4 sm:px-6">
      <div className="max-w-2xl w-full mx-auto space-y-6">
        <div className="text-center space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E6F6F9] text-[#0097B2] text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Business Onboarding Wizard</span>
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0B2545]">
            Set Up Your Growth OS™ Workspace
          </h1>
          <p className="text-xs sm:text-sm text-[#718096] max-w-lg mx-auto">
            Complete your business identity to ground audits, CRM workflows, and AI growth insights.
          </p>
        </div>

        {/* Stepper */}
        <div className="flex items-center justify-between max-w-md mx-auto px-4">
          {[
            { num: 1, label: "Core Identity" },
            { num: 2, label: "Channels" },
            { num: 3, label: "Goals" },
          ].map((s, idx) => (
            <React.Fragment key={s.num}>
              <div className="flex flex-col items-center gap-1.5">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition ${
                    step > s.num
                      ? "bg-[#16A36A] text-white"
                      : step === s.num
                      ? "bg-[#0097B2] text-white ring-4 ring-[#0097B2]/20"
                      : "bg-white border border-[#E5EDF1] text-[#718096]"
                  }`}
                >
                  {step > s.num ? <Check className="w-4 h-4" /> : s.num}
                </div>
                <span className={`text-[11px] font-semibold ${step === s.num ? "text-[#0097B2]" : "text-[#718096]"}`}>
                  {s.label}
                </span>
              </div>
              {idx < 2 && <div className={`flex-1 h-0.5 mx-2 -mt-5 ${step > s.num ? "bg-[#16A36A]" : "bg-[#E5EDF1]"}`} />}
            </React.Fragment>
          ))}
        </div>

        <div className="gos-card p-6 sm:p-8 space-y-5 text-xs">
          {errorMsg && (
            <div className="p-3 rounded-xl bg-[#FCEEEE] border border-[#DC5656]/30 text-[#DC5656] flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label className="block font-semibold text-[#0B2545] mb-1">Business Name *</label>
                <div className="relative">
                  <Building className="w-4 h-4 text-[#718096] absolute left-3 top-2.5" />
                  <input value={name} onChange={(e) => setName(e.target.value)} required placeholder="e.g. Saffron Cloud Kitchen" className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#E5EDF1]" />
                </div>
              </div>
              <div>
                <label className="block font-semibold text-[#0B2545] mb-1">Primary Industry *</label>
                <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-[#E5EDF1] bg-white">
                  {BUSINESS_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              {category === "Other Local Service Business" && (
                <div>
                  <label className="block font-semibold text-[#0B2545] mb-1">Specify Custom Category *</label>
                  <input value={customCategory} onChange={(e) => setCustomCategory(e.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-[#E5EDF1]" />
                </div>
              )}
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#0B2545] mb-1">Country *</label>
                  <input value={country} onChange={(e) => setCountry(e.target.value)} required className="w-full px-3 py-2.5 rounded-xl border border-[#E5EDF1]" />
                </div>
                <div>
                  <label className="block font-semibold text-[#0B2545] mb-1">City *</label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-[#718096] absolute left-3 top-2.5" />
                    <input value={city} onChange={(e) => setCity(e.target.value)} required className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#E5EDF1]" />
                  </div>
                </div>
              </div>
              <div>
                <label className="block font-semibold text-[#0B2545] mb-1">Street Address or Service Area *</label>
                <input value={address} onChange={(e) => setAddress(e.target.value)} required className="w-full px-3 py-2.5 rounded-xl border border-[#E5EDF1]" />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div>
                <label className="block font-semibold text-[#0B2545] mb-1">Website URL</label>
                <div className="relative">
                  <Globe className="w-4 h-4 text-[#718096] absolute left-3 top-2.5" />
                  <input type="url" value={website} onChange={(e) => setWebsite(e.target.value)} placeholder="https://example.com" className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#E5EDF1]" />
                </div>
              </div>
              <div>
                <label className="block font-semibold text-[#0B2545] mb-1">Phone / WhatsApp Line</label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-[#718096] absolute left-3 top-2.5" />
                  <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#E5EDF1]" />
                </div>
              </div>
              <div>
                <label className="block font-semibold text-[#0B2545] mb-1">Operating Hours</label>
                <div className="relative">
                  <Clock className="w-4 h-4 text-[#718096] absolute left-3 top-2.5" />
                  <input value={openingHours} onChange={(e) => setOpeningHours(e.target.value)} className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#E5EDF1]" />
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-[#E6F6F9] text-[#0B2545] flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-[#0097B2] shrink-0 mt-0.5" />
                <span className="text-[11px]">You can connect Google Business Profile OAuth immediately once setup completes.</span>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div>
                <label className="block font-semibold text-[#0B2545] mb-1">Core Services (Comma-separated)</label>
                <input value={servicesInput} onChange={(e) => setServicesInput(e.target.value)} placeholder="SEO, Website Development, Meta Ads" className="w-full px-3 py-2.5 rounded-xl border border-[#E5EDF1]" />
              </div>
              <div>
                <label className="block font-semibold text-[#0B2545] mb-1">Brief Business Description</label>
                <textarea rows={3} value={description} onChange={(e) => setDescription(e.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-[#E5EDF1]" />
              </div>
              <div>
                <label className="block font-semibold text-[#0B2545] mb-1">Primary Growth Goal *</label>
                <select value={primaryGoal} onChange={(e) => setPrimaryGoal(e.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-[#E5EDF1] bg-white">
                  {GROWTH_GOALS.map((g) => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>
              <div className="p-3.5 rounded-xl bg-[#E9F8F1] text-[#16A36A] flex items-center gap-2 font-semibold">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Ready to launch your Growth OS™ workspace and run your initial Growth Score audit.</span>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between pt-4 border-t border-[#E5EDF1]">
            <div className="flex gap-2">
              {step > 1 && (
                <button type="button" onClick={() => setStep((s) => Math.max(1, s - 1))} className="px-4 py-2 rounded-xl border border-[#E5EDF1] font-semibold text-[#0B2545] flex items-center gap-1 cursor-pointer">
                  <ArrowLeft className="w-3.5 h-3.5" /> Back
                </button>
              )}
              {onCancel && (
                <button type="button" onClick={onCancel} className="px-4 py-2 rounded-xl text-[#718096] font-semibold cursor-pointer">
                  Cancel
                </button>
              )}
            </div>

            {step < 3 ? (
              <button
                type="button"
                onClick={() => {
                  if (step === 1 && !validateStep1()) return;
                  setStep((s) => s + 1);
                }}
                className="px-5 py-2.5 rounded-xl bg-[#0097B2] hover:bg-[#007E96] text-white font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <span>Continue</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="px-6 py-2.5 rounded-xl bg-[#0097B2] hover:bg-[#007E96] text-white font-semibold flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                <span>{isSubmitting ? "Creating Workspace..." : "Launch Growth OS™"}</span>
                <Sparkles className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
