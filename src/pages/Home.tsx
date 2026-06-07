import Navbar from "../components/Navbar";
import Hero from "../sections/Hero";
import Culture from "../sections/Culture";
import Cuisine from "../sections/Cuisine";
import History from "../sections/History";
import Geography from "../sections/Geography";
import Gallery from "../sections/Gallery";
import Languages from "../sections/Languages";
import PakistanMap from "../sections/PakistanMap";
import Explore from "../sections/Explore";
import Footer from "../sections/Footer";
const Home = () => {
  return (
    <main>
      <Navbar />
      <Hero />
    <Explore />
      <Culture />
    <Cuisine />
      <History />
      <Geography />
      <Gallery />
      <Languages />
      <PakistanMap />
      <Footer />
    </main>
  );
};

export default Home;