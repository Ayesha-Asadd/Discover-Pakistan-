import FadeUp from "../components/FadeUp";

const historyData = [
  {
    year: "2500 BCE",
    title: "Indus Valley Civilization",
    description: "One of humanity's primordial cradles of advanced social progress. Flourishing across modern Pakistan, it established state-of-the-art brick-grid architectures and systematic trans-continental merchant pipelines.",
  },
  {
    year: "1526",
    title: "The Mughal Empire",
    description: "A monumental renaissance period that unified regional art profiles, introducing intricate geometry designs, classic lyric literature, and spectacular architectural structures.",
  },
  {
    year: "1947",
    title: "Independence Day",
    description: "Emergence of Pakistan as a sovereign reality on August 14th, 1947, directed by the rigorous philosophy and foundational visions of Quaid-e-Azam Muhammad Ali Jinnah.",
  },
  {
    year: "Present",
    title: "Modern Frontier",
    description: "A vital, technologically advancing geopolitical matrix that maintains its authentic historical spirit while curating premium sustainable tourism experiences.",
  },
];

const History = () => {
  return (
    <section className="bg-surface py-32 px-8 border-t border-soft">
      <div className="max-w-5xl mx-auto">
        
        {/* Header Area */}
        <div className="text-center mb-32">
          <FadeUp>
            <p className="uppercase tracking-[0.4em] text-emerald-400 text-xs font-semibold mb-4">
              Chronological Epochs
            </p>
          </FadeUp>
          <FadeUp delay={0.15}>
            <h2 className="text-4xl md:text-6xl font-light tracking-tight text-base-color">
              History of <span className="font-medium">Pakistan</span>
            </h2>
          </FadeUp>
          <FadeUp delay={0.3}>
            <p className="text-muted-color max-w-xl mx-auto mt-6 font-light text-sm md:text-base leading-relaxed">
              A journey detailing millenia of geopolitical shifts, great classical empires, and modern state developments.
            </p>
          </FadeUp>
        </div>

        {/* Minimal Timeline Matrix */}
        <div className="relative">
          
          {/* Architectural Axis Line */}
          <div className="absolute left-4 md:left-1/2 top-0 w-[1px] h-full bg-gradient-to-b from-emerald-500/50 via-neutral-800 to-transparent transform md:-translate-x-1/2"></div>

          {/* Timeline Node Map */}
          <div className="space-y-24">
            {historyData.map((item, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row items-start ${
                  index % 2 === 0 ? "md:justify-start" : "md:justify-end"
                }`}
              >
                {/* Structural Card Container */}
                <div className="w-full md:w-[44%] pl-12 md:pl-0">
                  <FadeUp delay={index * 0.1}>
                    <div className="bg-surface-soft border border-soft rounded-[2rem] p-8 md:p-10 shadow-xl backdrop-blur-md hover:border-primary transition duration-500">
                      <span className="text-emerald-400 text-xs font-semibold tracking-[0.25em] uppercase mb-3 block">
                        {item.year}
                      </span>
                      <h3 className="text-2xl font-light tracking-tight text-base-color mb-4">
                        {item.title}
                      </h3>
                      <p className="text-muted-color font-light text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </FadeUp>
                </div>

                {/* Minimalist Central Axis Ring */}
                <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 top-10 w-3 h-3 rounded-full bg-emerald-400 ring-4 ring-[#09090E] shadow-lg shadow-emerald-500/50 z-10"></div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default History;