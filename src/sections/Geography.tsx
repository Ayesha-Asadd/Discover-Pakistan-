const geographyData = [
  {
    title: "Northern Mountains",
    image: "https://tourstopakistan.com/wp-content/uploads/2022/03/pak174-Fairy_Meadows_and_the_view_of_Nanga_Parbat.jpg",
    description: "Pakistan is home to some of the world’s highest mountain ranges including the Himalayas, Karakoram, and Hindu Kush.",
  },
  {
    title: "Indus River",
    image: "https://i.pinimg.com/1200x/46/e7/5f/46e75f21760231706c3671acb4366dc9.jpg",
    description: "The Indus River is the lifeline of Pakistan, supporting agriculture, civilization, and economic activity across the country.",
  },
  {
    title: "Thar Desert",
    image: "https://i.pinimg.com/1200x/ae/1b/84/ae1b84751496555bf2de4a7d6559dae9.jpg",
    description: "Located in Sindh, the Thar Desert is known for its golden landscapes, culture, and resilient communities.",
  },
  {
    title: "Green Valleys",
    image: "https://i.pinimg.com/736x/a6/bf/f9/a6bff989ddc0cd626157091984545f10.jpg",
    description: "Valleys like Swat, Hunza, and Naran attract tourists from around the world because of their natural beauty.",
  },
];

const facts = [
  {
    number: "240M+",
    label: "Population",
  },
  {
    number: "4",
    label: "Provinces",
  },
  {
    number: "70+",
    label: "Languages",
  },
  {
    number: "K2",
    label: "Highest Peak",
  },
  {
    number: "881,913",
    label: "Area (km²)",
  },
  {
    number: "Urdu",
    label: "National Language",
  },
];

const Geography = () => {
  return (
    <section className="bg-surface py-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* Section Main Heading */}
        <div className="text-center mb-28">
          <p className="uppercase tracking-[0.4em] text-green-400 text-xs font-semibold mb-4">
            Geography & Facts
          </p>
          <h2 className="text-4xl md:text-6xl font-light tracking-tight text-base-color">
            Landscapes of <span className="font-medium">Pakistan</span>
          </h2>
          <p className="text-muted-color max-w-3xl mx-auto mt-6 font-light text-sm md:text-base leading-relaxed">
            From towering mountains to fertile rivers and deserts,
            Pakistan features one of the most diverse landscapes in Asia.
          </p>
        </div>

        {/* Geography Editorial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-36">
          {geographyData.map((item, index) => (
            <div
              key={index}
              className="group relative h-[480px] overflow-hidden rounded-[2.5rem] shadow-xl hover:shadow-2xl transition-all duration-700 border border-soft"
            >
              {/* Image Layer with Zoom */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover scale-100 group-hover:scale-105 transition duration-[1.4s] ease-[0.16,1,0.3,1]"
              />

              {/* Dynamic Gradient Mask overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-500 group-hover:opacity-90"></div>

              {/* Text Layer protected inside premium blurred card blocks */}
              <div className="absolute bottom-0 left-0 w-full p-8 sm:p-10 z-10">
                <div className="backdrop-blur-md bg-black/20 dark:bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 transform translate-y-2 group-hover:translate-y-0 transition duration-500 ease-[0.16,1,0.3,1]">
                  <h3 className="text-2xl sm:text-3xl font-light tracking-tight text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="text-white/70 font-light text-xs sm:text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Insights Section Divider */}
        <div className="border-t border-soft/60 my-24 max-w-3xl mx-auto"></div>

        {/* Facts Section */}
        <div>
          <div className="text-center mb-20">
            <p className="uppercase tracking-[0.4em] text-green-400 text-xs font-semibold mb-4">
              National Insights
            </p>
            <h3 className="text-3xl md:text-5xl font-light tracking-tight text-base-color">
              Pakistan in Numbers
            </h3>
          </div>

          {/* Premium Interactive Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {facts.map((fact, index) => (
              <div
                key={index}
                className="bg-surface-soft border border-soft rounded-[2rem] p-10 text-center transition-all duration-500 hover:-translate-y-1 hover:border-primary hover:shadow-lg flex flex-col justify-center items-center group"
              >
                <h4 className="text-4xl md:text-5xl font-extralight text-primary mb-4 tracking-tight group-hover:scale-105 transition-transform duration-500">
                  {fact.number}
                </h4>
                <div className="w-8 h-[1px] bg-soft group-hover:w-16 transition-all duration-500 mb-4"></div>
                <p className="text-muted-color text-sm uppercase tracking-widest font-medium">
                  {fact.label}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Geography;