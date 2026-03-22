import { motion } from "motion/react";
import { useState } from "react";
import { Play } from "lucide-react";

const categories = ["All", "YouTube", "Commercials", "TikTok/Reels"];

const projects = [
  {
    id: 1,
    title: "Cyberpunk Cityscape",
    category: "Commercials",
    image: "https://picsum.photos/seed/cyber/800/600",
    client: "Neo-Tokyo Tech",
  },
  {
    id: 2,
    title: "Mountain Expedition",
    category: "YouTube",
    image: "https://picsum.photos/seed/mountain/800/1000",
    client: "Peak Explorers",
  },
  {
    id: 3,
    title: "Urban Rhythms",
    category: "TikTok/Reels",
    image: "https://picsum.photos/seed/urban/800/1200",
    client: "Street Beats",
  },
  {
    id: 4,
    title: "Future of Fashion",
    category: "Commercials",
    image: "https://picsum.photos/seed/fashion/800/600",
    client: "Vogue X",
  },
  {
    id: 5,
    title: "Gaming Highlights",
    category: "YouTube",
    image: "https://picsum.photos/seed/gaming/800/600",
    client: "Pro Gamer 101",
  },
  {
    id: 6,
    title: "Liquid Motion",
    category: "TikTok/Reels",
    image: "https://picsum.photos/seed/liquid/800/1200",
    client: "Hydro Flow",
  },
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <div className="pt-40 pb-32 px-6 max-w-7xl mx-auto">
      <header className="mb-20">
        <span className="font-display font-bold text-cosmic-purple uppercase tracking-[0.5em] text-xs mb-6 block">
          Our Work
        </span>
        <h1 className="text-6xl md:text-8xl font-display font-bold tracking-tighter uppercase leading-none mb-12">
          Crafting Cinematic <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cosmic-purple to-cosmic-cyan italic font-serif normal-case tracking-normal">Dimensions</span>
        </h1>

        <div className="flex flex-wrap gap-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-sm font-bold uppercase tracking-widest transition-all ${
                activeCategory === cat
                  ? "bg-white text-black"
                  : "glass hover:bg-white/10 text-white/70"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {filteredProjects.map((project) => (
          <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            key={project.id}
            className={`group relative rounded-3xl overflow-hidden glass cursor-pointer ${
              project.id % 3 === 1 ? "lg:row-span-2" : ""
            }`}
          >
            <div className="aspect-[4/5] h-full">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover opacity-60 group-hover:scale-110 group-hover:opacity-40 transition-all duration-1000"
                referrerPolicy="no-referrer"
              />
            </div>
            
            <div className="absolute inset-0 flex flex-col justify-end p-8 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <div className="mb-4">
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-cosmic-cyan mb-2 block">
                  {project.category}
                </span>
                <h3 className="text-2xl font-display font-bold uppercase tracking-tighter mb-1">
                  {project.title}
                </h3>
                <p className="text-white/50 text-xs uppercase tracking-widest font-medium">
                  Client: {project.client}
                </p>
              </div>
              <div className="w-12 h-12 rounded-full glass flex items-center justify-center group-hover:scale-110 transition-transform">
                <Play className="w-5 h-5 fill-white ml-1" />
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
