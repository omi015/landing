interface CardProps {
  title: string;
  img: string;
  cta: string;
  design: "light" | "green" | "dark";
}

function CardState({ title, img, cta, design }: CardProps) {
  const styles = {
    light: "bg-zinc-100 border-zinc-900",
    green: "bg-[#b9ff66] border-zinc-900",
    dark: "bg-zinc-900 border-zinc-900 text-white",
  };
  const titleStyles = {
    light: "bg-[#b9ff66] text-black",
    green: "bg-white text-black",
    dark: "bg-white text-black",
  };

  return (
    <div className={`p-8 border rounded-2xl w-full ${styles[design]}`}>
      <div className="flex flex-row justify-between">
        <div className="flex flex-col justify-between">
          <div>
            <h3 className={`text-2xl font-medium ${titleStyles[design]}`}>
              {title}
            </h3>
          </div>
          <div>
            <button>{cta}</button>
          </div>
        </div>
        <div>
          <img src={img} alt="" className="w-40 object-contain" />
        </div>
      </div>
    </div>
  );
}
export default CardState;
