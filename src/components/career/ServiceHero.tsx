// components/career/ServiceHero.tsx
interface Props {
  title: string;
  subtitle: string;
}

const ServiceHero = ({ title, subtitle }: Props) => {
  return (
    <div className="mb-12 text-center">
      <h1 className="text-3xl sm:text-4xl font-bold mb-3">{title}</h1>
      <p className="text-muted max-w-2xl mx-auto">{subtitle}</p>
    </div>
  );
};

export default ServiceHero;
