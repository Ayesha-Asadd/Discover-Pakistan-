import FadeUp from "../components/FadeUp";
import { Link } from "react-router-dom";

const cultures = [
  {
    title: "Punjabi Culture",
    image: "https://i.pinimg.com/736x/42/91/22/4291220897d1e183145cc467fee9a255.jpg",
    description: "Known for its vibrant seasonal festivals, deeply kinetic music, and legendary hospitality. It reflects a resilient, colorful lifestyle deeply tied to fertile plains and timeless agrarian traditions.",
  },
  {
    title: "Sindhi Culture",
    image: "https://i.pinimg.com/736x/3a/65/1f/3a651f00231f036762c39655b1a18502.jpg",
    description: "Deeply connected to profound Sufi mysticism, legendary hand-blocked Ajrak block printing, and ancient Indus valley heritages. It stands for peace, transcendent spirituality, and subtle art profiles.",
  },
  {
    title: "Pashtun Culture",
    image: "https://i.pinimg.com/736x/a9/df/43/a9df43b056500aa4a016e16e76dc4b9a.jpg",
    description: "An unyielding social fabric built entirely around codes of honor, courage, and unconditional hospitality. The striking steps of the Attan dance remain central to its proud identity.",
  },
  {
    title: "Balochi Culture",
    image: "https://miro.medium.com/v2/resize:fit:1100/format:webp/1*AAWrDGiJhF2tHhxdzoPLfA.jpeg",
    description: "Celebrated for its complex geometric hand embroidery, cinematic folk poetry, and epic desert endurance patterns. It mirrors beautiful simplicity, deep resourcefulness, and tribal pride.",
  },
];

const Culture = () => {
  return (
    <section className="bg-surface py-32 px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-32">
          <FadeUp>
            <p className="uppercase tracking-[0.4em] text-emerald-400 text-xs font-semibold mb-4">
              Societal Tapestry
            </p>
          </FadeUp>
          <FadeUp delay={0.15}>
            <h2 className="text-4xl md:text-6xl font-light tracking-tight text-base-color">
  Cultures of{" "}
  <span className="font-medium text-emerald-500 dark:text-emerald-400 md:bg-clip-text md:text-transparent md:bg-gradient-to-r md:from-emerald-400 md:to-teal-300">
    Pakistan
  </span>
</h2>
          </FadeUp>
          <FadeUp delay={0.3}>
            <p className="text-muted-color max-w-2xl mx-auto mt-6 font-light text-sm md:text-base leading-relaxed">
              A profound convergence of deep historical currents, unique regional aesthetics, 
              and shared human spirit framing a singular national identity.
            </p>
          </FadeUp>
        </div>

        {/* Culture Editorial Blocks */}
        <div className="space-y-40">
          {cultures.map((culture, index) => (
            <div
              key={index}
              className={`flex flex-col lg:flex-row items-center gap-16 lg:gap-24 ${
                index % 2 !== 0 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Premium Image Frame */}
              <div className="w-full lg:flex-1 group">
                <FadeUp>
                  <div className="overflow-hidden rounded-[2.5rem] bg-surface-strong border border-soft aspect-[4/3] lg:aspect-auto lg:h-[540px] relative shadow-2xl">
                    <img
                      src={culture.image}
                      alt={culture.title}
                      className="w-full h-full object-cover scale-100 group-hover:scale-105 transition duration-[1.4s] ease-[0.16,1,0.3,1]"
                    />
                    <div className="absolute inset-0 bg-surface-overlay mix-blend-multiply group-hover:opacity-0 transition duration-700"></div>
                  </div>
                </FadeUp>
              </div>

              {/* Editorial Typography Area */}
              <div className="w-full lg:flex-1 text-left">
                <FadeUp delay={0.2}>
                  <div className="flex items-center gap-4 mb-4">
                    <span className="w-12 h-[1px] bg-emerald-500/50"></span>
                    <p className="uppercase tracking-[0.3em] text-emerald-400 text-xs font-medium">
                      Ancestral Legacy
                    </p>
                  </div>
                </FadeUp>
                
                <FadeUp delay={0.3}>
                  <h3 className="text-3xl md:text-5xl font-light tracking-tight text-base-color mb-6">
                    {culture.title}
                  </h3>
                </FadeUp>

                <FadeUp delay={0.4}>
                  <p className="text-muted-color font-light leading-relaxed text-sm md:text-base max-w-xl mb-10">
                    {culture.description}
                  </p>
                </FadeUp>

                <FadeUp delay={0.5}>
                  <Link
  to={
    culture.title === "Punjabi Culture"
      ? "/punjab"
      : culture.title === "Sindhi Culture"
      ? "/sindh"
      : culture.title === "Pashtun Culture"
      ? "/pashtun"
      : "/baloch"
  }
>
  <button className="relative group overflow-hidden px-8 py-3.5 border border-soft rounded-full text-xs font-semibold tracking-widest uppercase text-base-color transition duration-300">
    
    <span className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.16,1,0.3,1]"></span>

    <span className="relative z-10 group-hover:text-black transition-colors duration-300">
      Learn More
    </span>

  </button>
</Link>
                </FadeUp>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Culture;