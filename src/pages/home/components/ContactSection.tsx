
import { useState } from 'react';
import Button from '../../../components/base/Button';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    budget: '',
    timeline: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.message.length > 500) {
      setSubmitStatus('error');
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      const formBody = new URLSearchParams();
      Object.entries(formData).forEach(([key, value]) => {
        formBody.append(key, value);
      });

      const response = await fetch('/api/contact-form.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formBody.toString()
      });

      const result = await response.json();
      
      if (response.ok && result.success) {
        setSubmitStatus('success');
        setFormData({
          name: '',
          email: '',
          company: '',
          budget: '',
          timeline: '',
          message: ''
        });
      } else {
        setSubmitStatus('error');
        console.error('Form submission error:', result.error || 'Unknown error');
      }
    } catch (error) {
      setSubmitStatus('error');
    }
    
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <h3 className="text-3xl font-bold text-gray-900 mb-8">Get In Touch</h3>
            <div className="space-y-8">
              <div className="flex items-center space-x-6">
                <div className="w-16 h-16 bg-red-800 rounded-2xl flex items-center justify-center shadow-lg">
                  <i className="ri-mail-line text-white text-2xl"></i>
                </div>
                <div>
                  <h4 className="font-bold text-lg text-gray-900 mb-1">Email</h4>
                  <p className="text-gray-600 text-lg">c.wilburn@cyruswilburn.dev</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-6">
                <div className="w-16 h-16 bg-red-800 rounded-2xl flex items-center justify-center shadow-lg">
                  <i className="ri-phone-line text-white text-2xl"></i>
                </div>
                <div>
                  <h4 className="font-bold text-lg text-gray-900 mb-1">Phone</h4>
                  <p className="text-gray-600 text-lg">270 801 9780</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-6">
                <div className="w-16 h-16 bg-red-800 rounded-2xl flex items-center justify-center shadow-lg">
                  <i className="ri-map-pin-line text-white text-2xl"></i>
                </div>
                <div>
                  <h4 className="font-bold text-lg text-gray-900 mb-1">Location</h4>
                  <p className="text-gray-600 text-lg">Houston, Texas</p>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-gray-200">
              <h4 className="font-bold text-lg text-gray-900 mb-4">Why Choose Me?</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <i className="ri-check-line text-red-800 text-lg"></i>
                  <span className="text-gray-600">Fast response within 24 hours</span>
                </div>
                <div className="flex items-center space-x-3">
                  <i className="ri-check-line text-red-800 text-lg"></i>
                  <span className="text-gray-600">Free consultation &amp; project estimate</span>
                </div>
                <div className="flex items-center space-x-3">
                  <i className="ri-check-line text-red-800 text-lg"></i>
                  <span className="text-gray-600">100% satisfaction guarantee</span>
                </div>
                <div className="flex items-center space-x-3">
                  <i className="ri-check-line text-red-800 text-lg"></i>
                  <span className="text-gray-600">Secure &amp; encrypted communication</span>
                </div>
                <div className="flex items-center space-x-3">
                  <i className="ri-check-line text-red-800 text-lg"></i>
                  <span className="text-gray-600">Licensed &amp; insured professional</span>
                </div>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <i className="ri-shield-check-line text-green-600"></i>
                  <span>SSL Secured</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <i className="ri-lock-line text-green-600"></i>
                  <span>Data Protected</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <i className="ri-time-line text-blue-600"></i>
                  <span>Est. 2020</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <i className="ri-star-fill text-yellow-500"></i>
                  <span>5.0 Rating</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <h3 className="text-3xl font-bold text-gray-900 mb-2">Start Your Project</h3>
            <p className="text-gray-600 mb-8">Ready to transform your online presence? Let's discuss your project and bring your vision to life.</p>
            
            {submitStatus === 'success' && (
              <div className="bg-green-50 border-l-4 border-green-400 rounded-lg p-6 mb-8">
                <div className="flex">
                  <i className="ri-check-circle-fill text-green-400 text-xl mr-3 mt-0.5"></i>
                  <div>
                    <h4 className="text-green-800 font-bold text-lg">Message sent successfully!</h4>
                    <p className="text-green-700">I'll get back to you within 24 hours.</p>
                  </div>
                </div>
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="bg-red-50 border-l-4 border-red-400 rounded-lg p-6 mb-8">
                <div className="flex">
                  <i className="ri-error-warning-fill text-red-400 text-xl mr-3 mt-0.5"></i>
                  <div>
                    <h4 className="text-red-800 font-bold text-lg">Something went wrong</h4>
                    <p className="text-red-700">Please check your message length and try again.</p>
                  </div>
                </div>
              </div>
            )}

            <form id="contact-form" onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-gray-900 mb-3">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-red-800 focus:border-red-800 transition-all text-sm bg-gray-50 focus:bg-white"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-bold text-gray-900 mb-3">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-red-800 focus:border-red-800 transition-all text-sm bg-gray-50 focus:bg-white"
                    placeholder="john@company.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="company" className="block text-sm font-bold text-gray-900 mb-3">
                  Company Name
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-red-800 focus:border-red-800 transition-all text-sm bg-gray-50 focus:bg-white"
                  placeholder="Your Company"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="budget" className="block text-sm font-bold text-gray-900 mb-3">
                    Project Budget
                  </label>
                  <div className="relative">
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleInputChange}
                      className="w-full px-4 py-4 pr-12 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-red-800 focus:border-red-800 transition-all text-sm appearance-none bg-gray-50 focus:bg-white"
                    >
                      <option value="">Select budget range</option>
                      <option value="150-300">$150 - $300</option>
                      <option value="300-500">$300 - $500</option>
                      <option value="500-750">$500 - $750</option>
                      <option value="750-1000">$750 - $1,000</option>
                      <option value="1000-1500">$1,000 - $1,500</option>
                      <option value="1500-plus">$1,500+</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
                      <i className="ri-arrow-down-s-line text-gray-400 text-lg"></i>
                    </div>
                  </div>
                </div>
                <div>
                  <label htmlFor="timeline" className="block text-sm font-bold text-gray-900 mb-3">
                    Timeline
                  </label>
                  <div className="relative">
                    <select
                      id="timeline"
                      name="timeline"
                      value={formData.timeline}
                      onChange={handleInputChange}
                      className="w-full px-4 py-4 pr-12 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-red-800 focus:border-red-800 transition-all text-sm appearance-none bg-gray-50 focus:bg-white"
                    >
                      <option value="">Select timeline</option>
                      <option value="asap">ASAP</option>
                      <option value="1-2-weeks">1-2 weeks</option>
                      <option value="1-month">1 month</option>
                      <option value="2-3-months">2-3 months</option>
                      <option value="flexible">Flexible</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
                      <i className="ri-arrow-down-s-line text-gray-400 text-lg"></i>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-bold text-gray-900 mb-3">
                  Project Details *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  maxLength={500}
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-red-800 focus:border-red-800 transition-all text-sm resize-none bg-gray-50 focus:bg-white"
                  placeholder="Tell me about your project, goals, and any specific requirements..."
                ></textarea>
                <p className="text-xs text-gray-500 mt-2 flex items-center justify-between">
                  <span>Share your vision and requirements</span>
                  <span className={formData.message.length > 450 ? 'text-red-600 font-semibold' : ''}>{formData.message.length}/500 characters</span>
                </p>
              </div>

              <Button 
                type="submit" 
                size="lg" 
                className="w-full shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all"
                disabled={isSubmitting || formData.message.length > 500}
              >
                {isSubmitting ? (
                  <>
                    <i className="ri-loader-4-line mr-3 animate-spin text-xl"></i>
                    Sending Message...
                  </>
                ) : (
                  <>
                    <i className="ri-send-plane-fill mr-3 text-xl"></i>
                    Send Message
                  </>
                )}
              </Button>
              
              <p className="text-xs text-gray-500 text-center mt-4">
                <i className="ri-shield-check-line text-green-600 mr-1"></i>
                Your information is protected and will never be shared with third parties.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
