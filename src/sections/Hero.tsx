import { Play } from "lucide-react";
import FadeUp from "../components/FadeUp";

const Hero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-[#FBFBFC] dark:bg-[#05050A] transition-colors duration-500 ease-in-out">
      
      {/* Background Video - Opacity scales dynamically to keep text legible in both themes */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-35 dark:opacity-50 pointer-events-none transition-opacity duration-500"
      >
        <source src="/videos/clouds.mp4" type="video/mp4" />
      </video>

      {/* Multi-Layer Premium Environmental Overlays */}
      {/* This layer provides an elegant, scannable background block without harsh blending conflicts */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#FBFBFC]/10 via-[#FBFBFC]/70 to-[#FBFBFC] dark:from-[#05050A]/20 dark:via-[#05050A]/60 dark:to-[#05050A] transition-colors duration-500"></div>

      {/* Hero Content Area */}
      <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
        <div className="max-w-5xl">
          
          <FadeUp>
            <p className="uppercase tracking-[0.4em] text-emerald-600 dark:text-emerald-400 font-semibold text-xs md:text-sm mb-6">
              Explore The Sublime Beauty Of
            </p>
          </FadeUp>

          <FadeUp delay={0.15}>
            <h1 className="text-5xl md:text-8xl font-light tracking-tight text-neutral-900 dark:text-white leading-none mb-8">
              Discover{" "}
              <span className="font-medium bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-600 dark:from-white dark:via-neutral-200 dark:to-neutral-400">
                Pakistan
              </span>
            </h1>
          </FadeUp>

          <FadeUp delay={0.3}>
            <p className="text-neutral-600 dark:text-neutral-400 text-base md:text-lg font-light leading-relaxed max-w-3xl mx-auto mb-12 tracking-wide">
              Journey through breathtaking alpine valleys, legendary empires, 
              vibrant cultural paths, and unforgettable timeless landscapes.
            </p>
          </FadeUp>

          {/* Premium UI Action Elements */}
          <FadeUp delay={0.45}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
              
              {/* Primary Premium Button */}
              <a href="#tourism"
  className="w-full sm:w-auto px-10 py-4 bg-emerald-600 dark:bg-white text-white dark:text-neutral-950 rounded-full font-medium text-xs uppercase tracking-widest shadow-lg shadow-emerald-600/10 dark:shadow-none hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 inline-flex items-center justify-center">
  Explore Tourism </a>
              
              {/* Secondary Blurred Button */}
      
      <a
  href="https://youtu.be/WqYgYpPr-Sg?si=YNJoGoaM4_NTMdmG"
  target="_blank"
  rel="noopener noreferrer"
  className="w-full sm:w-auto px-10 py-4 border border-neutral-300 dark:border-white/10 text-neutral-800 dark:text-white hover:bg-neutral-900/5 dark:hover:bg-white/5 rounded-full font-medium text-xs uppercase tracking-widest backdrop-blur-md flex items-center justify-center gap-2 transition-all duration-300"
>
  <Play size={13} className="fill-current" />
  Watch Journey
</a>
            </div>
          </FadeUp>
        </div>
      </div>

      {/* Structural Bottom Mask - Erases hard edges into the next section below */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#FBFBFC] dark:from-[#05050A] to-transparent pointer-events-none transition-colors duration-500"></div>
    </section>
  );
};

export default Hero;