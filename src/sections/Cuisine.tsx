import FadeUp from "../components/FadeUp";

const cuisines = [
  {
    region: "Punjab & Sindh",
    image: "https://i.pinimg.com/1200x/6c/c8/df/6cc8df5b94abd88a4c3e4e0a3a7f77e4.jpg",
    description: "Spicy, rich curries alongside centuries of deep clay tandoori cooking traditions. Famous for complex aromatics and textures.",
    dishes: ["Sindhi Biryani", "Sarson ka Saag", "Butter Chicken", "Tandoori Naan"],
  },
  {
    region: "Khyber Pakhtunkhwa",
    image: "https://i.pinimg.com/736x/07/6d/e3/076de3a23dfd0b900b211dbb3359d4f5.jpg",
    description: "Deeply influenced by Central Asian heritage with meat-focused recipes and lightly-seasoned rice plates.",
    dishes: ["Chapli Kebab", "Kabuli Pulao", "Chicken Tikka", "Lamb Karahi"],
  },
  {
    region: "Balochistan & Gilgit-Baltistan",
    image: "https://i.pinimg.com/736x/78/b2/63/78b263372b25f744abd5d5f119f63ecb.jpg",
    description: "Hearty, unrefined culinary formulas that showcase the natural purity of organic, wood-fired meats.",
    dishes: ["Sajji", "Mantu", "Yak Meat Dishes", "Traditional Breads"],
  },
];

