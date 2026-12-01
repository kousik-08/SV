import * as React from "react";
import { motion } from "framer-motion";
import {
  CONTACT_DATA,
  INQUIRY_TYPES,
  COLORS,
} from "../data/mockData";
import ScrollReveal from "./ScrollReveal";

export default function ContactSection() {
  const [formData, setFormData] = React.useState({
    fullName: "",
    email: "",
    phone: "",
    inquiryType: "45-Building House Project",
    preferredUnitSize: "",
    message: "",
  });

  const [submitted, setSubmitted] = React.useState(false);
  const [errors, setErrors] = React.useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrors({});

    // Validate
    let hasError = false;

    if (!formData.fullName.trim()) {
      setErrors((prev) => ({ ...prev, fullName: "Required" }));
      hasError = true;
    }

    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setErrors((prev) => ({ ...prev, email: "Valid email required" }));
      hasError = true;
    }

    if (!formData.phone.trim()) {
      setErrors((prev) => ({ ...prev, phone: "Required" }));
      hasError = true;
    }

    if (hasError) return;

    // Show success toast
    setSubmitted(true);

    // Reset form after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        inquiryType: "45-Building House Project",
        preferredUnitSize: "",
        message: "",
      });
    }, 3000);
  };

  // Hide toast auto
  React.useEffect(() => {
    if (submitted) {
      const timeout = setTimeout(() => setSubmitted(false), 3000);
      return () => clearTimeout(timeout);
    }
  }, [submitted]);

  return (
    <section id="contact" className="relative bg-gradient-to-br from-offwhite via-white to-[#eee9df] py-24 text-charcoal">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Contact Details */}
          <ScrollReveal direction="left">
            <h2 className="text-4xl md:text-5xl font-bold text-charcoal mb-8">
              Contact Us
            </h2>
            <div className="gold-rule mb-8" />

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-gold flex items-center justify-center flex-shrink-0" style={{ color: COLORS.charcoal }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.12 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .66 2.82 2 2 0 0 1-.44 2.31 19.79 19.79 0 0 1-2.86 1.02 7.08 7.08 0 0 0-1.18.47 4.96 4.96 0 0 0-1.51 1.01 2 2 0 0 1-1.96 -.16L2 21.2V16a2 2 0 0 1 2-2h3.31l.38 1.2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-charcoal">Phone</p>
                  <p className="mt-1 text-slate-600">{CONTACT_DATA.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-gold flex items-center justify-center flex-shrink-0" style={{ color: COLORS.charcoal }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M4 4c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H2c-1.1 0-2-.9-2-2V4zM2 6v12l8-4h2L10 6H2zm9.54 5.06l-1.41 1.41h1.17l1.41-1.41h-1.17zm-5.66 0l-1.41 1.41h1.88l1.41-1.41h-1.88zm7.12 0l-1.41 1.41h2.75l1.41-1.41h-2.75z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-charcoal">Email</p>
                  <p className="mt-1 text-slate-600">{CONTACT_DATA.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-gold flex items-center justify-center flex-shrink-0" style={{ color: COLORS.charcoal }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <path d="M2 4h16v2l4.39 4.39-1.42 1.42-4.95-4.95L2 4z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-charcoal">Address</p>
                  <p className="mt-1 text-slate-600">{CONTACT_DATA.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-gold flex items-center justify-center flex-shrink-0" style={{ color: COLORS.charcoal }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 12h.82L5.3 3.06a.5.5 0 0 1 .79-.68h.91a.5.5 0 0 1 .69.78l4.59 8.09L14.3 22h-.92a5.5 5.5 0 0 1-1.08-3.07 2.12 2.12 0 0 0-.54-.12l-.39-.97zm.64 6.06h2.15a1 1 0 0 1 .95.66l.26 1.25a1 1 0 0 1-.3 1.32l-.25.26a1 1 0 0 1-1.23-.3 1 1 0 0 1-.76-.57l.21-.31a1 1 0 0 1 1.25-.3h2.16a1 1 0 0 1 .64.89l.09.22zm-5.16 5.45a1 1 0 1 1-2 0 1 1 0 0 1 2 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-charcoal">Business Hours</p>
                  <p className="mt-1 text-slate-600">{CONTACT_DATA.businessHours}</p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right: Inquiry Form */}
          <ScrollReveal direction="right" delay={0.12}>
            <div className="rounded-3xl border border-charcoal/10 bg-white/75 p-6 shadow-2xl shadow-charcoal/10 backdrop-blur-xl md:p-9">
              <h2 className="text-3xl font-bold text-charcoal mb-6 md:text-4xl">
                Site Visit Inquiry
              </h2>

            {submitted ? (
              <div className="bg-gold/10 text-charcoal p-6 rounded-xl mb-6">
                <p className="text-sm font-medium">Thank you for your inquiry!</p>
                <p className="mt-2 text-slate-600">We'll get back to you shortly to confirm your site visit.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-charcoal/10 bg-white px-4 py-3 text-charcoal placeholder-gray-400 transition-colors focus:outline-none focus:ring-2 focus:ring-gold"
                  />
                  {errors.fullName && (
                    <p className="text-sm text-red-500 mt-1">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-charcoal/10 bg-white px-4 py-3 text-charcoal placeholder-gray-400 transition-colors focus:outline-none focus:ring-2 focus:ring-gold"
                  />
                  {errors.email && (
                    <p className="text-sm text-red-500 mt-1">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-charcoal/10 bg-white px-4 py-3 text-charcoal placeholder-gray-400 transition-colors focus:outline-none focus:ring-2 focus:ring-gold"
                  />
                  {errors.phone && (
                    <p className="text-sm text-red-500 mt-1">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">
                    Inquiry Type
                  </label>
                  <select
                    name="inquiryType"
                    value={formData.inquiryType}
                    onChange={handleChange}
                    className="w-full appearance-none rounded-xl border border-charcoal/10 bg-white px-4 py-3 text-charcoal placeholder-gray-400 transition-colors focus:outline-none focus:ring-2 focus:ring-gold"
                  >
                    {INQUIRY_TYPES.map((type) => (
                      <option
                        key={type.id}
                        value={type.label}
                      >
                        {type.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">
                    Preferred Unit/Plot Size (Optional)
                  </label>
                  <input
                    type="text"
                    name="preferredUnitSize"
                    value={formData.preferredUnitSize}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-charcoal/10 bg-white px-4 py-3 text-charcoal placeholder-gray-400 transition-colors focus:outline-none focus:ring-2 focus:ring-gold"
                    placeholder="e.g., 3BHK 2000 sq.ft."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-charcoal text-offwhite placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gold transition-colonres"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="motion-link w-full rounded-full bg-gold px-6 py-3 font-semibold text-charcoal"
                  style={{ backgroundColor: COLORS.gold, color: COLORS.charcoal }}
                >
                  Submit Inquiry
                </button>
              </form>
            )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}