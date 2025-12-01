import { Link } from 'react-router-dom';

interface CtaBandProps {
  title: string;
  subtitle?: string;
  buttonText: string;
  buttonLink: string;
  variant?: 'blue' | 'gold';
}

export default function CtaBand({
  title,
  subtitle,
  buttonText,
  buttonLink,
  variant = 'blue',
}: CtaBandProps) {
  return (
    <section
      className={`py-20 ${
        variant === 'blue' ? 'bg-primary-blue' : 'bg-primary-navy'
      } text-white`}
    >
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">{title}</h2>
        {subtitle && (
          <p className="text-xl md:text-2xl mb-8 text-gray-200">{subtitle}</p>
        )}
        <Link
          to={buttonLink}
          className="inline-block bg-cta-gold text-primary-navy px-10 py-5 rounded-xl font-bold text-xl hover:shadow-glow-strong hover:scale-110 transition-all duration-300"
        >
          {buttonText}
        </Link>
      </div>
    </section>
  );
}
