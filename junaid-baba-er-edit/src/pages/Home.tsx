import { motion } from "motion/react";
import { Play, Star, Zap, Globe, Layers } from "lucide-react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0 -z-10"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cosmic-purple/20 rounded-full blur-[120px]" />
          <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-cosmic-cyan/10 rounded-full blur-[100px]" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-5xl"
        >
          <span className="font-display font-bold text-cosmic-cyan uppercase tracking-[0.5em] text-xs mb-8 block">
            Cinematic Video Editing
          </span>
          <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-display font-bold tracking-tighter uppercase leading-[0.8] mb-12">
            Elevate <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cosmic-purple via-white to-cosmic-cyan italic font-serif normal-case tracking-tight">Your Story</span>
          </h1>
          <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto font-serif italic mb-12 leading-relaxed">
            "We don't just edit videos. We build cinematic dimensions that captivate, inspire, and transcend the ordinary."
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link to="/portfolio" className="px-10 py-5 bg-white text-black font-bold uppercase tracking-widest rounded-full hover:scale-105 transition-transform">
              View Portfolio
            </Link>
            <Link to="/contact" className="px-10 py-5 glass font-bold uppercase tracking-widest rounded-full hover:bg-white/10 transition-all flex items-center gap-3">
              <Play className="w-4 h-4 fill-current" /> Watch Showreel
            </Link>
          </div>
        </motion.div>

        {/* Video Preview Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="mt-24 w-full max-w-6xl aspect-video glass rounded-3xl overflow-hidden relative group cursor-pointer"
        >
          <img 
            src="https://picsum.photos/seed/cosmic-edit/1920/1080" 
            alt="Showreel Preview" 
            className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-1000"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-24 h-24 rounded-full glass flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
              <Play className="w-8 h-8 fill-white ml-1" />
            </div>
          </div>
          <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
            <div>
              <h3 className="font-display font-bold text-2xl uppercase tracking-tighter">Junaid BABA Showreel 2026</h3>
              <p className="text-white/50 text-sm uppercase tracking-widest">Directed by Junaid BABA</p>
            </div>
            <div className="flex gap-2">
              <div className="px-3 py-1 glass rounded-full text-[10px] uppercase tracking-widest font-bold">4K UHD</div>
              <div className="px-3 py-1 glass rounded-full text-[10px] uppercase tracking-widest font-bold">60 FPS</div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Bento Grid Services */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="mb-20">
          <h2 className="text-4xl md:text-6xl font-display font-bold uppercase tracking-tighter mb-6">
            Our <span className="italic font-serif normal-case text-cosmic-cyan">Services</span>
          </h2>
          <div className="h-px w-full bg-gradient-to-r from-white/20 to-transparent" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 glass p-10 rounded-[2rem] flex flex-col justify-between min-h-[400px] relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:opacity-20 transition-opacity">
              <Layers className="w-40 h-40" />
            </div>
            <div>
              <div className="w-12 h-12 rounded-2xl bg-cosmic-purple/20 flex items-center justify-center mb-8">
                <Layers className="text-cosmic-purple" />
              </div>
              <h3 className="text-4xl font-display font-bold uppercase tracking-tighter mb-4">Cinematic <br />Mastering</h3>
              <p className="text-white/60 max-w-md font-serif italic text-lg leading-relaxed">
                Advanced color grading, sound design, and visual storytelling that transforms raw footage into a cinematic experience.
              </p>
            </div>
            <Link to="/services" className="text-xs font-bold uppercase tracking-[0.3em] hover:text-cosmic-cyan transition-colors">Learn More →</Link>
          </div>

          <div className="glass p-10 rounded-[2rem] flex flex-col justify-between min-h-[400px] relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:opacity-20 transition-opacity">
              <Zap className="w-24 h-24" />
            </div>
            <div>
              <div className="w-12 h-12 rounded-2xl bg-cosmic-cyan/20 flex items-center justify-center mb-8">
                <Zap className="text-cosmic-cyan" />
              </div>
              <h3 className="text-3xl font-display font-bold uppercase tracking-tighter mb-4">Short-Form <br />Impact</h3>
              <p className="text-white/60 font-serif italic leading-relaxed">
                Optimized edits for TikTok, Reels, and Shorts designed for maximum retention and virality.
              </p>
            </div>
            <Link to="/services" className="text-xs font-bold uppercase tracking-[0.3em] hover:text-cosmic-cyan transition-colors">Learn More →</Link>
          </div>

          <div className="glass p-10 rounded-[2rem] flex flex-col justify-between min-h-[400px] relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:opacity-20 transition-opacity">
              <Globe className="w-24 h-24" />
            </div>
            <div>
              <div className="w-12 h-12 rounded-2xl bg-cosmic-accent/20 flex items-center justify-center mb-8">
                <Globe className="text-cosmic-accent" />
              </div>
              <h3 className="text-3xl font-display font-bold uppercase tracking-tighter mb-4">Commercial <br />Production</h3>
              <p className="text-white/60 font-serif italic leading-relaxed">
                High-end editing for brands that need to stand out in a crowded digital landscape.
              </p>
            </div>
            <Link to="/services" className="text-xs font-bold uppercase tracking-[0.3em] hover:text-cosmic-cyan transition-colors">Learn More →</Link>
          </div>

          <div className="md:col-span-2 glass p-10 rounded-[2rem] flex flex-col justify-between min-h-[400px] relative overflow-hidden group">
             <div className="absolute inset-0 -z-10">
               <img 
                src="https://picsum.photos/seed/editing/1200/800" 
                alt="Editing Process" 
                className="w-full h-full object-cover opacity-20 group-hover:scale-110 transition-transform duration-1000"
                referrerPolicy="no-referrer"
               />
             </div>
            <div>
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-8">
                <Star className="text-white" />
              </div>
              <h3 className="text-4xl font-display font-bold uppercase tracking-tighter mb-4">YouTube <br />Growth</h3>
              <p className="text-white/60 max-w-md font-serif italic text-lg leading-relaxed">
                We handle the heavy lifting so you can focus on creating. Retention-focused editing for top-tier creators.
              </p>
            </div>
            <Link to="/services" className="text-xs font-bold uppercase tracking-[0.3em] hover:text-cosmic-cyan transition-colors">Learn More →</Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[600px] bg-cosmic-accent/5 rounded-full blur-[150px] -z-10" />
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-6xl md:text-8xl font-display font-bold uppercase tracking-tighter mb-12">
            Ready to <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cosmic-purple to-cosmic-cyan italic font-serif normal-case tracking-normal">Blast Off?</span>
          </h2>
          <Link to="/contact" className="inline-block px-12 py-6 bg-white text-black font-bold uppercase tracking-widest rounded-full hover:scale-110 transition-transform">
            Start Your Project
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
