import FadeUp from "../components/FadeUp";

const foods = [
  {
    title: "Chapli Kebab",
    image:
      "https://images.unsplash.com/photo-1529563021893-cc83c992d75d?q=80&w=1974&auto=format&fit=crop",
  },
  {
    title: "Kabuli Pulao",
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=1974&auto=format&fit=crop",
  },
  {
    title: "Lamb Karahi",
    image:
      "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=1974&auto=format&fit=crop",
  },
];

const traditions = [
  "Attan Traditional Dance",
  "Pashtun Poetry & Rabab Music",
  "Jirga Tribal System",
  "Traditional Hospitality",
];

const places = [
  {
    title: "Khyber Pass",
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1974&auto=format&fit=crop",
  },
  {
    title: "Swat Valley",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1974&auto=format&fit=crop",
  },
  {
    title: "Peshawar",
    image:
      "https://images.unsplash.com/photo-1482192596544-9eb780fc7f66?q=80&w=1974&auto=format&fit=crop",
  },
];

const gallery = [
  "https://i.pinimg.com/736x/a9/df/43/a9df43b056500aa4a016e16e76dc4b9a.jpg",
  "https://i.pinimg.com/736x/7f/68/8d/7f688d2b1f78dc9b0f2f3fd1b0ef82d4.jpg",
  "https://i.pinimg.com/736x/df/73/2f/df732f0dcb4a24b7b40e6b6dbeac89e6.jpg",
  "https://i.pinimg.com/736x/f7/50/17/f75017460e17f9e8d5e42fd6488f1f39.jpg",
];

const Pashtun = () => {
  return (
    <main className="bg-[#04070D] text-white overflow-hidden">

      {/* HERO */}
      <section className="relative h-screen flex items-center justify-center text-center overflow-hidden">

        <img
          src="https://i.pinimg.com/736x/a9/df/43/a9df43b056500aa4a016e16e76dc4b9a.jpg"
          alt="Pashtun Culture"
          className="absolute inset-0 w-full h-full object-cover scale-105"
        />

        <div className="absolute inset-0 bg-black/65"></div>

        {/* Ambient Glow */}
        <div className="absolute w-[700px] h-[700px] bg-orange-500/20 blur-[160px] rounded-full animate-pulse"></div>

        <div className="relative z-10 max-w-5xl px-6">

          <FadeUp>
            <p className="uppercase tracking-[0.5em] text-orange-400 text-sm mb-6">
              Warriors • Mountains • Honor
            </p>
          </FadeUp>

          <FadeUp delay={0.2}>
            <h1 className="text-6xl md:text-8xl font-light leading-tight mb-8">
              Pashtun
              <span className="block font-semibold text-orange-400">
                Culture
              </span>
            </h1>
          </FadeUp>

          <FadeUp delay={0.4}>
            <p className="max-w-3xl mx-auto text-gray-300 text-lg leading-relaxed">
              A proud civilization built on courage,
              hospitality, poetry, music, tribal values,
              and breathtaking mountain traditions.
            </p>
          </FadeUp>

        </div>

      </section>

      {/* STORY */}
      <section className="py-32 px-8">

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">

          <FadeUp>
            <div>

              <p className="uppercase tracking-[0.4em] text-orange-400 text-xs mb-4">
                Legacy
              </p>

              <h2 className="text-5xl font-light mb-8">
                Spirit Of The Mountains
              </h2>

              <p className="text-gray-400 leading-relaxed text-lg">
                Pashtun culture is deeply rooted in
                honor, bravery, loyalty, and respect.
                From the powerful sounds of the Rabab
                to the energetic Attan dance, every
                tradition reflects centuries of identity
                shaped by mountains and tribal unity.
              </p>

            </div>
          </FadeUp>

          <FadeUp delay={0.2}>
            <div className="relative">

              <img
                src="https://i.pinimg.com/736x/7f/68/8d/7f688d2b1f78dc9b0f2f3fd1b0ef82d4.jpg"
                alt=""
                className="rounded-[2rem] h-[620px] w-full object-cover"
              />

              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-orange-500/20 blur-[80px] rounded-full"></div>

            </div>
          </FadeUp>

        </div>

      </section>

      {/* FOOD */}
      <section className="py-32 px-8 bg-white/[0.02]">

        <div className="max-w-7xl mx-auto">

          <FadeUp>
            <div className="text-center mb-20">

              <p className="uppercase tracking-[0.4em] text-orange-400 text-xs mb-4">
                Traditional Cuisine
              </p>

              <h2 className="text-5xl font-light">
                Pashtun Food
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
            <p className="uppercase tracking-[0.4em] text-orange-400 text-xs mb-4">
              Traditions
            </p>

            <h2 className="text-5xl font-light mb-20">
              Cultural Identity
            </h2>
          </FadeUp>

          <div className="space-y-8">

            {traditions.map((item, index) => (
              <FadeUp key={index} delay={index * 0.1}>

                <div className="border border-white/10 rounded-full py-6 text-xl font-light bg-white/[0.02] hover:bg-orange-500 hover:text-black transition duration-500">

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

              <p className="uppercase tracking-[0.4em] text-orange-400 text-xs mb-4">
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

              <p className="uppercase tracking-[0.4em] text-orange-400 text-xs mb-4">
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

export default Pashtun;