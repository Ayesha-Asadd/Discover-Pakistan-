import FadeUp from "../components/FadeUp";

const languages = [
  {
    name: "Urdu",
    region: "National Language",
    script: "اردو",
    description: "Serves as the vital link of communication and national solidarity. Renowned for its delicate poetic court styles and rich body of literature.",
  },
  {
    name: "Punjabi",
    region: "Punjab Region",
    script: "پنجابی",
    description: "The most widely spoken regional language, globally iconic due to its deep folk textures, Sufi verses, and immense lyric vitality.",
  },
  {
    name: "Pashto",
    region: "Khyber Pakhtunkhwa",
    script: "پښتو",
    description: "Carries centuries of tribal narrative traditions. It centers on historic oral storytelling patterns, bravery documentation, and strong epic code verses.",
  },
  {
    name: "Sindhi",
    region: "Sindh Province",
    script: "سنڌي",
    description: "An ancient linguistic structure heavily anchored in mystic philosophy. It features beautiful custom alphabets and a profound history of creative literature.",
  },
  {
    name: "Balochi",
    region: "Balochistan Desert",
    script: "بلوچی",
    description: "A proud poetic medium encapsulating rugged nomadic experiences, pastoral lifestyle records, and ancestral codes of honor.",
  },
  {
    name: "Shina",
    region: "Gilgit-Baltistan",
    script: "شینا",
    description: "An isolated mountain dialect mirroring high-altitude geography, rich oral lore, and hidden tribal dynamics of northern communities.",
  },
];

const Languages = () => {
  return (
    <section className="bg-surface py-32 px-8 overflow-hidden border-t border-soft">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Typography Intro */}
        <div className="text-center mb-32">
          <FadeUp>
            <p className="uppercase tracking-[0.4em] text-emerald-400 text-xs font-semibold mb-4">
              Linguistic Heritage
            </p>
          </FadeUp>
          <FadeUp delay={0.15}>
            <h2 className="text-4xl md:text-6xl font-light tracking-tight text-base-color">
              Languages of <span className="font-medium">Pakistan</span>
            </h2>
          </FadeUp>
          <FadeUp delay={0.3}>
            <p className="text-muted-color max-w-2xl mx-auto mt-6 font-light text-sm md:text-base leading-relaxed">
              A diverse linguistic ecosystem mapping the deep identity and cultural preservation of individual provinces.
            </p>
          </FadeUp>
        </div>

        {/* Premium Graphic Matrix Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {languages.map((language, index) => (
            <FadeUp key={index} delay={index * 0.1}>
              <div className="group relative bg-surface-soft backdrop-blur-xl border border-soft rounded-[2.5rem] p-10 overflow-hidden hover:border-primary transition duration-500 h-full flex flex-col justify-between">
                
                {/* Micro Ambient Glow Background Accent */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-1000 bg-gradient-to-br from-emerald-500/[0.03] to-transparent pointer-events-none"></div>

                {/* Typography Wrapper */}
                <div className="relative z-10 w-full">
                  
                  {/* Subtle Typography Script Accent Line */}
                  <div className="flex justify-between items-start mb-10">
                    <div>
                      <h4 className="text-2xl font-light text-base-color mb-1 tracking-tight">
                        {language.name}
                      </h4>
                      <p className="uppercase tracking-[0.2em] text-[10px] text-muted-color font-medium">
                        {language.region}
                      </p>
                    </div>
                    
                    {/* Large Traditional Calligraphy Script Anchor */}
                    <span className="text-4xl font-normal text-emerald-400 opacity-80 group-hover:opacity-100 transition duration-500 font-serif">
                      {language.script}
                    </span>
                  </div>

                  <p className="text-muted-color font-light text-sm leading-relaxed">
                    {language.description}
                  </p>
                </div>

                {/* Interactive Dynamic Baseline Element */}
                <div className="w-8 h-[1px] bg-surface-strong group-hover:w-full group-hover:bg-primary transition-all duration-700 mt-8"></div>
              </div>
            </FadeUp>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Languages;