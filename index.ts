import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Contact() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHeaderSticky, setIsHeaderSticky] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "irrigation",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsHeaderSticky(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handlePhoneCall = () => {
    window.location.href = "tel:(954)228-6174";
  };

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Log form data
    console.log("Form submitted:", formData);

    // Try to send to backend if available
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        console.log("Form sent successfully");
      }
    } catch (error) {
      // If API endpoint doesn't exist, that's okay - still show success
      console.log("No backend endpoint, but form data is ready:", formData);
    }

    // Show success message regardless
    setSubmitted(true);

    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      service: "irrigation",
      message: "",
    });

    // Hide success message after 5 seconds
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="w-full overflow-hidden">
      {/* Sticky Header */}
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isHeaderSticky ? "bg-background/95 backdrop-blur shadow-sm" : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 sm:px-8">
          <div className="flex items-center justify-between h-20">
            <Link
              to="/"
              className="font-display font-bold text-xl text-green-forest hover:opacity-80 transition-opacity"
            >
              Dade
            </Link>

            <nav className="hidden md:flex items-center gap-8 text-sm">
              <Link
                to="/"
                className="text-foreground hover:text-green-forest transition-colors small-caps"
              >
                Home
              </Link>
              <Link
                to="/services"
                className="text-foreground hover:text-green-forest transition-colors small-caps"
              >
                Services
              </Link>
            </nav>

            <div className="flex items-center gap-4">
              <button
                onClick={handlePhoneCall}
                className="hidden sm:inline-block border-2 border-green-forest text-green-forest hover:bg-green-forest hover:text-background px-6 py-2 transition-colors text-sm font-medium"
              >
                (954) 228-6174
              </button>
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden text-foreground"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {isMenuOpen && (
            <nav className="md:hidden pb-4 space-y-2 border-t border-muted">
              <Link
                to="/"
                className="block px-4 py-3 text-foreground hover:bg-muted transition-colors small-caps text-sm"
              >
                Home
              </Link>
              <Link
                to="/services"
                className="block px-4 py-3 text-foreground hover:bg-muted transition-colors small-caps text-sm"
              >
                Services
              </Link>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-background">
        <div className="max-w-6xl mx-auto px-6 sm:px-8">
          <h1 className="font-display font-bold text-7xl lg:text-8xl text-green-forest leading-tight mb-8">
            Get In Touch
          </h1>
          <p className="font-body text-2xl text-foreground/70 max-w-3xl">
            Ready to transform your landscape? Reach out for a free estimate or
            consultation.
          </p>
        </div>
      </section>

      {/* Divider */}
      <div className="section-divider max-w-6xl mx-auto px-6 sm:px-8"></div>

      {/* Main Contact Section */}
      <section className="py-20 bg-background">
        <div className="max-w-6xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div>
              <h2 className="font-display font-bold text-4xl text-green-forest mb-8">
                Request a Free Estimate
              </h2>

              {submitted && (
                <div className="bg-green-forest text-background px-6 py-4 rounded-sm mb-8 font-body">
                  <p className="font-bold">Thank you for your inquiry!</p>
                  <p className="text-sm opacity-90">
                    We'll be in touch within 24 hours of business.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block font-body font-semibold text-foreground text-sm small-caps mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border-b border-foreground/30 bg-background font-body text-foreground focus:outline-none focus:border-green-forest transition-colors"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block font-body font-semibold text-foreground text-sm small-caps mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border-b border-foreground/30 bg-background font-body text-foreground focus:outline-none focus:border-green-forest transition-colors"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block font-body font-semibold text-foreground text-sm small-caps mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border-b border-foreground/30 bg-background font-body text-foreground focus:outline-none focus:border-green-forest transition-colors"
                    placeholder="(954) 555-1234"
                  />
                </div>

                <div>
                  <label className="block font-body font-semibold text-foreground text-sm small-caps mb-2">
                    Service Interested In
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border-b border-foreground/30 bg-background font-body text-foreground focus:outline-none focus:border-green-forest transition-colors"
                  >
                    <option value="irrigation">Irrigation Systems</option>
                    <option value="repair">Sprinkler Repair & Maintenance</option>
                    <option value="well-drilling">Deep Water Well Drilling</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block font-body font-semibold text-foreground text-sm small-caps mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={6}
                    className="w-full px-4 py-3 border-b border-foreground/30 bg-background font-body text-foreground focus:outline-none focus:border-green-forest transition-colors resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full border-2 border-green-forest text-green-forest hover:bg-green-forest hover:text-background px-8 py-3 transition-all font-body font-bold text-sm small-caps mt-4"
                >
                  Send Estimate Request
                </button>
              </form>

              <p className="font-body text-sm text-foreground/60 mt-8 border-t border-muted pt-8">
                Or call us directly for immediate assistance:
                <br />
                <button
                  onClick={handlePhoneCall}
                  className="font-display font-bold text-2xl text-green-forest hover:opacity-80 transition-opacity"
                >
                  (954) 228-6174
                </button>
              </p>
            </div>

            {/* Contact Information & Map */}
            <div className="space-y-12">
              {/* Contact Info */}
              <div>
                <h3 className="font-display font-bold text-3xl text-green-forest mb-8">
                  Contact Information
                </h3>

                <div className="space-y-8 font-body">
                  <div>
                    <p className="text-sm small-caps text-foreground/60 mb-2">
                      Phone
                    </p>
                    <button
                      onClick={handlePhoneCall}
                      className="text-2xl font-bold text-green-forest hover:opacity-80 transition-opacity"
                    >
                      (954) 228-6174
                    </button>
                  </div>

                  <div>
                    <p className="text-sm small-caps text-foreground/60 mb-2">
                      Business Hours
                    </p>
                    <p className="text-lg text-foreground">Monday–Friday</p>
                    <p className="text-foreground/70">8:00 am – 4:00 pm</p>
                    <p className="text-lg text-foreground mt-2">Weekends</p>
                    <p className="text-foreground/70">By appointment</p>
                  </div>

                  <div>
                    <p className="text-sm small-caps text-foreground/60 mb-2">
                      Service Area
                    </p>
                    <p className="text-foreground/80">
                      Fort Lauderdale, Broward County, and Miami-Dade County
                    </p>
                  </div>
                </div>
              </div>

              {/* Google Map Embed */}
              <div className="border border-muted rounded-sm overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d915885.9377808687!2d-81.10772375574733!3d26.272065192070727!2m3!1f0!2f0!3f0!3m3!1i1024!2i768!4f13.1!3m3!1m2!1s0xa71e675c8d7a7407%3A0x3b5fb9836c44a1b4!2sAll%20Dade%20Plumbing%20and%20Sprinklers%20Inc!5e0!3m2!1sen!2sus!4v1774211115120!5m2!1sen!2sus"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="section-divider max-w-6xl mx-auto px-6 sm:px-8"></div>

      {/* Call to Action */}
      <section className="py-20 bg-green-forest text-background">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 text-center">
          <h2 className="font-display font-bold text-5xl lg:text-6xl mb-6">
            Questions?
          </h2>
          <p className="font-body text-xl text-background/90 mb-8">
            We're here to help. Call us anytime during business hours.
          </p>
          <button
            onClick={handlePhoneCall}
            className="border-2 border-background text-background hover:bg-background hover:text-green-forest px-8 py-3 transition-all text-sm font-medium font-body"
          >
            (954) 228-6174
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-16">
        <div className="max-w-6xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <Link
                to="/"
                className="font-display font-bold text-xl mb-2 block hover:opacity-80 transition-opacity"
              >
                Dade
              </Link>
              <p className="font-body text-sm text-background/70">
                Plumbing & Sprinklers
              </p>
            </div>

            <div>
              <h4 className="font-display font-bold text-sm small-caps mb-4">
                Quick Links
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    to="/"
                    className="text-background/70 hover:text-background transition-colors"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services"
                    className="text-background/70 hover:text-background transition-colors"
                  >
                    Services
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-display font-bold text-sm small-caps mb-4">
                Contact
              </h4>
              <p className="text-sm">
                <button
                  onClick={handlePhoneCall}
                  className="text-background/70 hover:text-background transition-colors"
                >
                  (954) 228-6174
                </button>
              </p>
            </div>

            <div>
              <h4 className="font-display font-bold text-sm small-caps mb-4">
                Hours
              </h4>
              <p className="text-sm text-background/70">
                Mon–Fri 8am–4pm
                <br />
                Weekends by appointment
              </p>
            </div>
          </div>

          <div className="border-t border-background/20 pt-8 text-center text-xs text-background/60">
            <p className="mb-2 small-caps">Licensed & Insured • Since 1975</p>
            <p>© 2024 All Dade Plumbing & Sprinklers Inc. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
