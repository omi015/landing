import logo1 from "../assets/logo-01.png";
import logo2 from "../assets/logo-02.png";
import logo3 from "../assets/logo-03.png";
import logo4 from "../assets/logo-04.png";
import logo5 from "../assets/logo-05.png";
import logo6 from "../assets/logo-06.png";


function Carrousel() {
  const marcas = [logo1, logo2, logo3, logo4, logo5, logo6];
  return (
    <div className="flex justify-between overflow-x-auto ">
      {marcas.map((logo, index) => (
        <img
          key={index}
          src={logo}
          alt=""
          className="h-12 w-auto object-contain flex shrink-0 grayscale "
        />
      ))}
    </div>
  );
}
export default Carrousel;
