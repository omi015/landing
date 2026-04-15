import "./App.css";
import Section from "./components/Section";
import Navbar from "./components/Navbar";
import Megafono from "./assets/megafono.svg";
import Carrousel from "./components/Carrousel";
import CardState from "./components/CardsState";

function App() {
  return (
    <div className="flex flex-col content-center p-2 w-[1400px] mx-auto">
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
        <div className="w-[60%] flex items-center justify-center">
          <img className="" src={Megafono} alt="" />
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
          <CardState />
      </Section>
    </div>
  );
}

export default App;
