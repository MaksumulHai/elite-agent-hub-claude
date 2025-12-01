import { Link } from 'react-router-dom';

interface PricingCardProps {
  name: string;
  monthlyPrice: number;
  yearlyPrice: number;
  isYearly: boolean;
  features: string[];
  highlighted?: boolean;
}

export default function PricingCard({
  name,
  monthlyPrice,
  yearlyPrice,
  isYearly,
  features,
  highlighted = false,
}: PricingCardProps) {
  const price = isYearly ? yearlyPrice : monthlyPrice;
  const period = isYearly ? 'year' : 'month';
  const monthlySavings = isYearly ? Math.round((monthlyPrice * 12 - yearlyPrice) / 12) : 0;

  return (
    <div
      className={`bg-white rounded-2xl p-8 ${
        highlighted
          ? 'ring-4 ring-neon-blue shadow-glow-strong scale-105'
          : 'shadow-glow glow-hover'
      } transition-all duration-300`}
    >
      {highlighted && (
        <div className="bg-neon-blue text-primary-navy text-center py-2 px-4 rounded-lg font-bold mb-4">
          MOST POPULAR
        </div>
      )}

      <h3 className="text-3xl font-bold text-primary-navy mb-2">{name}</h3>

      <div className="mb-6">
        <div className="flex items-baseline gap-2">
          <span className="text-5xl font-extrabold text-primary-blue">
            ${price}
          </span>
          <span className="text-gray-600">/ {period}</span>
        </div>
        {isYearly && monthlySavings > 0 && (
          <p className="text-green-600 font-semibold mt-2">
            Save ${monthlySavings}/month
          </p>
        )}
      </div>

      <ul className="space-y-4 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3">
            <svg
              className="w-6 h-6 text-neon-blue flex-shrink-0 mt-1"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-gray-700">{feature}</span>
          </li>
        ))}
      </ul>

      <Link
        to="/book-demo"
        className={`block text-center py-4 px-6 rounded-xl font-bold text-lg transition-all duration-300 ${
          highlighted
            ? 'bg-primary-blue text-white hover:shadow-glow-strong hover:scale-105'
            : 'bg-cta-gold text-primary-navy hover:shadow-glow-strong hover:scale-105'
        }`}
      >
        Get Started
      </Link>
    </div>
  );
}
