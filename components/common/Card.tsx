import Image from "next/image";

export interface CardProps {
  title: string;
  image: string;
  description?: string;
}

const Card: React.FC<CardProps> = ({ title, image, description }) => {
  return (
    <div className="border rounded-lg p-4 shadow">
        <Image src={image} alt={title} width={400} height={500} />

        <h2 className="mt-2 text-lg font-semibold">{title}</h2>

        {description && <p className="mt-1 text-gray-600">{description}</p>}
    </div>
  );
};

export default Card;