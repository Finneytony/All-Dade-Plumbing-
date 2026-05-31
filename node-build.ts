import { useState, useEffect } from "react";
import { Menu, X, CheckCircle, Award, Home, Clock, Users, Droplets, Wrench, Zap } from "lucide-react";
import { Link } from "react-router-dom";

export default function Index() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHeaderSticky, setIsHeaderSticky] = useState(false);
  const [fadeInUp, setFadeInUp] = useState<{ [key: string]: boolean }>({});

  useEffect(() => {
    // Trigger initial animations on mount
    setTimeout(() => {
      setFadeInUp({ hero: true });
    }, 100);

    const handleScroll = () => {
      setIsHeaderSticky(window.scrollY > 50);

      // Trigger fade-in animations on scroll
      const sections = document.querySelectorAll(".fade-trigger");
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.75) {
          const id = section.id;
          setFadeInUp((prev) => ({ ...prev, [id]: true }));
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    // Trigger initial check
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setIsMenuOpen(false);
  };

  const handlePhoneCall = () => {
    window.location.href = "tel:(954)228-6174";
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
            {/* Logo */}
            <div className="flex items-center gap-3">
              <span className="font-display font-bold text-xl text-green-forest">
                Dade
              </span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8 text-sm">
              <button
                onClick={() => scrollToSection("services")}
                className="text-foreground hover:text-green-forest transition-colors small-caps"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="text-foreground hover:text-green-forest transition-colors small-caps"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("testimonials")}
                className="text-foreground hover:text-green-forest transition-colors small-caps"
              >
                Testimonials
              </button>
              <Link
                to="/contact"
                className="text-foreground hover:text-green-forest transition-colors small-caps"
              >
                Contact
              </Link>
            </nav>

            {/* CTA and Mobile Menu */}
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
                {isMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <nav className="md:hidden pb-4 space-y-2 border-t border-muted">
              <button
                onClick={() => scrollToSection("services")}
                className="block w-full text-left px-4 py-3 text-foreground hover:bg-muted transition-colors small-caps text-sm"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="block w-full text-left px-4 py-3 text-foreground hover:bg-muted transition-colors small-caps text-sm"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("testimonials")}
                className="block w-full text-left px-4 py-3 text-foreground hover:bg-muted transition-colors small-caps text-sm"
              >
                Testimonials
              </button>
              <Link
                to="/contact"
                className="block w-full text-left px-4 py-3 text-foreground hover:bg-muted transition-colors small-caps text-sm"
              >
                Contact
              </Link>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section
        className="pt-32 pb-32 bg-background relative overflow-hidden"
        style={{
          animation: fadeInUp["hero"] ? "fade-in 0.8s ease-out" : "none",
        }}
      >
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-green-forest/8 via-background to-secondary/5"></div>
        </div>

        <div className="relative max-w-6xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            <div className="lg:col-span-2">
              <h1 className="font-display font-bold text-7xl lg:text-8xl text-green-forest leading-tight mb-8 -ml-2">
                We Make It Greener!
              </h1>

              <div className="space-y-6 font-body text-lg text-foreground/80 leading-relaxed">
                <p>
                  For nearly 50 years, All Dade Plumbing & Sprinklers has been
                  the trusted partner for South Florida's finest landscapes and
                  properties. Transform your property with expert irrigation,
                  maintenance, and well drilling—a commitment to excellence that
                  spans five decades.
                </p>

                <div className="flex flex-wrap gap-4 pt-4">
                  <button
                    onClick={handlePhoneCall}
                    className="border-2 border-green-forest text-green-forest hover:bg-green-forest hover:text-background px-8 py-3 transition-all text-sm font-medium hover:shadow-lg"
                  >
                    Call: (954) 228-6174
                  </button>
                  <Link
                    to="/contact"
                    className="border-2 border-secondary text-secondary hover:bg-secondary hover:text-background px-8 py-3 transition-all text-sm font-medium hover:shadow-lg"
                  >
                    Request Free Estimate
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1 hidden lg:block">
              <div className="bg-gradient-to-br from-green-forest/15 to-secondary/10 rounded-sm aspect-video flex items-center justify-center border border-green-forest/20">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 text-green-forest">
                    <Droplets className="w-full h-full" strokeWidth={1.5} />
                  </div>
                  <p className="font-display text-2xl font-bold text-green-forest small-caps">
                    Est. 1975
                  </p>
                  <p className="font-body text-sm text-green-forest/70 mt-2">
                    50 Years of Excellence
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="section-divider max-w-6xl mx-auto px-6 sm:px-8"></div>

      {/* Why Choose Us Section */}
      <section
        id="why-us"
        className="py-20 bg-background fade-trigger"
        style={{
          animation: fadeInUp["why-us"] ? "fade-in-up 0.8s ease-out" : "none",
        }}
      >
        <div className="max-w-6xl mx-auto px-6 sm:px-8">
          <h2 className="font-display font-bold text-5xl lg:text-6xl text-green-forest mb-16">
            Why Dade?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
            {[
              { label: "Free Estimates", Icon: CheckCircle },
              { label: "Licensed & Insured", Icon: Award },
              { label: "Locally Owned", Icon: Home },
              { label: "Attention to Detail", Icon: Zap },
              { label: "Flexible Hours", Icon: Clock },
            ].map((item, idx) => {
              const Icon = item.Icon;
              return (
                <div key={idx}>
                  <div className="w-12 h-12 mb-4 text-green-forest">
                    <Icon className="w-full h-full" strokeWidth={1.5} />
                  </div>
                  <p className="font-body font-semibold text-green-forest text-sm small-caps">
                    {item.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="section-divider max-w-6xl mx-auto px-6 sm:px-8"></div>

      {/* Services Section */}
      <section
        id="services"
        className="py-20 bg-background fade-trigger"
        style={{
          animation: fadeInUp["services"] ? "fade-in-up 0.8s ease-out" : "none",
        }}
      >
        <div className="max-w-6xl mx-auto px-6 sm:px-8">
          <h2 className="font-display font-bold text-5xl lg:text-6xl text-green-forest mb-20">
            What We Do
          </h2>

          <div className="space-y-24">
            {[
              {
                num: "01",
                Icon: Droplets,
                title: "Irrigation Systems",
                description:
                  "Professional design and installation of sophisticated irrigation systems for residential and commercial properties. We create water-smart solutions that keep your landscape thriving year-round.",
                link: "/services",
              },
              {
                num: "02",
                Icon: Wrench,
                title: "Sprinkler Repair & Maintenance",
                description:
                  "Expert maintenance and repair services keep your system running flawlessly. Seasonal adjustments, emergency repairs, and preventative care — all executed with precision.",
                link: "/services",
              },
              {
                num: "03",
                Icon: Zap,
                title: "Deep Water Well Drilling",
                description:
                  "Reliable well drilling and water conservation consulting for residential and commercial needs. Sustainable solutions for South Florida's unique water challenges.",
                link: "/services",
              },
            ].map((service, idx) => {
              const Icon = service.Icon;
              return (
                <div key={idx} className="grid grid-cols-1 lg:grid-cols-4 gap-12 items-start group">
                  <div className="magazine-number">{service.num}</div>

                  <div className="lg:col-span-3">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 text-green-forest group-hover:text-secondary transition-colors">
                        <Icon className="w-full h-full" strokeWidth={1.5} />
                      </div>
                      <h3 className="font-display font-bold text-4xl text-green-forest">
                        {service.title}
                      </h3>
                    </div>

                    <p className="font-body text-lg text-foreground/80 leading-relaxed mb-8">
                      {service.description}
                    </p>

                    <Link
                      to={service.link}
                      className="editorial-link text-sm small-caps inline-flex items-center gap-2"
                    >
                      Learn More <span>→</span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="section-divider max-w-6xl mx-auto px-6 sm:px-8"></div>

      {/* About Section */}
      <section
        id="about"
        className="py-20 bg-background fade-trigger"
        style={{
          animation: fadeInUp["about"] ? "fade-in-up 0.8s ease-out" : "none",
        }}
      >
        <div className="max-w-6xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="bg-gradient-to-br from-background to-secondary/5 border-l-4 border-green-forest pl-6 rounded-r-sm">
              <p className="font-editorial italic text-lg text-green-forest mb-4 leading-relaxed">
                "Nearly fifty years of dedication to the art of keeping South
                Florida green. We don't just install systems—we craft lasting
                solutions."
              </p>
              <p className="font-body text-sm text-foreground/60 small-caps">
                — Michael S. Levy, President
              </p>
            </div>

            <div className="lg:col-span-2 font-body text-lg text-foreground/80 leading-relaxed space-y-6">
              <p>
                <span className="drop-cap">F</span>ounded in 1975, incorporated
                in 1979, All Dade Plumbing & Sprinklers has grown from a small
                local operation into a respected leader in South Florida's
                irrigation and plumbing industry. Our commitment has never
                wavered: exceptional service, reliable solutions, and genuine
                expertise.
              </p>

              <p>
                Every project reflects our philosophy. Whether designing an
                automatic irrigation system for a sprawling estate or drilling a
                deep water well for a commercial property, we approach the work
                with the same meticulous care that has defined us for decades.
              </p>

              <div className="pt-6 border-t border-muted">
                <h3 className="font-display font-bold text-2xl text-green-forest mb-6">
                  Leadership
                </h3>
                <div className="space-y-4 text-sm">
                  <div>
                    <p className="font-bold text-foreground">Michael S. Levy</p>
                    <p className="text-green-forest small-caps">President</p>
                  </div>
                  <div>
                    <p className="font-bold text-foreground">Karen Levy</p>
                    <p className="text-green-forest small-caps">Vice President</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="section-divider max-w-6xl mx-auto px-6 sm:px-8"></div>

      {/* Testimonials Section */}
      <section
        id="testimonials"
        className="py-20 bg-background fade-trigger"
        style={{
          animation: fadeInUp["testimonials"]
            ? "fade-in-up 0.8s ease-out"
            : "none",
        }}
      >
        <div className="max-w-6xl mx-auto px-6 sm:px-8">
          <h2 className="font-display font-bold text-5xl lg:text-6xl text-green-forest mb-16">
            What Our Clients Say
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                name: "Robert Martinez",
                text: "Outstanding work. Michael and his team installed our irrigation system with remarkable attention to detail. Highly professional.",
                stars: 5,
              },
              {
                name: "Sarah Johnson",
                text: "Five years of reliable service. They stand behind their work and truly care about your property. This is who we call.",
                stars: 5,
              },
              {
                name: "David Chen",
                text: "Expert diagnosis, meticulous execution. The work was done right the first time. Exceptional from start to finish.",
                stars: 5,
              },
            ].map((testimonial, idx) => (
              <div key={idx} className="font-body">
                <div className="flex gap-0.5 mb-6">
                  {[...Array(testimonial.stars)].map((_, i) => (
                    <div key={i} className="text-secondary">
                      <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </svg>
                    </div>
                  ))}
                </div>

                <p className="italic text-lg text-foreground/80 leading-relaxed mb-6 relative pl-8">
                  <span className="absolute left-0 top-0 text-4xl text-green-forest opacity-20">
                    "
                  </span>
                  {testimonial.text}
                </p>

                <div className="border-t border-muted pt-4">
                  <p className="font-bold text-foreground text-sm small-caps">
                    {testimonial.name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="section-divider max-w-6xl mx-auto px-6 sm:px-8"></div>

      {/* Service Area */}
      <section className="py-20 bg-background">
        <div className="max-w-6xl mx-auto px-6 sm:px-8">
          <h2 className="font-display font-bold text-5xl lg:text-6xl text-green-forest mb-12">
            Service Area
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 font-body text-lg text-foreground/80 leading-relaxed">
              <p className="mb-6">
                We proudly serve Fort Lauderdale and the surrounding South
                Florida region, with particular emphasis on Broward and
                Miami-Dade Counties.
              </p>

              <ul className="space-y-3 text-foreground/70">
                <li className="flex gap-3">
                  <span className="text-green-forest">•</span>
                  <span>Fort Lauderdale</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-green-forest">•</span>
                  <span>Broward County</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-green-forest">•</span>
                  <span>Miami-Dade County</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-green-forest">•</span>
                  <span>Surrounding Areas</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col items-center justify-center text-center">
              <div className="text-6xl mb-6">📍</div>
              <p className="font-display font-bold text-2xl text-green-forest small-caps">
                50 Years Local
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="section-divider max-w-6xl mx-auto px-6 sm:px-8"></div>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-20 bg-gradient-to-br from-green-forest to-green-900 text-background fade-trigger relative overflow-hidden"
        style={{
          animation: fadeInUp["contact"] ? "fade-in-up 0.8s ease-out" : "none",
        }}
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-secondary rounded-full mix-blend-multiply filter blur-3xl"></div>
        </div>

        <div className="relative max-w-6xl mx-auto px-6 sm:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-6xl lg:text-7xl mb-6">
              Ready to Transform Your Landscape?
            </h2>
            <p className="font-body text-xl text-background/90 mb-8">
              Get a free estimate from South Florida's most trusted plumbing and irrigation experts
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div className="text-center">
              <p className="font-body text-sm small-caps text-background/70 mb-3">
                Call Anytime
              </p>
              <button
                onClick={handlePhoneCall}
                className="font-display font-bold text-3xl text-background hover:text-secondary transition-colors"
              >
                (954) 228-6174
              </button>
            </div>

            <div className="text-center">
              <p className="font-body text-sm small-caps text-background/70 mb-3">
                Business Hours
              </p>
              <p className="font-body text-sm leading-relaxed">
                Mon–Fri 8:00 am–4:00 pm
                <br />
                Weekends by appointment
              </p>
            </div>

            <div className="text-center">
              <p className="font-body text-sm small-caps text-background/70 mb-4">
                Get Started Today
              </p>
              <Link
                to="/contact"
                className="inline-block border-2 border-background text-background hover:bg-background hover:text-green-forest px-8 py-3 transition-all text-sm font-medium font-display font-bold"
              >
                Request Free Estimate
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-16">
        <div className="max-w-6xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <p className="font-display font-bold text-xl mb-2">Dade</p>
              <p className="font-body text-sm text-background/70">
                Plumbing & Sprinklers
              </p>
            </div>

            <div>
              <h4 className="font-display font-bold text-sm small-caps mb-4">
                Navigation
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <button
                    onClick={() => scrollToSection("services")}
                    className="text-background/70 hover:text-background transition-colors"
                  >
                    Services
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("about")}
                    className="text-background/70 hover:text-background transition-colors"
                  >
                    About
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("testimonials")}
                    className="text-background/70 hover:text-background transition-colors"
                  >
                    Testimonials
                  </button>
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
                Service Area
              </h4>
              <p className="text-sm text-background/70">
                Fort Lauderdale, Broward County, Miami-Dade County
              </p>
            </div>
          </div>

          <div className="border-t border-background/20 pt-8 text-center text-xs text-background/60">
            <p className="mb-2 small-caps">
              Licensed & Insured • Locally Owned Since 1975
            </p>
            <p>© 2024 All Dade Plumbing & Sprinklers Inc. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
