import { motion } from "motion/react";
import { Mail, Instagram, Twitter, Send } from "lucide-react";

export default function Contact() {
  return (
    <div className="pt-40 pb-32 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <header>
          <span className="font-display font-bold text-cosmic-accent uppercase tracking-[0.5em] text-xs mb-6 block">
            Get in Touch
          </span>
          <h1 className="text-6xl md:text-8xl font-display font-bold tracking-tighter uppercase leading-none mb-12">
            Let's build <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cosmic-purple to-cosmic-cyan italic font-serif normal-case tracking-normal">Your Universe</span>
          </h1>
          <p className="text-white/60 text-xl max-w-md font-serif italic mb-16 leading-relaxed">
            "Ready to elevate your content to cinematic heights? Drop us a message and let's start the countdown."
          </p>

          <div className="space-y-10">
            <div className="flex items-center gap-6 group cursor-pointer">
              <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center group-hover:bg-cosmic-purple transition-all">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/30 mb-1">Email Us</p>
                <p className="text-xl font-display font-bold uppercase tracking-tighter">contact@junaidbaba.com</p>
              </div>
            </div>

            <div className="flex items-center gap-6 group cursor-pointer">
              <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center group-hover:bg-cosmic-cyan transition-all">
                <Instagram className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/30 mb-1">Follow Us</p>
                <p className="text-xl font-display font-bold uppercase tracking-tighter">@cosmiceditor</p>
              </div>
            </div>

            <div className="flex items-center gap-6 group cursor-pointer">
              <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center group-hover:bg-blue-400 transition-all">
                <Twitter className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/30 mb-1">Tweet Us</p>
                <p className="text-xl font-display font-bold uppercase tracking-tighter">@cosmiceditor</p>
              </div>
            </div>
          </div>
        </header>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="glass p-12 rounded-[3rem] relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cosmic-purple to-cosmic-cyan" />
          
          <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/50 ml-4">Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-cosmic-cyan transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/50 ml-4">Email</label>
                <input 
                  type="email" 
                  placeholder="john@example.com"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-cosmic-cyan transition-colors"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/50 ml-4">Project Type</label>
              <select className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-cosmic-cyan transition-colors appearance-none">
                <option className="bg-cosmic-bg">YouTube Edit</option>
                <option className="bg-cosmic-bg">Commercial</option>
                <option className="bg-cosmic-bg">Short-form Content</option>
                <option className="bg-cosmic-bg">Other</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/50 ml-4">Message</label>
              <textarea 
                rows={5}
                placeholder="Tell us about your vision..."
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-cosmic-cyan transition-colors resize-none"
              />
            </div>

            <button className="w-full py-6 bg-white text-black font-bold uppercase tracking-widest rounded-full hover:scale-105 transition-transform flex items-center justify-center gap-3">
              <Send className="w-4 h-4" /> Send Message
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
