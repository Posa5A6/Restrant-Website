import Hero from '../components/Hero/Hero';
import About from '../components/About/About';
import SpecialDishes from '../components/SpecialDishes/SpecialDishes';
import DiningExperience from '../components/DiningExperience/DiningExperience';
import Chef from '../components/Chef/Chef';
import Gallery from '../components/Gallery/Gallery';
import Testimonials from '../components/Testimonials/Testimonials';
import Reservation from '../components/Reservation/Reservation';
import Contact from '../components/Contact/Contact';

const Home = () => {
  return (
    <>
      <Hero />
      <About />
      <SpecialDishes />
      <DiningExperience />
      <Chef />
      <Gallery />
      <Testimonials />
      <Reservation />
      <Contact />
    </>
  );
};

export default Home;
