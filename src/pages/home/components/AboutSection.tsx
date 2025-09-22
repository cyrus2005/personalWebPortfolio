
import Button from '../../../components/base/Button';

export default function AboutSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Hi, I&apos;m <span className="text-red-800">Cyrus</span>
            </h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              With over 5 years of experience in web development, I specialize
              in creating websites that don&apos;t just look great – they convert
              visitors into customers and drive real business results.
            </p>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              I combine cutting-edge technology with proven conversion
              strategies to build websites that work as hard as you do. Every
              project is crafted with precision, optimized for performance,
              and designed to achieve your business goals.
            </p>

            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-red-800 rounded-full flex items-center justify-center mr-4">
                  <i className="ri-code-s-slash-line text-white text-xl"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Clean Code</h4>
                  <p className="text-gray-600 text-sm">Maintainable &amp; Scalable</p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-red-800 rounded-full flex items-center justify-center mr-4">
                  <i className="ri-rocket-line text-white text-xl"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Fast Delivery</h4>
                  <p className="text-gray-600 text-sm">On Time, Every Time</p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-red-800 rounded-full flex items-center justify-center mr-4">
                  <i className="ri-shield-check-line text-white text-xl"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Quality Assured</h4>
                  <p className="text-gray-600 text-sm">Tested &amp; Optimized</p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-red-800 rounded-full flex items-center justify-center mr-4">
                  <i className="ri-customer-service-2-line text-white text-xl"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">24/7 Support</h4>
                  <p className="text-gray-600 text-sm">Always Here to Help</p>
                </div>
              </div>
            </div>

            <Button size="lg" onClick={() => scrollToSection('contact')}>
              <i className="ri-chat-3-line mr-2"></i>
              Let&apos;s Work Together
            </Button>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80"
              alt="Cyrus Wilburn - Web Developer"
              className="rounded-2xl shadow-2xl object-cover object-center w-full h-[550px]"
            />
            <div className="absolute -bottom-6 -right-6 bg-red-800 text-white p-6 rounded-2xl shadow-xl">
              <div className="text-2xl font-bold">5+</div>
              <div className="text-sm">Years of Excellence</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
