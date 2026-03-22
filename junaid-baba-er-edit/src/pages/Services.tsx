import { motion } from "motion/react";
import { Check, Zap, Rocket, Shield } from "lucide-react";
import { Link } from "react-router-dom";

const plans = [
  {
    name: "Starter",
    price: "$999",
    description: "Perfect for emerging creators looking for professional polish.",
    icon: Zap,
    color: "cosmic-cyan",
    features: [
      "Up to 4 Videos / Month",
      "1080p Delivery",
      "Basic Color Grading",
      "Standard Sound Design",
      "2 Revision Rounds",
      "48h Turnaround",
    ],
  },
  {
    name: "Growth",
    price: "$2,499",
    description: "For serious creators and brands scaling their content output.",
    icon: Rocket,
    color: "cosmic-purple",
    popular: true,
    features: [
      "Up to 10 Videos / Month",
      "4K UHD Delivery",
      "Advanced Cinematic Grading",
      "Premium Sound Design",
      "Unlimited Revisions",
      "24h Turnaround",
      "Dedicated Editor",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Full-scale production for agencies and high-volume brands.",
    icon: Shield,
    color: "white",
    features: [
      "Unlimited Video Output",
      "8K Delivery Options",
      "Custom Motion Graphics",
      "Full Sound Mastering",
      "Priority Support",
      "Same-Day Delivery",
      "Creative Direction",
    ],
  },
];

export default function Services() {
  return (
    <div className="pt-40 pb-32">
      <div className="px-6 max-w-7xl mx-auto">
        <header className="text-center mb-24">
          <span className="font-display font-bold text-cosmic-cyan uppercase tracking-[0.5em] text-xs mb-6 block">
            Pricing & Plans
          </span>
          <h1 className="text-6xl md:text-8xl font-display font-bold tracking-tighter uppercase leading-none mb-12">
            Transcend the <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cosmic-purple to-cosmic-cyan italic font-serif normal-case tracking-normal">Standard Edit</span>
          </h1>
          <p className="text-white/60 text-xl max-w-2xl mx-auto font-serif italic">
            "Transparent pricing for otherworldly results. Choose the orbit that fits your vision."
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-32">
          {plans.map((plan) => (
            <motion.div
              key={plan.name}
              whileHover={{ y: -10 }}
              className={`glass p-10 rounded-[2.5rem] relative flex flex-col ${
                plan.popular ? "border-cosmic-purple/50 ring-1 ring-cosmic-purple/20" : ""
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-1 bg-cosmic-purple text-white text-[10px] font-bold uppercase tracking-[0.3em] rounded-full">
                  Most Popular
                </div>
              )}

              <div className={`w-16 h-16 rounded-2xl mb-8 flex items-center justify-center bg-${plan.color}/10`}>
                <plan.icon className={`text-${plan.color}`} size={32} />
              </div>

              <h3 className="text-3xl font-display font-bold uppercase tracking-tighter mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-5xl font-display font-bold tracking-tighter">{plan.price}</span>
                {plan.price !== "Custom" && <span className="text-white/30 uppercase tracking-widest text-xs font-bold">/ Month</span>}
              </div>
              <p className="text-white/50 font-serif italic mb-10 leading-relaxed">
                {plan.description}
              </p>

              <div className="h-px w-full bg-white/5 mb-10" />

              <ul className="space-y-4 mb-12 flex-grow">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm font-medium text-white/70">
                    <Check className="text-cosmic-cyan w-4 h-4 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                to="/contact"
                className={`w-full py-5 rounded-full font-bold uppercase tracking-widest text-center transition-all ${
                  plan.popular 
                    ? "bg-cosmic-purple text-white hover:bg-cosmic-purple/80" 
                    : "glass hover:bg-white/10"
                }`}
              >
                Get Started
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Features Section */}
        <section className="glass p-12 md:p-20 rounded-[3rem] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-cosmic-cyan/10 rounded-full blur-[100px] -z-10" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-display font-bold uppercase tracking-tighter mb-8 leading-tight">
                Standard Features <br />
                <span className="italic font-serif normal-case text-cosmic-cyan">Across all plans</span>
              </h2>
              <p className="text-white/60 font-serif italic text-lg mb-12">
                We don't compromise on quality. Every project receives the Junaid BABA touch, regardless of the plan.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {[
                  "Licensed Music",
                  "Stock Footage",
                  "Cloud Storage",
                  "Project Backup",
                  "Subtitle Sync",
                  "Thumbnail Design"
                ].map(f => (
                  <div key={f} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-cosmic-purple" />
                    <span className="text-sm font-bold uppercase tracking-widest text-white/80">{f}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square glass rounded-3xl overflow-hidden">
                <img 
                  src="https://picsum.photos/seed/editing-suite/800/800" 
                  alt="Editing Suite" 
                  className="w-full h-full object-cover opacity-40"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 glass p-8 rounded-2xl max-w-xs">
                <p className="font-serif italic text-white/80 leading-relaxed">
                  "The attention to detail in the sound design alone was worth the investment. Truly cinematic."
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-cosmic-purple/20" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest">Alex Rivera</p>
                    <p className="text-[10px] text-white/40 uppercase tracking-widest">Tech Creator</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
