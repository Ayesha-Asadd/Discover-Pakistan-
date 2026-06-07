import DestinationCard from "../components/DestinationCard";
import FadeUp from "../components/FadeUp";

const destinations = [
  {
    title: "Hunza Valley",
    image: "https://ichef.bbci.co.uk/images/ic/480xn/p0lkwyw2.jpg.webp",
    description: "Breathtaking mountains, peaceful valleys, and crystal-clear lakes.",
  },
  {
    title: "Skardu",
    image: "https://traveltucker.com/wp-content/uploads/2023/10/Skardu.jpg",
    description: "A paradise surrounded by majestic peaks and glaciers.",
  },
  {
    title: "Lahore",
    image: "https://admin.umt.edu.pk/Media/Site/oin/FileManager/2021/lahore/lahore%20fort.jpg",
    description: "The cultural heart of Pakistan rich with Mughal history.",
  },
  {
    title: "Islamabad",
    image: "https://upload.wikimedia.org/wikipedia/commons/e/eb/Faisal_Mosque%2C_Islamabad_III.jpg",
    description: "Pakistan’s capital known for greenery and scenic beauty.",
  },
  {
    title: "Karachi",
    image: "https://cdn.britannica.com/85/128585-050-5A1BDD02/Karachi-Pakistan.jpg",
    description: "Pakistan’s economic hub famous for beaches and nightlife.",
  },
  {
    title: "Faisalabad",
    image: "https://pakgeography.com/wp-content/uploads/2026/02/Faisalabad-city.webp",
    description: "Known as the Manchester of Pakistan for textile industries.",
  },
  {
    title: "Peshawar",
    image: "https://www.laurewanders.com/wp-content/uploads/2024/09/Places-to-visit-in-Peshawar-04-1.jpg",
    description: "One of South Asia’s oldest cities rich in Pashtun culture.",
  },
];

const Explore = () => {
  return (
<section
  id="tourism" className="bg-slate-950 py-28 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Modern Section Header */}
        <div className="mb-20">
          <FadeUp>
            <p className="uppercase tracking-[0.3em] text-emerald-400 text-xs font-semibold mb-3">
              Curated Escapes
            </p>
          </FadeUp>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <FadeUp delay={0.1}>
              <h2 className="text-4xl md:text-6xl font-light tracking-tight text-base-color">
                Explore <span className="font-medium">Pakistan</span>
              </h2>
            </FadeUp>
            <FadeUp delay={0.2}>
              <p className="text-muted-color max-w-xl font-light text-sm md:text-base leading-relaxed">
                Discover breathtaking valleys, historical cities, majestic mountain ridges, 
                and unforgettable geographic wonders spread across the provinces.
              </p>
            </FadeUp>
          </div>
        </div>

        {/* Horizontal Slider Area with Hidden Scrollbars */}
        <FadeUp delay={0.3}>
          <div className="flex gap-8 overflow-x-auto snap-x snap-mandatory pb-8 scrollbar-none [-ms-overflow-style:none] [scrollbar-width:none]">
            {destinations.map((item, index) => (
              <div
                key={index}
                className="w-[300px] md:w-[400px] flex-shrink-0 snap-center"
              >
                <DestinationCard
                  title={item.title}
                  image={item.image}
                  description={item.description}
                />
              </div>
            ))}
          </div>
        </FadeUp>

      </div>
    </section>
  );
};

export default Explore;