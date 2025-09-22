
import Button from '../../../components/base/Button';

export default function ServicesSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const services = [
    {
      icon: 'ri-computer-line',
      title: 'Custom Web Development',
      description: 'Tailored websites built from scratch to match your unique business needs and brand identity.',
      features: ['Responsive Design', 'SEO Optimized', 'Fast Loading', 'Mobile First']
    },
    {
      icon: 'ri-shopping-cart-line',
      title: 'E-commerce Solutions',
      description: 'Complete online stores that convert browsers into buyers with seamless checkout experiences.',
      features: ['Payment Integration', 'Inventory Management', 'Analytics', 'Security']
    },
    {
      icon: 'ri-line-chart-line',
      title: 'Conversion Optimization',
      description: 'Data-driven improvements to increase your website\'s conversion rates and ROI.',
      features: ['A/B Testing', 'User Analytics', 'Performance Audit', 'CRO Strategy']
    },
    {
      icon: 'ri-smartphone-line',
      title: 'Mobile Optimization',
      description: 'Ensure your website looks and performs perfectly on all devices and screen sizes.',
      features: ['Mobile Responsive', 'Touch Friendly', 'Fast Loading', 'App-like Feel']
    },
    {
      icon: 'ri-search-line',
      title: 'SEO Optimization',
      description: 'Get found on Google with websites optimized for search engines from day one.',
      features: ['Technical SEO', 'Content Strategy', 'Local SEO', 'Performance']
    },
    {
      icon: 'ri-tools-line',
      title: 'Maintenance & Support',
      description: 'Keep your website running smoothly with ongoing maintenance and technical support.',
      features: ['Regular Updates', 'Security Monitoring', 'Backup Service', '24/7 Support']
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Services That <span className="text-red-800">Drive Growth</span>
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            From concept to launch and beyond, I provide comprehensive web development services designed to help your business thrive online.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <div key={index} className="bg-gray-50 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 bg-red-800 rounded-2xl flex items-center justify-center mb-6">
                <i className={`${service.icon} text-white text-2xl`}></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-700 mb-6 leading-relaxed">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                    <i className="ri-check-line text-red-800 mr-2"></i>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="bg-red-800 rounded-3xl p-12 text-center text-white">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Transform Your Online Presence?
          </h3>
          <p className="text-xl mb-8 opacity-90">
            Let's discuss your project and create a website that drives real results for your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="outline" size="lg" onClick={() => scrollToSection('contact')}>
              <i className="ri-calendar-line mr-2"></i>
              Schedule a Call
            </Button>
            <Button variant="secondary" size="lg" onClick={() => scrollToSection('portfolio')}>
              <i className="ri-eye-line mr-2"></i>
              View Portfolio
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