const SignatureCuisine = () => {
  return (
    <section className="bg-surface py-32 px-8 border-t border-soft">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Block */}
        <div className="text-center mb-28">
          <FadeUp>
            <p className="uppercase tracking-[0.4em] text-emerald-400 text-xs font-semibold mb-4">
              Gastronomic Heritage
            </p>
          </FadeUp>
          <FadeUp delay={0.15}>
            <h2 className="text-4xl md:text-6xl font-light tracking-tight text-base-color">
              Pakistani <span className="font-medium">Cuisine</span>
            </h2>
          </FadeUp>
          <FadeUp delay={0.3}>
            <p className="text-muted-color max-w-2xl mx-auto mt-6 font-light text-sm md:text-base leading-relaxed">
              Reflecting thousands of years of regional convergence, rare spices, 
              and masterful heat-control. Every culture adds its unique imprint.
            </p>
          </FadeUp>
        </div>

        {/* Region Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-36">
          {cuisines.map((item, index) => (
            <FadeUp key={index} delay={index * 0.15}>
              <div className="group bg-surface-soft border border-soft rounded-[2.5rem] overflow-hidden hover:border-primary transition duration-500 h-full flex flex-col">
                <div className="overflow-hidden h-[260px] relative">
                  <img
                    src={item.image}
                    alt={item.region}
                    className="w-full h-full object-cover scale-100 group-hover:scale-105 transition duration-[1.2s] ease-[0.16,1,0.3,1]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 to-transparent opacity-60"></div>
                </div>

                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="text-2xl font-light text-base-color mb-4 tracking-tight">
                    {item.region}
                  </h3>
                  <p className="text-muted-color font-light text-sm leading-relaxed mb-8 flex-grow">
                    {item.description}
                  </p>
                  
                  {/* Subtle Pills */}
                  <div className="flex flex-wrap gap-2">
                    {item.dishes.map((dish, i) => (
                      <span
                        key={i}
                        className="px-3 py-1.5 rounded-full bg-surface-strong text-muted-color border border-soft text-xs font-light tracking-wide"
                      >
                        {dish}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>

        {/* Signature Dishes Spotlight Section */}
        <div className="border-t border-soft pt-32">
          <div className="text-center mb-20">
            <FadeUp>
              <p className="uppercase tracking-[0.3em] text-primary text-xs font-semibold mb-4">
                Traditional Favorites
              </p>
            </FadeUp>
            <FadeUp delay={0.15}>
              <h3 className="text-4xl md:text-5xl font-light text-base-color tracking-tight">
                Signature <span className="font-medium">Masterpieces</span>
              </h3>
            </FadeUp>
          </div>

          {/* Premium Cards Carousel Section */}
          <FadeUp delay={0.3}>
            <div className="flex gap-8 overflow-x-auto snap-x snap-mandatory pb-6 scrollbar-none [-ms-overflow-style:none] [scrollbar-width:none]">
              
              {/* Card 1 */}
              <div className="relative w-[340px] h-[480px] rounded-[2.5rem] overflow-hidden shrink-0 snap-center group border border-soft bg-surface-strong">
                <img
                  src="https://i.pinimg.com/1200x/0f/a6/8f/0fa68f1b3602f6e1b4955f9b2daa0065.jpg"
                  alt="Nihari"
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition duration-[1s]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
                <div className="absolute inset-x-0 bottom-0 p-8 z-10">
                  <span className="text-primary text-[10px] font-semibold uppercase tracking-[0.3em] mb-2 block">National Cult Classic</span>
                  <h4 className="text-3xl font-light text-base-color mb-3 tracking-tight">Nihari</h4>
                  <p className="text-muted-color text-xs font-light leading-relaxed">A velvet, velvet slow-cooked aromatic shank broth thick with rich bone marrow essence.</p>
                </div>
              </div>

              {/* Card 2 */}
              <div className="relative w-[340px] h-[480px] rounded-[2.5rem] overflow-hidden shrink-0 snap-center group border border-soft bg-surface-strong">
                <img
                  src="https://i.pinimg.com/736x/57/58/8b/57588b32c55b721df9710bfe1093fe1f.jpg"
                  alt="Biryani"
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition duration-[1s]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
                <div className="absolute inset-x-0 bottom-0 p-8 z-10">
                  <span className="text-primary text-[10px] font-semibold uppercase tracking-[0.3em] mb-2 block">The Royal Basmati</span>
                  <h4 className="text-3xl font-light text-base-color mb-3 tracking-tight">Biryani</h4>
                  <p className="text-muted-color text-xs font-light leading-relaxed">Aged long-grain rice layered beautifully with intensely spiced saffron-infused meat masalas.</p>
                </div>
              </div>

              {/* Card 3 */}
              <div className="relative w-[340px] h-[480px] rounded-[2.5rem] overflow-hidden shrink-0 snap-center group border border-soft bg-surface-strong">
                <img
                  src="https://i.pinimg.com/1200x/b6/99/40/b69940a70be9c033f9a492e724738638.jpg"
                  alt="Halwa Poori"
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition duration-[1s]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
                <div className="absolute inset-x-0 bottom-0 p-8 z-10">
                  <span className="text-primary text-[10px] font-semibold uppercase tracking-[0.3em] mb-2 block">Sunday Ritual</span>
                  <h4 className="text-3xl font-light text-base-color mb-3 tracking-tight">Halwa Poori</h4>
                  <p className="text-muted-color text-xs font-light leading-relaxed">Puffed, golden fried flatbread balanced alongside rich hot sweet semolina and spicy chickpea reduction.</p>
                </div>
              </div>

              {/* Card 4 */}
              <div className="relative w-[340px] h-[480px] rounded-[2.5rem] overflow-hidden shrink-0 snap-center group border border-soft bg-surface-strong">
                <img
                  src="https://sinfullyspicy.com/wp-content/uploads/2014/10/1-4.jpg"
                  alt="Jalebi"
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition duration-[1s]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
                <div className="absolute inset-x-0 bottom-0 p-8 z-10">
                  <span className="text-primary text-[10px] font-semibold uppercase tracking-[0.3em] mb-2 block">Confection Perfection</span>
                  <h4 className="text-3xl font-light text-base-color mb-3 tracking-tight">Jalebi</h4>
                  <p className="text-muted-color text-xs font-light leading-relaxed">Crispy crystalline pretzel rings, deeply fried and soaked entirely in clean hot cardamom sugar syrups.</p>
                </div>
              </div>

            </div>
          </FadeUp>
        </div>

      </div>
    </section>
  );
};

export default SignatureCuisine;