type DestinationCardProps = {
  title: string;
  image: string;
  description: string;
};

const DestinationCard = ({
  title,
  image,
  description,
}: DestinationCardProps) => {
  return (
    <div className="group relative overflow-hidden rounded-[2rem] h-[520px] w-full cursor-pointer bg-surface-strong border border-soft shadow-2xl">
      {/* Background Image */}
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover scale-100 group-hover:scale-105 transition duration-[1.2s] ease-[0.16,1,0.3,1]"
      />

      {/* Luxury Multi-stage Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent opacity-80 group-hover:opacity-90 transition duration-500"></div>
      <div className="absolute inset-0 bg-emerald-950/15 mix-blend-color opacity-0 group-hover:opacity-100 transition duration-700"></div>

      {/* Content */}
      <div className="absolute inset-x-0 bottom-0 p-8 z-10 transform translate-y-2 group-hover:translate-y-0 transition duration-500 ease-[0.16,1,0.3,1]">
        <span className="inline-block w-8 h-[2px] bg-emerald-400 mb-4 transform scale-x-75 origin-left group-hover:scale-x-100 transition duration-500"></span>
        
        <h2 className="text-3xl font-light tracking-tight text-base-color mb-3">
          {title}
        </h2>

        <p className="text-muted-color text-sm font-light leading-relaxed opacity-0 group-hover:opacity-100 transition duration-500 delay-75">
          {description}
        </p>
      </div>
    </div>
  );
};

export default DestinationCard;