import FadeUp from "../components/FadeUp";

const foods = [
  {
    title: "Sajji",
    image:
      "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?q=80&w=1974&auto=format&fit=crop",
  },
  {
    title: "Kaak Bread",
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=1974&auto=format&fit=crop",
  },
  {
    title: "Mutton Rosh",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1974&auto=format&fit=crop",
  },
];

const traditions = [
  "Balochi Embroidery",
  "Traditional Sword Dance",
  "Epic Folk Poetry",
  "Nomadic Desert Lifestyle",
];

const places = [
  {
    title: "Gwadar",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1974&auto=format&fit=crop",
  },
  {
    title: "Hingol National Park",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1974&auto=format&fit=crop",
  },
  {
    title: "Princess Of Hope",
    image:
      "https://images.unsplash.com/photo-1472396961693-142e6e269027?q=80&w=1974&auto=format&fit=crop",
  },
];

const gallery = [
  "https://i.pinimg.com/736x/7f/93/6b/7f936b87cf96ea3d0dc9d6bbf4a3fd97.jpg",
  "https://i.pinimg.com/736x/1f/76/74/1f7674e3553c39b0fa4f2742e19db7ec.jpg",
  "https://i.pinimg.com/736x/52/17/e4/5217e458cd94db7f34bb60ec6f66c739.jpg",
  "https://i.pinimg.com/736x/8e/cc/1b/8ecc1b66d3a69eeb9a73eec8ebac4af8.jpg",
];

const Baloch = () => {
  return (
    <main className="bg-[#05070A] text-white overflow-hidden">

      {/* HERO */}
      <section className="relative h-screen flex items-center justify-center text-center overflow-hidden">

        <img
          src="https://i.pinimg.com/736x/7f/93/6b/7f936b87cf96ea3d0dc9d6bbf4a3fd97.jpg"
          alt="Baloch Culture"
          className="absolute inset-0 w-full h-full object-cover scale-105"
        />

        <div className="absolute inset-0 bg-black/65"></div>

        {/* Ambient Glow */}
        <div className="absolute w-[700px] h-[700px] bg-amber-500/20 blur-[160px] rounded-full animate-pulse"></div>

        <div className="relative z-10 max-w-5xl px-6">

          <FadeUp>
            <p className="uppercase tracking-[0.5em] text-amber-400 text-sm mb-6">
              Desert • Heritage • Resilience
            </p>
          </FadeUp>

          <FadeUp delay={0.2}>
            <h1 className="text-6xl md:text-8xl font-light leading-tight mb-8">
              Balochi
              <span className="block font-semibold text-amber-400">
                Culture
              </span>
            </h1>
          </FadeUp>

          <FadeUp delay={0.4}>
            <p className="max-w-3xl mx-auto text-gray-300 text-lg leading-relaxed">
              A civilization shaped by vast deserts,
              tribal pride, timeless poetry,
              traditional craftsmanship,
              and extraordinary resilience.
            </p>
          </FadeUp>

        </div>

      </section>

      {/* STORY */}
      <section className="py-32 px-8">

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">

          <FadeUp>
            <div>

              <p className="uppercase tracking-[0.4em] text-amber-400 text-xs mb-4">
                Heritage
              </p>

              <h2 className="text-5xl font-light mb-8">
                Spirit Of Balochistan
              </h2>

              <p className="text-gray-400 leading-relaxed text-lg">
                Balochi culture reflects strength,
                endurance, and simplicity.
                From intricate embroidery patterns
                to powerful tribal poetry and music,
                every tradition carries generations
                of identity deeply connected to land,
                desert, and freedom.
              </p>

            </div>
          </FadeUp>

          <FadeUp delay={0.2}>
            <div className="relative">

              <img
                src="https://i.pinimg.com/736x/1f/76/74/1f7674e3553c39b0fa4f2742e19db7ec.jpg"
                alt=""
                className="rounded-[2rem] h-[620px] w-full object-cover"
              />

              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-amber-500/20 blur-[80px] rounded-full"></div>

            </div>
          </FadeUp>

        </div>

      </section>

      {/* FOOD */}
      <section className="py-32 px-8 bg-white/[0.02]">

        <div className="max-w-7xl mx-auto">

          <FadeUp>
            <div className="text-center mb-20">

              <p className="uppercase tracking-[0.4em] text-amber-400 text-xs mb-4">
                Traditional Cuisine
              </p>

              <h2 className="text-5xl font-light">
                Balochi Food
              </h2>

            </div>
          </FadeUp>

          <div className="grid md:grid-cols-3 gap-8">

            {foods.map((food, index) => (
              <FadeUp key={index} delay={index * 0.2}>

                <div className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03]">

                  <div className="h-[420px] overflow-hidden">

                    <img
                      src={food.image}
                      alt={food.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                    />

                  </div>

                  <div className="p-8">
                    <h3 className="text-2xl font-light">
                      {food.title}
                    </h3>
                  </div>

                </div>

              </FadeUp>
            ))}

          </div>

        </div>

      </section>

      {/* TRADITIONS */}
      <section className="py-32 px-8">

        <div className="max-w-5xl mx-auto text-center">

          <FadeUp>
            <p className="uppercase tracking-[0.4em] text-amber-400 text-xs mb-4">
              Traditions
            </p>

            <h2 className="text-5xl font-light mb-20">
              Cultural Identity
            </h2>
          </FadeUp>

          <div className="space-y-8">

            {traditions.map((item, index) => (
              <FadeUp key={index} delay={index * 0.1}>

                <div className="border border-white/10 rounded-full py-6 text-xl font-light bg-white/[0.02] hover:bg-amber-500 hover:text-black transition duration-500">

                  {item}

                </div>

              </FadeUp>
            ))}

          </div>

        </div>

      </section>

      {/* PLACES */}
      <section className="py-32 px-8 bg-white/[0.02]">

        <div className="max-w-7xl mx-auto">

          <FadeUp>
            <div className="text-center mb-20">

              <p className="uppercase tracking-[0.4em] text-amber-400 text-xs mb-4">
                Landscapes
              </p>

              <h2 className="text-5xl font-light">
                Historical Places
              </h2>

            </div>
          </FadeUp>

          <div className="grid lg:grid-cols-3 gap-8">

            {places.map((place, index) => (
              <FadeUp key={index} delay={index * 0.2}>

                <div className="relative overflow-hidden rounded-[2rem] h-[520px] group">

                  <img
                    src={place.image}
                    alt={place.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>

                  <div className="absolute bottom-0 p-8">
                    <h3 className="text-3xl font-light">
                      {place.title}
                    </h3>
                  </div>

                </div>

              </FadeUp>
            ))}

          </div>

        </div>

      </section>

      {/* GALLERY */}
      <section className="py-32 px-8">

        <div className="max-w-7xl mx-auto">

          <FadeUp>
            <div className="text-center mb-20">

              <p className="uppercase tracking-[0.4em] text-amber-400 text-xs mb-4">
                Cinematic Frames
              </p>

              <h2 className="text-5xl font-light">
                Visual Gallery
              </h2>

            </div>
          </FadeUp>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

            {gallery.map((img, index) => (
              <FadeUp key={index} delay={index * 0.1}>

                <div className="overflow-hidden rounded-[2rem] h-[450px] group">

                  <img
                    src={img}
                    alt=""
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                  />

                </div>

              </FadeUp>
            ))}

          </div>

        </div>

      </section>

    </main>
  );
};

export default Baloch;