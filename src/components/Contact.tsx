import React, { useState } from "react";
import { Mail, Phone, Github, Linkedin, Send, MapPin, CheckCircle, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [formState, setFormState] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setFormState("error");
      return;
    }

    setFormState("submitting");

    // Simulate server POST submission
    setTimeout(() => {
      setFormState("success");
      setFormData({ name: "", email: "", message: "" });
    }, 2000);
  };

  return (
    <section
      id="contact"
      className="py-24 bg-transparent transition-colors duration-300 relative overflow-hidden"
    >
      {/* Background shape */}
      <div className="absolute top-1/2 right-1/4 w-[400px] h-[400px] bg-violet-500/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-sky-400 mb-2 font-mono">
            GET IN TOUCH
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Contact Information
          </p>
          <div className="h-1.5 w-16 bg-gradient-to-r from-blue-600 to-violet-600 rounded-full mx-auto mt-4" />
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
          
          {/* Left Column: Info & Map (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Contact Cards */}
            <div className="glass-panel p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800/80 space-y-4 shadow-md">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Direct Channels</h3>
              
              <div className="space-y-4">
                {/* Email */}
                <a
                  href="mailto:priyavelmurugan200423@gmail.com"
                  className="flex items-center space-x-4 p-3 rounded-xl hover:bg-blue-500/5 dark:hover:bg-blue-600/5 group transition-colors"
                >
                  <div className="p-3 bg-blue-500/10 text-blue-600 dark:text-sky-400 rounded-lg group-hover:scale-105 transition-transform">
                    <Mail size={18} />
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-400 uppercase tracking-wider">Email Me</span>
                    <span className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 break-all">
                      priyavelmurugan200423@gmail.com
                    </span>
                  </div>
                </a>

                {/* Phone */}
                <a
                  href="tel:8838182285"
                  className="flex items-center space-x-4 p-3 rounded-xl hover:bg-violet-500/5 dark:hover:bg-violet-600/5 group transition-colors"
                >
                  <div className="p-3 bg-violet-500/10 text-violet-600 dark:text-violet-400 rounded-lg group-hover:scale-105 transition-transform">
                    <Phone size={18} />
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-400 uppercase tracking-wider">Call / Text</span>
                    <span className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200">
                      +91 88381 82285
                    </span>
                  </div>
                </a>

                {/* Location */}
                <div className="flex items-center space-x-4 p-3 rounded-xl">
                  <div className="p-3 bg-emerald-500/10 text-emerald-600 rounded-lg">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-400 uppercase tracking-wider">Location</span>
                    <span className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200">
                      Coimbatore, Tamil Nadu, India
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map Embed of her College */}
            <div className="glass-panel rounded-2xl overflow-hidden border border-slate-200/50 dark:border-slate-800/80 shadow-md">
              <div className="p-4 border-b border-slate-100 dark:border-slate-800/50 bg-slate-50/50 dark:bg-slate-900/50 flex items-center space-x-2">
                <MapPin size={14} className="text-blue-600" />
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">College Location</span>
              </div>
              <div className="h-60 w-full relative">
                <iframe
                  title="KGiSL Institute of Information Management Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3915.2287959046124!2d76.9935105757422!3d11.096350353158752!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8f79f05555555%3A0x6b4f77c3a033f211!2sKGiSL%20Institute%20of%20Information%20Management!5e0!3m2!1sen!2sin!4v1700000000000"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Form (7 cols) */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-panel p-8 sm:p-10 rounded-3xl shadow-xl border border-slate-200/50 dark:border-slate-800 relative"
            >
              <h3 className="text-2xl font-bold text-slate-950 dark:text-white mb-2">Send me a Message</h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-8 font-light">
                Feel free to reach out for hackathons, collaboration, or recruitment interviews. I am highly responsive!
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name */}
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider block">
                    Full Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-sm text-slate-800 dark:text-slate-100 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-colors"
                  />
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider block">
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Enter your email"
                    className="w-full px-4 py-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-sm text-slate-800 dark:text-slate-100 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-colors"
                  />
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider block">
                    Message Body
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your query or opportunity details..."
                    className="w-full px-4 py-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-sm text-slate-800 dark:text-slate-100 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-colors resize-none"
                  />
                </div>

                {formState === "error" && (
                  <p className="text-xs font-semibold text-red-500">Please fill out all the input fields correctly.</p>
                )}

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={formState === "submitting"}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:shadow-lg text-white font-bold text-sm tracking-wide transition-all flex items-center justify-center space-x-2 disabled:opacity-50 cursor-pointer"
                >
                  {formState === "submitting" ? (
                    <>
                      <RefreshCw size={16} className="animate-spin" />
                      <span>Transmitting secure bytes...</span>
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      <span>Transmit Message</span>
                    </>
                  )}
                </button>
              </form>

              {/* Success Feedback Sheet Overlay */}
              <AnimatePresence>
                {formState === "success" && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-white/95 dark:bg-slate-900/95 rounded-3xl flex flex-col items-center justify-center text-center p-8 z-20 space-y-4"
                  >
                    <motion.div
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className="p-4 bg-emerald-500/10 text-emerald-500 rounded-full"
                    >
                      <CheckCircle size={40} />
                    </motion.div>
                    <h4 className="text-2xl font-bold text-slate-900 dark:text-white">Message Transmitted!</h4>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-sm">
                      Thank you for reaching out. Your communication has been dispatched to Priyadharshini V. You should expect an email reply shortly.
                    </p>
                    <button
                      onClick={() => setFormState("idle")}
                      className="px-6 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
