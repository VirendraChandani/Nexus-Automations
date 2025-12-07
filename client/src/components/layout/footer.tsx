import { Phone, Mail, MapPin, Linkedin } from "lucide-react";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-200 py-12 border-t border-slate-800">
      <div className="container-width grid grid-cols-1 md:grid-cols-4 gap-10">
        
        {/* Brand */}
        <div className="space-y-4">
          <h3 className="text-2xl font-bold font-heading text-white">
            Nexus<span className="text-accent">Automations</span>
          </h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            Intelligent automation solutions for growing businesses. We help you save time, reduce costs, and improve customer experience.
          </p>
          <div className="flex items-center gap-4 pt-2">
            <a href="#" className="hover:text-accent transition-colors">
              <Linkedin className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-semibold mb-4">Company</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#services" className="hover:text-accent transition-colors">Services</a></li>
            <li><a href="#how-it-works" className="hover:text-accent transition-colors">How It Works</a></li>
            <li><a href="#industries" className="hover:text-accent transition-colors">Industries</a></li>
            <li><a href="#testimonials" className="hover:text-accent transition-colors">Testimonials</a></li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h4 className="text-white font-semibold mb-4">Legal</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/privacy">Privacy Policy</Link></li>
            <li><Link href="/terms">Terms of Service</Link></li>
            <li className="text-slate-500 text-xs pt-4">
              Nexus Automations is a trading name of VPN Software Limited.
              <br />Registered in England & Wales.
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-semibold mb-4">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <Mail className="h-5 w-5 text-accent shrink-0" />
              <a href="mailto:Hi@nexus-automations.co.uk" className="hover:text-white transition-colors">
                Hi@nexus-automations.co.uk
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Phone className="h-5 w-5 text-accent shrink-0" />
              <a href="tel:+447576140737" className="hover:text-white transition-colors">
                +44 7576 140737
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-accent shrink-0" />
              <span>United Kingdom</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="container-width mt-12 pt-8 border-t border-slate-800 text-center text-slate-500 text-xs">
        &copy; {new Date().getFullYear()} Nexus Automations. All rights reserved.
      </div>
    </footer>
  );
}
