import "./App.css";
import Section from "./components/Section";
import Navbar from "./components/Navbar";
import Megafono from "./assets/megafono.svg";
import Carrousel from "./components/Carrousel";
import CardState from "./components/CardsState";
import img1 from "./assets/banner-inside-card-01.png";
import img2 from "./assets/banner-inside-card-02.png";
import img3 from "./assets/banner-inside-card-03.png";
import img4 from "./assets/banner-inside-card-04.png";
import img5 from "./assets/banner-inside-card-05.png";
import img6 from "./assets/banner-inside-card-06.png";

const cardsProperty = [
  {
    title: "Seach engine optimization",
    cta: "Lear more",
    img: img1,
    design: "light",
  },
  {
    title: "Pay-per-click advertising",
    cta: "Lear more",
    img: img2,
    design: "green",
  },
  {
    title: "Social Media Marketing",
    cta: "Lear more",
    img: img3,
    design: "dark",
  },
  {
    title: "Email Marketing",
    cta: "Lear more",
    img: img4,
    design: "light",
  },
  {
    title: "Content Creation",
    cta: "Lear more",
    img: img5,
    design: "green",
  },
  {
    title: "Analytics and Tracking",
    cta: "Lear more",
    img: img6,
    design: "dark",
  },
] as const;

function App() {
  return (
    <div className="flex flex-col content-center p-2 w-[1400px] xl:w-[900px] mx-auto">
      <Navbar />
      <Section>
        <div className="w-[40%] flex flex-col justify-center gap-3">
          <h1 className="text-6xl font-medium leading-tight ">
            Navigating the digital landscape for success
          </h1>
          <span className="text-lg">
            Our digital marketing agency helps businesses grow and succeed
            online through a range of services including SEO, PPC, social media
            marketing, and content creation.
          </span>
          <button className="w-fit bg-zinc-900 text-zinc-300 py-3 px-6 rounded-lg font-light text-base hover:bg-zinc-800 transition duration-150">
            Book a consultation
          </button>
        </div>
        <div className="w-full md:w-1/2 lg:w-2/4 aspect-video overflow-hidde flex items-center justify-center">
          <img className="w-full object-fit" src={Megafono} alt="" />
        </div>
      </Section>
      <Carrousel />
      <Section>
        <div className="flex flex-row items-center gap-10">
          <div className="bg-[#B9FF66] h-full content-center">
            <h2 className="text-2xl font-semibold px-4">Services</h2>
          </div>
          <div className="w-[600px]">
            At our digital marketing agency, we offer a range of services to
            help businesses grow and succeed online. These services include:
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid grid-cols-2 w-full gap-5 max-w-[1380px]">
          {cardsProperty.map((item, index) => (
            <CardState
              key={index}
              title={item.title}
              img={item.img}
              cta={item.cta}
              design={item.design}
            />
          ))}
        </div>
      </Section>
      
      <Section>
        <div>
          
        </div>
      </Section>
    </div>
  );
}

export default App;
