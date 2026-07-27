import Link from "next/link";

const categories = [
  { name: "Buildings", icon: "🏢", description: "Apartments, offices, skyscrapers" },
  { name: "Bridges", icon: "🌉", description: "Suspension, arch, beam bridges" },
  { name: "Furniture", icon: "🪑", description: "Chairs, tables, cabinets" },
  { name: "Electronics", icon: "📱", description: "Phones, computers, devices" },
  { name: "Shoes", icon: "👟", description: "Sneakers, boots, sandals" },
  { name: "Bottles", icon: "🍶", description: "Plastic, glass, metal containers" },
];

export function CategoryGrid() {
  return (
    <section className="py-16 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-3">
          What would you like to explore?
        </h2>
        <p className="text-center text-muted mb-10">
          Pick a category or upload any photo
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              href="/create"
              className="group flex flex-col items-center gap-3 p-6 bg-surface rounded-2xl border border-border hover:border-primary/30 hover:shadow-lg transition-all hover:-translate-y-1"
            >
              <span className="text-4xl group-hover:scale-110 transition-transform">
                {cat.icon}
              </span>
              <span className="font-semibold text-foreground">{cat.name}</span>
              <span className="text-xs text-muted text-center">{cat.description}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
