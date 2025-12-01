interface StatCardProps {
  stat: string;
  description: string;
}

export default function StatCard({ stat, description }: StatCardProps) {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-glow glow-hover text-center">
      <div className="text-5xl md:text-6xl font-extrabold text-primary-blue mb-4">
        {stat}
      </div>
      <p className="text-lg text-gray-700 font-medium">
        {description}
      </p>
    </div>
  );
}
