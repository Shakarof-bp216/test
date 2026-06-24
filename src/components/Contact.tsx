import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Github, Linkedin, Twitter, Send, CheckCircle, MessageSquareCode, Trash2, X } from 'lucide-react';
import { PERSONAL_INFO } from '../data';
import { ContactSubmission } from '../types';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [receivedMessages, setReceivedMessages] = useState<ContactSubmission[]>([]);
  const [showLogs, setShowLogs] = useState(false);

  // Sync with localStorage on load
  useEffect(() => {
    const saved = localStorage.getItem('portfolio_contacts');
    if (saved) {
      try {
        setReceivedMessages(JSON.parse(saved));
      } catch (err) {
        console.error("Failed to parse submissions library", err);
      }
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) return;

    setSubmitting(true);

    setTimeout(() => {
      const newSubmission: ContactSubmission = {
        id: Math.random().toString(36).substring(2, 9),
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
        createdAt: new Date().toLocaleString()
      };

      const updatedSubmissions = [newSubmission, ...receivedMessages];
      setReceivedMessages(updatedSubmissions);
      localStorage.setItem('portfolio_contacts', JSON.stringify(updatedSubmissions));

      setSubmitting(false);
      setSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });

      // Automatically hide success toast after 5s
      setTimeout(() => {
        setSuccess(false);
      }, 5000);
    }, 1000);
  };

  const handleDeleteMessage = (id: string) => {
    const updated = receivedMessages.filter(m => m.id !== id);
    setReceivedMessages(updated);
    localStorage.setItem('portfolio_contacts', JSON.stringify(updated));
  };

  return (
    <section id="contact" className="py-20 bg-white dark:bg-[#050505] transition-colors border-t border-neutral-200 dark:border-white/5 relative">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        
        {/* Title Content */}
        <div className="flex flex-col items-start text-left mb-16">
          <span className="font-mono text-xs font-semibold text-blue-500 tracking-widest uppercase mb-2">CONTACT ME</span>
          <h2 className="text-3xl md:text-4xl font-display font-extrabold tracking-tight text-neutral-900 dark:text-white">
            Let's build something exceptional together
          </h2>
          <div className="w-12 h-1 bg-blue-500 rounded-full mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Coordinates details & Google Maps embed */}
          <div className="lg:col-span-5 flex flex-col gap-8 text-left">
            <div>
              <h3 className="text-xl font-display font-bold text-neutral-900 dark:text-white mb-2">Contact Details</h3>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-normal">
                Have an interesting project or a position you'd like to collaborate on? Drop me a line or send an email directly.
              </p>
            </div>

            {/* Coordinates list */}
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl border border-neutral-200 dark:border-white/10 bg-neutral-50 dark:bg-neutral-950/40 text-blue-500 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="font-mono text-[9px] text-neutral-400 tracking-wider">EMAIL ME</span>
                  <a 
                    id="contact-detail-email" 
                    href={`mailto:${PERSONAL_INFO.email}`} 
                    className="font-sans text-sm font-bold text-neutral-800 dark:text-neutral-200 hover:text-blue-500 transition-colors"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl border border-neutral-200 dark:border-white/10 bg-neutral-50 dark:bg-neutral-950/40 text-blue-500 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="font-mono text-[9px] text-neutral-400 tracking-wider">CALL ME</span>
                  <a 
                    id="contact-detail-phone" 
                    href={`tel:${PERSONAL_INFO.phone}`} 
                    className="font-sans text-sm font-bold text-neutral-800 dark:text-neutral-200 hover:text-blue-500 transition-colors"
                  >
                    {PERSONAL_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl border border-neutral-200 dark:border-white/10 bg-neutral-50 dark:bg-neutral-950/40 text-blue-500 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="font-mono text-[9px] text-neutral-400 tracking-wider">HQ LOCATION</span>
                  <span className="font-sans text-sm font-semibold text-neutral-800 dark:text-neutral-200">
                    {PERSONAL_INFO.location}
                  </span>
                </div>
              </div>
            </div>

            {/* Custom Google Maps Embed Frame */}
            <div className="w-full h-56 rounded-3xl overflow-hidden border border-neutral-200 dark:border-white/10 shadow-sm relative grayscale-[60%] invert-0 dark:invert-[90%] dark:hue-rotate-180 transition-all duration-300">
              <iframe
                id="contact-google-map"
                title="Office Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d100939.98555029342!2d-122.5076401659223!3d37.757815003399!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1m3!1s0x80859a6d00690021%3A0x4a501367f076adff!2sSan%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right Column: Interaction Form */}
          <div className="lg:col-span-7 p-6 md:p-8 rounded-3xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0A0A0A] flex flex-col gap-6 relative">
            <span className="font-mono text-[10px] text-blue-550 dark:text-blue-500 font-bold block uppercase tracking-wider text-left border-b border-neutral-100 dark:border-white/5 pb-2.5">
              Secure Message portal
            </span>

            <form id="contact-form" onSubmit={handleSubmit} className="flex flex-col gap-5 text-left">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="text-xs font-semibold text-neutral-700 dark:text-neutral-350">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="px-4 py-3 bg-neutral-50 dark:bg-neutral-950 text-sm rounded-2xl border border-neutral-200 dark:border-white/5 focus:ring-1 focus:ring-blue-500 focus:outline-hidden text-neutral-900 dark:text-white"
                    placeholder="Enter your name"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-xs font-semibold text-neutral-700 dark:text-neutral-350">Your Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="px-4 py-3 bg-neutral-50 dark:bg-neutral-950 text-sm rounded-2xl border border-neutral-200 dark:border-white/5 focus:ring-1 focus:ring-blue-500 focus:outline-hidden text-neutral-900 dark:text-white"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="subject" className="text-xs font-semibold text-neutral-700 dark:text-neutral-350">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  className="px-4 py-3 bg-neutral-50 dark:bg-neutral-950 text-sm rounded-2xl border border-neutral-200 dark:border-white/5 focus:ring-1 focus:ring-blue-500 focus:outline-hidden text-neutral-900 dark:text-white"
                  placeholder="How can I help you?"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-xs font-semibold text-neutral-700 dark:text-neutral-350">Project Description</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="px-4 py-3 bg-neutral-50 dark:bg-neutral-950 text-sm rounded-2xl border border-neutral-200 dark:border-white/5 focus:ring-1 focus:ring-blue-500 focus:outline-hidden text-neutral-900 dark:text-white min-h-[100px]"
                  placeholder="Tell me more about your requirements..."
                />
              </div>

              {/* Success Notification Alert */}
              <AnimatePresence>
                {success && (
                  <motion.div
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-xs font-sans font-medium flex items-center gap-2"
                  >
                    <CheckCircle className="w-4 h-4 shrink-0" />
                    <span>Inbound pipeline active! Your message has been saved in local databases.</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Submit triggers */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-2">
                
                {/* Local storage reviewer panel hook link */}
                {receivedMessages.length > 0 ? (
                  <button
                    type="button"
                    onClick={() => setShowLogs(true)}
                    className="text-xs text-blue-500 font-bold hover:underline flex items-center gap-1 cursor-pointer self-start sm:self-center"
                  >
                    <MessageSquareCode className="w-3.5 h-3.5" /> View Submitted Leads ({receivedMessages.length})
                  </button>
                ) : (
                  <div className="text-[10px] text-neutral-400 font-mono">* Submissions are stored dynamically inside local queues.</div>
                )}

                <button
                  id="contact-submit"
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-3.5 bg-blue-600 hover:bg-blue-700 disabled:bg-neutral-200 text-white rounded-2xl font-sans text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-lg shadow-blue-600/10 text-center"
                >
                  <Send className="w-3.5 h-3.5" />
                  {submitting ? 'Sending Transmission...' : 'Transmit Socket message'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Local Storage database submissions log panel */}
      <AnimatePresence>
        {showLogs && (
          <motion.div
            id="logs-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-neutral-950/60 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-white dark:bg-[#0A0A0A] border border-neutral-200 dark:border-white/10 w-full max-w-2xl rounded-3xl shadow-2xl relative flex flex-col max-h-[85vh]"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200 dark:border-white/10 bg-neutral-50 dark:bg-neutral-950 rounded-t-3xl">
                <div className="flex items-center gap-2">
                  <MessageSquareCode className="w-5 h-5 text-blue-500" />
                  <span className="font-display font-semibold text-neutral-900 dark:text-white">Active Contact Database Submissions</span>
                </div>
                <button
                  onClick={() => setShowLogs(false)}
                  className="p-2 rounded-xl text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto flex-1 flex flex-col gap-4 text-left">
                {receivedMessages.length === 0 ? (
                  <div className="text-center py-10 text-neutral-500 italic">No submissions active inside local storages.</div>
                ) : (
                  receivedMessages.map(item => (
                    <div 
                      key={item.id} 
                      className="p-4 rounded-2xl border border-neutral-200 dark:border-white/5 bg-neutral-50 dark:bg-neutral-950/30 flex flex-col gap-2 relative group"
                    >
                      <button
                        onClick={() => handleDeleteMessage(item.id)}
                        className="absolute top-4 right-4 p-1.5 rounded-lg text-neutral-400 hover:text-red-500 hover:bg-neutral-100 dark:hover:bg-neutral-850 cursor-pointer opacity-100 transition-colors"
                        title="Delete record"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>

                      <div className="flex flex-col text-xs gap-1 py-1 pr-10">
                        <span className="font-mono text-[9px] text-blue-500 font-bold uppercase">Lead #{item.id} - Received on {item.createdAt}</span>
                        <div className="text-sm font-semibold text-neutral-850 dark:text-white mt-1">
                          {item.name} <span className="font-normal text-neutral-450">&lt;{item.email}&gt;</span>
                        </div>
                        <div className="font-medium text-neutral-700 dark:text-neutral-350 mt-1">
                          Sub: <span className="font-display font-bold">{item.subject}</span>
                        </div>
                      </div>

                      <p className="p-3 bg-white dark:bg-neutral-900 rounded-lg text-xs leading-relaxed text-neutral-600 dark:text-neutral-400 border border-neutral-100 dark:border-neutral-800">
                        {item.message}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
