import { Globe, Camera, Play, Send } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative bg-surface-strong border-t border-soft overflow-hidden">
      
      {/* Top Ambient Glow Radial Scrim */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[250px] bg-emerald-500/[0.02] blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-8 py-24">
        
        {/* Core Multi-column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-24">
          
          {/* Brand/Vision Block */}
          <div className="text-left">
            <h2 className="text-xl font-medium tracking-[0.2em] uppercase text-base-color mb-6">
              Discover <span className="text-primary font-light">PK</span>
            </h2>
            <p className="text-muted-color font-light text-sm leading-relaxed mb-8 max-w-sm">
              An architectural archive documenting the sublime landscapes, deep local traditions, historic lineages, and culinary art of Pakistan.
            </p>
            <p className="text-xs font-light tracking-wide text-emerald-400/80 border-l border-emerald-500/20 pl-4 italic">
              “Pakistan is not just a destination, it is an immersive human experience.”
            </p>
          </div>

          {/* Quick Index Menu Block */}
          <div className="text-left">
            <h3 className="text-xs font-semibold tracking-widest text-base-color uppercase mb-6">
              Navigation Index
            </h3>
            <ul className="space-y-4 text-sm font-light text-muted-color">
              {["Home", "Tourism", "Culture", "History", "Gallery"].map((link) => (
                <li 
                  key={link} 
                  className="hover:text-primary transition-colors duration-300 cursor-pointer w-fit"
                >
                  {link}
                </li>
              ))}
            </ul>
          </div>

          {/* Digital Connection Channels */}
          <div className="text-left">
            <h3 className="text-xs font-semibold tracking-widest text-base-color uppercase mb-6">
              Global Connection
            </h3>
            <p className="text-muted-color font-light text-sm leading-relaxed mb-8">
              Follow along as we map out next-generation visual itineraries and preserve local folklore legacies.
            </p>
            
            {/* Premium Icon Bar */}
            <div className="flex items-center gap-4">
              {[Globe, Camera, Play, Send].map((Icon, idx) => (
                <div 
                  key={idx}
                  className="w-12 h-12 rounded-full bg-surface-strong border border-soft flex items-center justify-center text-muted-color hover:text-base-color hover:bg-surface transition-all duration-500 cursor-pointer shadow-xl"
                >
                  <Icon size={18} strokeWidth={1.5} />
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Copyright Baseline Section */}
        <div className="border-t border-soft mt-24 pt-8 flex flex-col sm:flex-row items-center justify-between text-muted-color text-xs font-light tracking-wide gap-4">
          <p>© 2026 Discover Pakistan. All architectural rights reserved.</p>
          <p className="font-mono text-[10px] text-muted-color">DESIGNED WITH SYSTEM PREMIUM SPECIFICATIONS</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;