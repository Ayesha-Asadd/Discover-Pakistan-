import FadeUp from "../components/FadeUp";

const foods = [
  {
    title: "Butter Chicken",
    image:
      "https://i.pinimg.com/736x/67/84/9c/67849c3b1be39fbb1512cccc68afe8a3.jpg",
  },
  {
    title: "Sarson Ka Saag",
    image:
      "https://i.pinimg.com/736x/2f/5d/b0/2f5db0c1479eecf004e59128c130bc1c.jpg",
  },
  {
    title: "Lassi",
    image:
      "https://i.pinimg.com/736x/67/82/6a/67826a6ccb7f4488c0fd2880516a51e2.jpg",
  },
];

const festivals = [
  "Basant Festival",
  "Mela Chiraghan",
  "Vaisakhi",
  "Sufi Urs Celebrations",
];

const places = [
  {
    title: "Badshahi Mosque",
    image:
      "https://i.pinimg.com/736x/56/32/f5/5632f5407a9f3342e3390641f54a5809.jpg",
  },
  {
    title: "Lahore Fort",
    image:
      "https://i.pinimg.com/736x/02/05/43/020543ac8d7d2dcbcc3f44fb1b856097.jpg",
  },
  {
    title: "Minar-e-Pakistan",
    image:
      "https://i.pinimg.com/736x/70/74/fe/7074fe102f16d82e651f254791d523fc.jpg",
  },
];

const gallery = [
  "https://i.pinimg.com/736x/90/7a/c0/907ac075bd80c4da264ad4c3f474ca20.jpg",
  "https://i.pinimg.com/1200x/f6/96/30/f6963091dd3262cc182529f65e59559c.jpg",
  "https://i.pinimg.com/1200x/b2/4f/f5/b24ff52c93b226f38b012eacf2af47f7.jpg",
  "https://i.pinimg.com/736x/1b/99/4d/1b994df8c7d02576abea728513901f76.jpg",
];

const Punjab = () => {
  return (
    <main className="bg-[#050816] text-white overflow-hidden" >

      {/* HERO */}
      <section className="relative h-screen flex items-center justify-center text-center overflow-hidden">

        {/* Background */}
        <img
          src="https://i.pinimg.com/736x/42/91/22/4291220897d1e183145cc467fee9a255.jpg"
          alt="Punjab"
          className="absolute inset-0 w-full h-full object-cover scale-105"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Animated Glow */}
        <div className="absolute w-[600px] h-[600px] bg-yellow-500/20 blur-[150px] rounded-full animate-pulse"></div>

        {/* Content */}
        <div className="relative z-10 max-w-5xl px-6">

          <FadeUp>
            <p className="uppercase tracking-[0.5em] text-yellow-400 text-sm mb-6">
              The Land Of Colors & Rhythm
            </p>
          </FadeUp>

          <FadeUp delay={0.2}>
            <h1 className="text-6xl md:text-8xl font-light leading-tight mb-8">
              Punjabi
              <span className="block font-semibold text-yellow-400">
                Culture
              </span>
            </h1>
          </FadeUp>

          <FadeUp delay={0.4}>
            <p className="max-w-3xl mx-auto text-gray-300 text-lg leading-relaxed">
              A timeless civilization filled with music,
              poetry, spirituality, dance, truck art,
              traditional cuisine, and unmatched hospitality.
            </p>
          </FadeUp>

        </div>

      </section>

      {/* STORY SECTION */}
      <section className="py-32 px-8">

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">

          <FadeUp>
            <div>
              <p className="uppercase tracking-[0.4em] text-yellow-400 text-xs mb-4">
                Heritage
              </p>

              <h2 className="text-5xl font-light mb-8">
                Soul Of Punjab
              </h2>

              <p className="text-gray-400 leading-relaxed text-lg">
                Punjab reflects centuries of resilience,
                artistic identity, and spiritual depth.
                From Sufi shrines and bustling bazaars
                to energetic Bhangra dances and colorful
                truck art, Punjab carries an unforgettable
                cultural energy unlike anywhere else.
              </p>
            </div>
          </FadeUp>

          <FadeUp delay={0.2}>
            <div className="relative">

              <img
                src="https://i.pinimg.com/736x/75/a0/4e/75a04ef69946c705fcb17e9dc4878057.jpg"
                alt=""
                className="rounded-[2rem] h-[600px] w-full object-cover"
              />

              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-yellow-500/20 blur-[80px] rounded-full"></div>

            </div>
          </FadeUp>

        </div>

      </section>

      {/* FOOD SECTION */}
      <section className="py-32 px-8 bg-white/[0.02]">

        <div className="max-w-7xl mx-auto">

          <FadeUp>
            <div className="text-center mb-20">

              <p className="uppercase tracking-[0.4em] text-yellow-400 text-xs mb-4">
                Traditional Cuisine
              </p>

              <h2 className="text-5xl font-light">
                Punjabi Food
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

      {/* FESTIVALS */}
      <section className="py-32 px-8">

        <div className="max-w-5xl mx-auto text-center">

          <FadeUp>
            <p className="uppercase tracking-[0.4em] text-yellow-400 text-xs mb-4">
              Celebrations
            </p>

            <h2 className="text-5xl font-light mb-20">
              Festivals Of Punjab
            </h2>
          </FadeUp>

          <div className="space-y-8">

            {festivals.map((festival, index) => (
              <FadeUp key={index} delay={index * 0.1}>

                <div className="border border-white/10 rounded-full py-6 text-xl font-light bg-white/[0.02] hover:bg-yellow-500 hover:text-black transition duration-500">

                  {festival}

                </div>

              </FadeUp>
            ))}

          </div>

        </div>

      </section>

      {/* HISTORICAL PLACES */}
      <section className="py-32 px-8 bg-white/[0.02]">

        <div className="max-w-7xl mx-auto">

          <FadeUp>
            <div className="text-center mb-20">

              <p className="uppercase tracking-[0.4em] text-yellow-400 text-xs mb-4">
                Architecture
              </p>

              <h2 className="text-5xl font-light">
                Historical Places
              </h2>

            </div>
          </FadeUp>

          <div className="grid lg:grid-cols-3 gap-8">

            {places.map((place, index) => (
              <FadeUp key={index} delay={index * 0.2}>

                <div className="relative overflow-hidden rounded-[2rem] h-[500px] group">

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

      {/* CINEMATIC GALLERY */}
      <section className="py-32 px-8">

        <div className="max-w-7xl mx-auto">

          <FadeUp>
            <div className="text-center mb-20">

              <p className="uppercase tracking-[0.4em] text-yellow-400 text-xs mb-4">
                Visual Journey
              </p>

              <h2 className="text-5xl font-light">
                Cinematic Gallery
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

export default Punjab;