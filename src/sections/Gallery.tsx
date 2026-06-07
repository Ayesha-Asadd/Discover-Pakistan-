import FadeUp from "../components/FadeUp";

const galleryImages = [
  {
    title: "Hunza Valley",
    image: "https://i.pinimg.com/736x/d6/77/f0/d677f04b5795e8cb6c781f02277b9006.jpg",
  },
  {
    title: "Fairy Meadows",
    image: "https://i.pinimg.com/736x/7d/52/71/7d5271854eb8513cbc0d90b2e435f8c3.jpg",
  },
  {
    title: "Skardu",
    image: "https://i.pinimg.com/736x/cb/b9/08/cbb90818d723d7f20f5978185fbedf41.jpg",
  },
  {
    title: "Swat Valley",
    image: "https://i.pinimg.com/1200x/a9/80/e5/a980e5c9b4ea29823baf6c0879fbae00.jpg",
  },
];

const Gallery = () => {
  return (
    <section className="bg-surface">
      
      {/* Section Typography Intro */}
      <div className="text-center py-32 px-8 bg-surface-strong">
        <FadeUp>
          <p className="uppercase tracking-[0.4em] text-emerald-400 text-xs font-semibold mb-4">
            Visual Vignettes
          </p>
        </FadeUp>
        <FadeUp delay={0.15}>
          <h2 className="text-4xl md:text-7xl font-light tracking-tight text-base-color">
            Cinematic <span className="font-medium">Pakistan</span>
          </h2>
        </FadeUp>
        <FadeUp delay={0.3}>
          <p className="text-muted-color max-w-2xl mx-auto mt-6 font-light text-sm md:text-base leading-relaxed">
            An immersive structural exploration across steep mountain terrain, crystal corridors, and historic north plains.
          </p>
        </FadeUp>
      </div>

      {/* Cinematic Fullscreen Linear Track */}
      <div className="space-y-0">
        {galleryImages.map((item, index) => (
          <div
            key={index}
            className="relative h-[85vh] md:h-screen overflow-hidden group border-b border-soft cursor-pointer select-none"
          >
            {/* Immersive Image Canvas with Dynamic Visibility Scaling */}
            <img
              src={item.image}
              alt={item.title}
              className="absolute inset-0 w-full h-full object-cover scale-100 group-hover:scale-[1.03] transition duration-[2.5s] ease-[0.25,1,0.5,1] opacity-60 dark:opacity-40 group-hover:opacity-90 dark:group-hover:opacity-80 mix-blend-luminosity group-hover:mix-blend-normal"
            />

            {/* Premium Theme Structural Overlay Masks */}
            <div className="absolute inset-0 bg-surface-overlay opacity-40 group-hover:opacity-10 transition duration-1000 ease-in-out pointer-events-none"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/40 pointer-events-none"></div>

            {/* Centered Content Mask with Motion Typography Vectors */}
            <div className="relative z-10 h-full flex items-center justify-center">
              <div className="text-center px-6 pointer-events-none">
                
                {/* Vector 1: Upper Category Track Label */}
                <p className="uppercase tracking-[0.6em] text-emerald-400 text-[10px] md:text-xs font-semibold mb-4 transform translate-y-6 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-[0.8s] ease-[0.25,1,0.5,1]">
                  Territory North
                </p>
                
                {/* Vector 2: Primary Dynamic Title Head */}
                <h3 className="text-5xl md:text-9xl font-extralight tracking-tight text-white mb-6 transform translate-y-3 group-hover:translate-y-0 transition-all duration-[1s] ease-[0.25,1,0.5,1]">
                  {item.title}
                </h3>
                
                {/* Vector 3: Animated Structural Rules */}
                <div className="relative w-16 h-[1px] mx-auto overflow-hidden">
                  <span className="absolute inset-0 bg-white/40 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-1000 ease-out"></span>
                </div>
                
              </div>
            </div>

            {/* Premium Editorial Grid Counter UI (Bottom Right Corner) */}
            <div className="absolute bottom-10 right-10 z-10 hidden sm:flex items-center gap-4 text-white/40 font-mono text-xs tracking-widest pointer-events-none">
              <span className="text-emerald-400 font-medium">0{index + 1}</span>
              <span className="w-8 h-[1px] bg-white/20"></span>
              <span className="uppercase text-[10px] opacity-0 group-hover:opacity-100 group-hover:text-white transition-all duration-700 transform translate-x-2 group-hover:translate-x-0">
                View Track
              </span>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;