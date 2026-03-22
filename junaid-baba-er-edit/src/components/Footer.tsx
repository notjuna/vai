import { Link } from "react-router-dom";
import { Rocket, Instagram, Twitter, Youtube, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6 group">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-cosmic-purple to-cosmic-cyan flex items-center justify-center">
                <Rocket className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-bold text-2xl tracking-tighter uppercase">
                Junaid BABA er Edit
              </span>
            </Link>
            <p className="text-white/50 max-w-sm font-serif italic text-lg leading-relaxed">
              "Crafting cinematic dimensions for creators who demand more than just an edit. We build universes, one frame at a time."
            </p>
          </div>

          <div>
            <h4 className="font-display font-bold uppercase tracking-widest text-xs mb-6 text-white/30">Navigation</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="text-white/70 hover:text-cosmic-cyan transition-colors">Home</Link></li>
              <li><Link to="/portfolio" className="text-white/70 hover:text-cosmic-cyan transition-colors">Portfolio</Link></li>
              <li><Link to="/services" className="text-white/70 hover:text-cosmic-cyan transition-colors">Services</Link></li>
              <li><Link to="/contact" className="text-white/70 hover:text-cosmic-cyan transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold uppercase tracking-widest text-xs mb-6 text-white/30">Connect</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-cosmic-purple transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-cosmic-cyan transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-red-600 transition-all">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="mailto:contact@junaidbaba.com" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-cosmic-accent transition-all">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-white/30 text-xs uppercase tracking-widest font-medium">
          <p>© 2026 Junaid BABA er Edit. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
