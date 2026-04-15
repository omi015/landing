import logo from "../assets/Logo.svg";

const nav = ["About us", "Services", "Use Cases", "Pricing", "Blog"];

function Navbar() {
  return (
    <header>
      <div className="flex flex-row justify-between py-10">
        <div>
          <img src={logo} alt="" className="w-40" />
        </div>
        <div>
          <li className="flex list-none gap-5">
            {nav.map((item, index) => (
              <ul key={index}>
                <a href={`#${item.toLowerCase().replace(/\s+/g, "")}`}>
                  {item}
                </a>
              </ul>
            ))}
          </li>
        </div>
      </div>
    </header>
  );
}
export default Navbar;
