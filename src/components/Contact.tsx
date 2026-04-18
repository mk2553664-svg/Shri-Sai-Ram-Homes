import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, MessageCircle, Send, CheckCircle, Loader2 } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '', captcha: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [captchaQuestion, setCaptchaQuestion] = useState({ num1: 0, num2: 0 });

  // Generate a simple math captcha on mount
  useEffect(() => {
    generateCaptcha();
  }, []);

  const generateCaptcha = () => {
    setCaptchaQuestion({
      num1: Math.floor(Math.random() * 10) + 1,
      num2: Math.floor(Math.random() * 10) + 1,
    });
    setFormData(prev => ({ ...prev, captcha: '' }));
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\+?[\d\s-]{10,}$/.test(formData.phone)) {
      newErrors.phone = 'Invalid phone number';
    }
    
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    
    if (parseInt(formData.captcha) !== captchaQuestion.num1 + captchaQuestion.num2) {
      newErrors.captcha = 'Incorrect answer. Please try again.';
    }
    
    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validate();
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setErrors({});
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSuccess(true);
    setFormData({ name: '', email: '', phone: '', message: '', captcha: '' });
    generateCaptcha();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  return (
    <section id="contact" className="py-24 bg-brand-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 mb-12 lg:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm font-bold tracking-widest uppercase text-brand-accent mb-4">Get in Touch</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold mb-8">Let's Find Your Dream Property</h3>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center flex-shrink-0 shadow-sm">
                  <MapPin className="w-5 h-5 text-brand-dark" strokeWidth={2} />
                </div>
                <div>
                  <h4 className="text-sm font-bold tracking-widest uppercase mb-2 text-brand-dark">Office Address</h4>
                  <p className="text-brand-dark/90 font-medium leading-relaxed">
                    Shop No. 5, Suraj Vihar<br />
                    Dwarka Sector 15, New Delhi – 110078, India<br />
                    (Near Dwarka Metro Station)
                  </p>
                  <a 
                    href="https://maps.app.goo.gl/KUQrUjtoPVg1eW3d9" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-block mt-2 text-sm font-bold text-brand-accent hover:underline"
                  >
                    View on Google Maps
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center flex-shrink-0 shadow-sm">
                  <Phone className="w-5 h-5 text-brand-dark" strokeWidth={2} />
                </div>
                <div>
                  <h4 className="text-sm font-bold tracking-widest uppercase mb-2 text-brand-dark">Phone Numbers</h4>
                  <p className="text-brand-dark/90 font-medium leading-relaxed">
                    <a href="tel:+918860985731" className="hover:text-brand-accent block">+91 8860985731</a>
                    <a href="tel:+919891084718" className="hover:text-brand-accent block">+91 9891084718</a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center flex-shrink-0 shadow-sm">
                  <Mail className="w-5 h-5 text-brand-dark" strokeWidth={2} />
                </div>
                <div>
                  <h4 className="text-sm font-bold tracking-widest uppercase mb-2 text-brand-dark">Email Address</h4>
                  <p className="text-brand-dark/90 font-medium leading-relaxed">
                    <a href="mailto:sk638613@gmail.com" className="hover:text-brand-accent">sk638613@gmail.com</a>
                  </p>
                </div>
              </div>
            </div>
            
            <div className="mt-12">
              <a 
                href="https://wa.me/918860985731" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 bg-[#25D366] text-white rounded-full text-sm font-bold tracking-widest uppercase hover:bg-[#128C7E] transition-all gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                Chat on WhatsApp
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-white p-6 sm:p-8 md:p-10 rounded-2xl shadow-lg border border-brand-dark/5">
              {isSuccess ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", bounce: 0.5 }}
                  className="text-center py-12"
                >
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                    className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6"
                  >
                    <CheckCircle className="w-10 h-10" />
                  </motion.div>
                  <h4 className="text-3xl font-serif font-bold mb-3">Thank You!</h4>
                  <p className="text-brand-dark/90 font-medium text-lg">Your message has been sent successfully. We will get back to you shortly.</p>
                  <button 
                    onClick={() => setIsSuccess(false)} 
                    className="mt-8 text-sm font-bold tracking-widest uppercase text-brand-accent hover:text-brand-dark transition-colors"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
                  <h4 className="text-2xl font-serif font-bold mb-4 sm:mb-6">Send us a Message</h4>
                  
                  <div className="group">
                    <label htmlFor="name" className="block text-xs sm:text-sm font-bold tracking-widest uppercase text-brand-dark group-hover:text-brand-accent group-focus-within:text-brand-accent transition-colors duration-300 mb-2">Full Name *</label>
                    <input 
                      type="text" 
                      id="name" 
                      name="name" 
                      value={formData.name} 
                      onChange={handleChange} 
                      className={`w-full bg-transparent border-b-2 ${errors.name ? 'border-red-500' : 'border-brand-dark/20 group-hover:border-brand-accent focus:border-brand-accent'} outline-none py-2 sm:py-3 transition-colors duration-300 font-medium text-base`} 
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1 font-medium">{errors.name}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                    <div className="group">
                      <label htmlFor="email" className="block text-xs sm:text-sm font-bold tracking-widest uppercase text-brand-dark group-hover:text-brand-accent group-focus-within:text-brand-accent transition-colors duration-300 mb-2">Email Address *</label>
                      <input 
                        type="email" 
                        id="email" 
                        name="email" 
                        value={formData.email} 
                        onChange={handleChange} 
                        className={`w-full bg-transparent border-b-2 ${errors.email ? 'border-red-500' : 'border-brand-dark/20 group-hover:border-brand-accent focus:border-brand-accent'} outline-none py-2 sm:py-3 transition-colors duration-300 font-medium text-base`} 
                      />
                      {errors.email && <p className="text-red-500 text-xs mt-1 font-medium">{errors.email}</p>}
                    </div>
                    <div className="group">
                      <label htmlFor="phone" className="block text-xs sm:text-sm font-bold tracking-widest uppercase text-brand-dark group-hover:text-brand-accent group-focus-within:text-brand-accent transition-colors duration-300 mb-2">Phone Number *</label>
                      <input 
                        type="tel" 
                        id="phone" 
                        name="phone" 
                        value={formData.phone} 
                        onChange={handleChange} 
                        className={`w-full bg-transparent border-b-2 ${errors.phone ? 'border-red-500' : 'border-brand-dark/20 group-hover:border-brand-accent focus:border-brand-accent'} outline-none py-2 sm:py-3 transition-colors duration-300 font-medium text-base`} 
                      />
                      {errors.phone && <p className="text-red-500 text-xs mt-1 font-medium">{errors.phone}</p>}
                    </div>
                  </div>

                  <div className="group">
                    <label htmlFor="message" className="block text-xs sm:text-sm font-bold tracking-widest uppercase text-brand-dark group-hover:text-brand-accent group-focus-within:text-brand-accent transition-colors duration-300 mb-2">Message *</label>
                    <textarea 
                      id="message" 
                      name="message" 
                      rows={4} 
                      value={formData.message} 
                      onChange={handleChange} 
                      className={`w-full bg-transparent border-b-2 ${errors.message ? 'border-red-500' : 'border-brand-dark/20 group-hover:border-brand-accent focus:border-brand-accent'} outline-none py-2 sm:py-3 transition-colors duration-300 font-medium resize-none text-base`}
                    ></textarea>
                    {errors.message && <p className="text-red-500 text-xs mt-1 font-medium">{errors.message}</p>}
                  </div>

                  <div className="group">
                    <label htmlFor="captcha" className="block text-xs sm:text-sm font-bold tracking-widest uppercase text-brand-dark group-hover:text-brand-accent group-focus-within:text-brand-accent transition-colors duration-300 mb-2">
                      Spam Protection: What is {captchaQuestion.num1} + {captchaQuestion.num2}? *
                    </label>
                    <input 
                      type="text" 
                      id="captcha" 
                      name="captcha" 
                      value={formData.captcha} 
                      onChange={handleChange} 
                      className={`w-full bg-transparent border-b-2 ${errors.captcha ? 'border-red-500' : 'border-brand-dark/20 group-hover:border-brand-accent focus:border-brand-accent'} outline-none py-2 sm:py-3 transition-colors duration-300 font-medium text-base`} 
                    />
                    {errors.captcha && <p className="text-red-500 text-xs mt-1 font-medium">{errors.captcha}</p>}
                  </div>

                  <div className="pt-2">
                    <motion.button 
                      type="submit" 
                      disabled={isSubmitting}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full sm:w-auto min-w-[200px] inline-flex items-center justify-center px-8 py-4 bg-brand-dark text-brand-light rounded-full text-sm font-bold tracking-widest uppercase hover:bg-brand-accent transition-colors disabled:opacity-80 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="mr-2 w-5 h-5 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send className="ml-2 w-5 h-5" />
                        </>
                      )}
                    </motion.button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="h-[300px] sm:h-[400px] w-full rounded-2xl overflow-hidden shadow-lg border border-brand-dark/5"
        >
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.822646698651!2d77.02672331508197!3d28.60510008242861!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1b0000000000%3A0x0!2zMjjCsDM2JzE4LjQiTiA3N8KwMDEnNDQuMSJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </motion.div>
      </div>
    </section>
  );
}
