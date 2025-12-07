import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { 
  PhoneCall, MessageCircle, Bot, Filter, Headphones, 
  FileText, Calendar, Database, ArrowRight, CheckCircle2, 
  Clock, TrendingUp, ShieldCheck, Users, Phone, UserCheck, 
  Globe, Truck, BarChart3
} from "lucide-react";
import { motion } from "framer-motion";
import heroBg from "@assets/generated_images/abstract_network_of_glowing_blue_nodes_and_data_streams_on_deep_navy_background.png";
import meetingImg from "@assets/generated_images/professional_business_meeting_in_modern_office.png";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col justify-center pt-20 overflow-hidden bg-[#1a365d]">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroBg} 
            alt="AI Automation Background" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a365d]/80 via-[#1a365d]/60 to-[#1a365d]" />
        </div>
        
        <div className="container-width relative z-10 text-white flex-grow flex items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-7xl font-bold font-heading leading-tight mb-6">
              AI Automation That Works <span className="text-accent text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">While You Sleep</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8 font-light leading-relaxed max-w-2xl">
              Custom AI solutions that handle your calls, bookings, and customer enquiries – so you can focus on growing your business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button size="lg" className="bg-accent hover:bg-blue-600 text-white text-lg px-8 py-6 rounded-full shadow-lg shadow-blue-500/25 transition-all hover:scale-105" onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>
                Book a Free Consultation
              </Button>
              <Button size="lg" variant="outline" className="text-white border-white/30 hover:bg-white/10 text-lg px-8 py-6 rounded-full backdrop-blur-sm" onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}>
                Explore Services
              </Button>
            </div>
            
            <div className="flex flex-wrap gap-8 border-t border-white/10 pt-8">
              <div>
                <p className="text-3xl font-bold text-accent">10M+</p>
                <p className="text-sm text-gray-300 uppercase tracking-wider">Tasks Automated</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-accent">500+</p>
                <p className="text-sm text-gray-300 uppercase tracking-wider">Active Clients</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-accent">99.9%</p>
                <p className="text-sm text-gray-300 uppercase tracking-wider">Uptime Reliability</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Logo Marquee */}
      <div className="py-10 bg-white border-b border-slate-100 overflow-hidden">
        <p className="text-center text-slate-400 text-sm font-medium tracking-widest uppercase mb-8">Trusted by Industry Leaders</p>
        
        <div className="relative flex overflow-hidden w-full group">
          <div className="flex animate-scroll whitespace-nowrap min-w-full shrink-0 items-center">
            <span className="text-2xl font-bold text-slate-300 font-heading mx-8 md:mx-16">TransUnion</span>
            <span className="text-2xl font-bold text-slate-300 font-heading mx-8 md:mx-16">Jet2.com</span>
            <span className="text-2xl font-bold text-slate-300 font-heading mx-8 md:mx-16">Covea Insurance</span>
            <span className="text-2xl font-bold text-slate-300 font-heading mx-8 md:mx-16">AXA</span>
            <span className="text-2xl font-bold text-slate-300 font-heading mx-8 md:mx-16">Provident Financials</span>
            <span className="text-2xl font-bold text-slate-300 font-heading mx-8 md:mx-16">International Personal Finance</span>
            <span className="text-2xl font-bold text-slate-300 font-heading mx-8 md:mx-16">Ladbrokes</span>
            <span className="text-2xl font-bold text-slate-300 font-heading mx-8 md:mx-16">Vodafone</span>
            <span className="text-2xl font-bold text-slate-300 font-heading mx-8 md:mx-16">NHS</span>
            <span className="text-2xl font-bold text-slate-300 font-heading mx-8 md:mx-16">Barclays</span>
          </div>
          
          <div className="flex animate-scroll whitespace-nowrap min-w-full shrink-0 items-center" aria-hidden="true">
            <span className="text-2xl font-bold text-slate-300 font-heading mx-8 md:mx-16">TransUnion</span>
            <span className="text-2xl font-bold text-slate-300 font-heading mx-8 md:mx-16">Jet2.com</span>
            <span className="text-2xl font-bold text-slate-300 font-heading mx-8 md:mx-16">Covea Insurance</span>
            <span className="text-2xl font-bold text-slate-300 font-heading mx-8 md:mx-16">AXA</span>
            <span className="text-2xl font-bold text-slate-300 font-heading mx-8 md:mx-16">Provident Financials</span>
            <span className="text-2xl font-bold text-slate-300 font-heading mx-8 md:mx-16">International Personal Finance</span>
            <span className="text-2xl font-bold text-slate-300 font-heading mx-8 md:mx-16">Ladbrokes</span>
            <span className="text-2xl font-bold text-slate-300 font-heading mx-8 md:mx-16">Vodafone</span>
            <span className="text-2xl font-bold text-slate-300 font-heading mx-8 md:mx-16">NHS</span>
            <span className="text-2xl font-bold text-slate-300 font-heading mx-8 md:mx-16">Barclays</span>
          </div>
          
          {/* Gradient Masks for smooth fade in/out */}
          <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
          <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>
        </div>
      </div>

      {/* Problem/Solution Section */}
      <section className="py-20 bg-white">
        <div className="container-width">
          <motion.div 
            variants={fadeIn}
            initial="initial"
            whileInView="whileInView"
            className="grid md:grid-cols-2 gap-12 items-center"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-accent/10 rounded-xl transform -rotate-2" />
              <img 
                src={meetingImg} 
                alt="Team Meeting" 
                className="relative rounded-lg shadow-2xl w-full object-cover aspect-[4/3]"
              />
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold font-heading text-primary mb-6">
                Stop Losing Customers to Missed Calls and Slow Responses
              </h2>
              <div className="space-y-6 text-lg text-slate-600">
                <p>
                  In today's fast-paced world, customers expect instant answers. If you don't pick up the phone or reply immediately, they move on to your competitor.
                </p>
                <p>
                  Small businesses lose thousands in revenue every month due to manual processes, missed enquiries, and after-hours calls that go unanswered.
                </p>
                <div className="p-6 bg-slate-50 rounded-lg border-l-4 border-accent">
                  <p className="font-medium text-slate-900">
                    Nexus Automations solves this by deploying intelligent AI agents that work 24/7, ensuring you never miss an opportunity again.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-slate-50">
        <div className="container-width">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-primary mb-4">Enterprise-Grade Automation</h2>
            <p className="text-slate-600 text-lg">Scalable AI solutions tailored for businesses of all sizes, from startups to Fortune 500s.</p>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {services.map((service, index) => (
              <motion.div key={index} variants={staggerItem}>
                <Card className="h-full border-none shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center mb-4 group-hover:bg-accent transition-colors">
                      <service.icon className="w-6 h-6 text-accent group-hover:text-white transition-colors" />
                    </div>
                    <CardTitle className="text-xl mb-2">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-600 leading-relaxed">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-white">
        <div className="container-width">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-center text-primary mb-16">How It Works</h2>
          
          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connector Line (Desktop) */}
            <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-blue-100 -z-10" />
            
            {[
              { icon: PhoneCall, title: "Discovery Call", desc: "We learn about your business and identify automation opportunities." },
              { icon: Bot, title: "Custom Build", desc: "We design and build AI solutions tailored to your specific workflows." },
              { icon: TrendingUp, title: "Launch & Support", desc: "We deploy, train your team, and provide ongoing support and optimization." }
            ].map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center bg-white">
                <div className="w-24 h-24 rounded-full bg-white border-4 border-blue-50 flex items-center justify-center mb-6 shadow-sm">
                  <step.icon className="w-10 h-10 text-accent" />
                </div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-slate-600 max-w-xs">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section id="industries" className="py-20 bg-[#1a365d] text-white">
        <div className="container-width">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold font-heading mb-6">Industries We Serve</h2>
              <p className="text-blue-100 text-lg mb-8">
                Our AI solutions are adaptable across various sectors, bringing efficiency and automation to where it matters most.
              </p>
              <ul className="space-y-4">
                {[
                  "Healthcare & Dental Practices",
                  "Restaurants & Hospitality",
                  "Professional Services (Accountants, Solicitors)",
                  "Trades & Home Services",
                  "Retail & E-commerce",
                  "Property & Estate Agents"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-lg">
                    <CheckCircle2 className="w-5 h-5 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button className="mt-8 bg-accent hover:bg-blue-600 text-white" size="lg" onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>
                See Industry Solutions
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/10">
                <h4 className="font-bold text-xl mb-2">Healthcare</h4>
                <p className="text-sm text-blue-100">Auto-booking & patient reminders</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/10 mt-8">
                <h4 className="font-bold text-xl mb-2">Real Estate</h4>
                <p className="text-sm text-blue-100">24/7 Lead qualification</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/10">
                <h4 className="font-bold text-xl mb-2">Hospitality</h4>
                <p className="text-sm text-blue-100">Instant WhatsApp reservations</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/10 mt-8">
                <h4 className="font-bold text-xl mb-2">Legal</h4>
                <p className="text-sm text-blue-100">Client intake automation</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 bg-slate-50">
        <div className="container-width">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-center text-primary mb-16">Trusted by Industry Leaders</h2>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              {
                quote: "Nexus Automations transformed how we handle customer data processing. Their technical expertise and understanding of enterprise requirements made them an invaluable partner.",
                author: "Technology Director",
                company: "TransUnion"
              },
              {
                quote: "Working with Viren and his team on our booking and customer systems was seamless. They delivered robust solutions that scaled with our growth.",
                author: "IT Manager",
                company: "Jet2.com"
              },
              {
                quote: "The automation solutions implemented by Nexus significantly reduced our manual processing time and improved accuracy across our claims handling.",
                author: "Operations Lead",
                company: "Covea Insurance"
              },
              {
                quote: "We've seen a 40% reduction in claims processing time since implementing Nexus. Their understanding of the insurance sector is unparalleled.",
                author: "Head of Innovation",
                company: "AXA Insurance"
              },
              {
                quote: "Reliability was our top concern, and Nexus delivered. Their infrastructure handles our high-volume transaction alerts without a hitch.",
                author: "Senior Systems Architect",
                company: "Provident Financials"
              },
              {
                quote: "Nexus allowed us to scale our customer outreach across multiple European markets without increasing our support headcount.",
                author: "Customer Experience Director",
                company: "International Personal Finance"
              },
              {
                quote: "Real-time data processing at scale. Nexus delivered exactly what we needed for our high-volume betting environment.",
                author: "Product Lead",
                company: "Ladbrokes"
              },
              {
                quote: "A game-changer for our supply chain visibility. The automated alerts have saved us from critical stock-outs multiple times.",
                author: "Logistics Manager",
                company: "Vodafone"
              },
              {
                quote: "The patient appointment reminder system has drastically reduced our DNA (Did Not Attend) rates, saving valuable clinical time.",
                author: "Practice Manager",
                company: "NHS Trust"
              }
            ].map((t, i) => (
              <Card key={i} className="bg-white border-none shadow-md hover:shadow-lg transition-shadow">
                <CardContent className="pt-8 flex flex-col h-full">
                  <div className="mb-6 text-accent">
                    {[1,2,3,4,5].map(s => <span key={s}>★</span>)}
                  </div>
                  <p className="text-slate-700 italic mb-6 flex-grow">"{t.quote}"</p>
                  <div>
                    <p className="font-bold text-slate-900">{t.author}</p>
                    <p className="text-sm text-slate-500 font-semibold">{t.company}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="container-width">
          <div className="bg-slate-900 rounded-3xl p-8 md:p-12 text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2" />
            
            <div className="grid md:grid-cols-2 gap-12 relative z-10">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold font-heading mb-6">Why Partner With Us?</h2>
                <p className="text-slate-300 text-lg mb-8">
                  We combine decades of software expertise with modern AI capabilities to deliver enterprise-grade solutions for growing businesses.
                </p>
                <Button variant="secondary" size="lg" onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>
                  Get Started Today
                </Button>
              </div>
              <div className="grid gap-6">
                {[
                  "26+ years software development experience",
                  "Enterprise-grade solutions at SMB-friendly prices",
                  "UK-based team, UK data compliance",
                  "Ongoing support and optimisation included",
                  "No long-term contracts – month-to-month available"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 bg-white/5 p-4 rounded-lg border border-white/5 hover:bg-white/10 transition-colors">
                    <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 bg-slate-50">
        <div className="container-width max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-center text-primary mb-12">Frequently Asked Questions</h2>
          
          <Accordion type="single" collapsible className="w-full">
            {[
              { q: "How long does implementation take?", a: "Typically 1-2 weeks depending on the complexity of the solution. We prioritize getting you up and running quickly." },
              { q: "Do I need technical knowledge?", a: "No, we handle everything from setup to deployment. We also provide training for your team on how to use the systems." },
              { q: "What if I need changes later?", a: "Minor changes and optimizations are included in our ongoing support. We're here to ensure the system grows with you." },
              { q: "Is my data secure?", a: "Yes, we are fully UK GDPR compliant and use enterprise-grade security standards to protect your business and customer data." },
              { q: "What's the pricing?", a: "We offer custom quotes based on your specific needs, with packages starting from £299/month. Book a consultation for a precise quote." }
            ].map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger className="text-lg font-medium text-left">{faq.q}</AccordionTrigger>
                <AccordionContent className="text-slate-600 text-base">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-24 bg-gradient-to-br from-blue-600 to-blue-800 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
        <div className="container-width relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6">Ready to Automate Your Business?</h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Book a free 30-minute consultation to discover how AI can save you 20+ hours per week.
          </p>
          <div className="flex flex-col items-center gap-6">
            <Button size="lg" className="bg-white text-blue-700 hover:bg-gray-100 text-xl px-10 py-8 rounded-full shadow-xl h-auto">
              Get Your Free Automation Audit
            </Button>
            <p className="text-blue-200 flex items-center gap-2">
              <Phone className="w-4 h-4" /> Or call us: <span className="font-semibold text-white">+44 7576 140737</span>
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

const services = [
  {
    title: "AI Receptionist",
    description: "24/7 virtual receptionist that answers calls, qualifies leads, and books appointments – perfect for dental practices, clinics, and salons.",
    icon: PhoneCall
  },
  {
    title: "WhatsApp Booking Assistant",
    description: "Convert WhatsApp messages into confirmed bookings automatically – ideal for restaurants, spas, and service businesses.",
    icon: MessageCircle
  },
  {
    title: "AI Phone Agent",
    description: "Intelligent phone system that handles reservations, answers FAQs, and routes complex queries to your team.",
    icon: Bot
  },
  {
    title: "Lead Qualification Bot",
    description: "Capture and qualify website leads instantly, scoring prospects and routing hot leads to your sales team.",
    icon: Filter
  },
  {
    title: "Customer Support Automation",
    description: "AI-powered support that handles common queries, processes returns, and escalates when needed.",
    icon: Headphones
  },
  {
    title: "Invoice & Payment Reminders",
    description: "Automated follow-ups for outstanding invoices via email, SMS, or WhatsApp – improving cash flow.",
    icon: FileText
  },
  {
    title: "Appointment Reminder System",
    description: "Reduce no-shows by 60% with intelligent multi-channel reminders and easy rescheduling.",
    icon: Calendar
  },
  {
    title: "CRM Integration & Data Entry",
    description: "Eliminate manual data entry – automatically sync customer interactions across your systems.",
    icon: Database
  },
  {
    title: "HR Onboarding Assistant",
    description: "Streamline employee onboarding with automated document collection, training scheduling, and policy acknowledgments.",
    icon: UserCheck
  },
  {
    title: "Multi-language Support",
    description: "Instantly communicate with customers in 50+ languages using real-time AI translation for chat and email.",
    icon: Globe
  },
  {
    title: "Supply Chain Alerts",
    description: "Predictive inventory monitoring that alerts you before stock runs low, integrating directly with your suppliers.",
    icon: Truck
  },
  {
    title: "Regulatory Compliance",
    description: "Automated checks for GDPR and industry-specific regulations to ensure every interaction is compliant.",
    icon: ShieldCheck
  }
];
