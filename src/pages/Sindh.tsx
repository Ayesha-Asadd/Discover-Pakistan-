import FadeUp from "../components/FadeUp";

const foods = [
  {
    title: "Sindhi Biryani",
    image:
      "https://i.pinimg.com/736x/75/9d/0b/759d0b4ea6c9ccf1a9c51dbfce1fd9b7.jpg",
  },
  {
    title: "Sai Bhaji",
    image:
      "https://i.pinimg.com/736x/8c/e0/47/8ce047b94ff1a7e7a4cb7bbd7c6fa2f7.jpg",
  },
  {
    title: "Sindhi Karhi",
    image:
      "https://i.pinimg.com/736x/43/2c/8e/432c8e1f4dce7a7d49dbba1b6d2f6c2b.jpg",
  },
];

const traditions = [
  "Ajrak & Sindhi Topi",
  "Sufi Music Traditions",
  "Handcrafted Embroidery",
  "Indus Valley Heritage",
];

const places = [
  {
    title: "Mohenjo-Daro",
    image:
      "https://i.pinimg.com/736x/4e/0b/9f/4e0b9f8960df4fbc8fd7a7d52a53e37f.jpg",
  },
  {
    title: "Makli Necropolis",
    image:
      "https://i.pinimg.com/736x/28/f2/0d/28f20d96f4cc0ebcb3f0f3fef89ebf58.jpg",
  },
  {
    title: "Shah Jahan Mosque",
    image:
      "https://i.pinimg.com/736x/91/34/43/9134438f493d5eb0d4a9e1fc5c5d0f8d.jpg",
  },
];

const gallery = [
  "https://i.pinimg.com/736x/89/43/4e/89434eab22f7d6cf0cdb7a2c981ec5fd.jpg",
  "https://i.pinimg.com/736x/cf/1d/17/cf1d17d95d9cf7e2a8f964c8f5cf95f0.jpg",
  "https://i.pinimg.com/736x/43/63/35/436335ef6db49d0d5dbaf7fd6796c2f5.jpg",
  "https://i.pinimg.com/736x/5a/e1/e2/5ae1e2f0bc18d7597d06fd21f4e38f6d.jpg",
];

const Sindh = () => {
  return (
    <main className="bg-[#05070A] text-white overflow-hidden">

      {/* HERO */}
      <section className="relative h-screen flex items-center justify-center text-center overflow-hidden">

        <img
          src="https://i.pinimg.com/736x/89/43/4e/89434eab22f7d6cf0cdb7a2c981ec5fd.jpg"
          alt="Sindh Culture"
          className="absolute inset-0 w-full h-full object-cover scale-105"
        />

        <div className="absolute inset-0 bg-black/65"></div>

        {/* Ambient Glow */}
        <div className="absolute w-[700px] h-[700px] bg-orange-500/20 blur-[160px] rounded-full animate-pulse"></div>

        <div className="relative z-10 max-w-5xl px-6">

          <FadeUp>
            <p className="uppercase tracking-[0.5em] text-orange-400 text-sm mb-6">
              Sufism • Heritage • Civilization
            </p>
          </FadeUp>

          <FadeUp delay={0.2}>
            <h1 className="text-6xl md:text-8xl font-light leading-tight mb-8">
              Sindhi
              <span className="block font-semibold text-orange-400">
                Culture
              </span>
            </h1>
          </FadeUp>

          <FadeUp delay={0.4}>
            <p className="max-w-3xl mx-auto text-gray-300 text-lg leading-relaxed">
              A timeless civilization shaped by the mighty Indus River,
              Sufi spirituality, ancient heritage,
              colorful traditions, and centuries of artistic brilliance.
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
                Heritage
              </p>

              <h2 className="text-5xl font-light mb-8">
                Soul Of Sindh
              </h2>

              <p className="text-gray-400 leading-relaxed text-lg">
                Sindhi culture reflects spirituality,
                peace, craftsmanship, and profound history.
                From Ajrak textiles and Sufi poetry
                to ancient Indus Valley civilizations,
                every tradition carries centuries
                of artistic and cultural identity.
              </p>

            </div>
          </FadeUp>

          <FadeUp delay={0.2}>
            <div className="relative">

              <img
                src="https://i.pinimg.com/736x/cf/1d/17/cf1d17d95d9cf7e2a8f964c8f5cf95f0.jpg"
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
                Sindhi Food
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
                Ancient Heritage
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

export default Sindh;