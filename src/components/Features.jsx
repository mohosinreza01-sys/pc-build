import { ShieldCheck, Truck, Headphones, RefreshCcw, BadgeCheck, Cpu } from "lucide-react";

const features = [
  {
    title: "Official Warranty",
    desc: "All products come with genuine manufacturer warranty in Bangladesh",
    icon: <BadgeCheck size={20} />,
  },
  {
    title: "Fast Delivery",
    desc: "Nationwide delivery within 24–72 hours across Bangladesh",
    icon: <Truck size={20} />,
  },
  {
    title: "Expert Support",
    desc: "Get help from PC building experts anytime you need",
    icon: <Headphones size={20} />,
  },
  {
    title: "Easy Replacement",
    desc: "Hassle-free replacement policy for defective products",
    icon: <RefreshCcw size={20} />,
  },
  {
    title: "Secure Products",
    desc: "100% original components from trusted global brands",
    icon: <ShieldCheck size={20} />,
  },
  {
    title: "Custom PC Build",
    desc: "Build optimized gaming or workstation PCs easily",
    icon: <Cpu size={20} />,
  },
];

export default function FeaturesSection() {
  return (
    <section className="bg-[#f5f3ef] py-16 font-sans">

      <div className="max-w-6xl mx-auto px-6">

        {/* HEADER */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-semibold text-[#2b2521] tracking-tight">
            Why Choose Us
          </h2>
          <p className="text-sm text-[#7a6e63] mt-2">
            Premium service experience for PC builders in Bangladesh
          </p>
        </div>

        {/* GRID */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">

          {features.map((f, i) => (
            <div
              key={i}
              className="group bg-white border border-[#e8e0d8] rounded-2xl p-6 hover:-translate-y-1 hover:shadow-lg transition"
            >

              {/* ICON */}
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#f1ece6] text-[#2b2521] group-hover:bg-[#2b2521] group-hover:text-white transition">
                {f.icon}
              </div>

              {/* TITLE */}
              <h3 className="mt-4 text-[15px] font-medium text-[#2b2521] tracking-tight">
                {f.title}
              </h3>

              {/* DESC */}
              <p className="text-xs text-[#7a6e63] mt-2 leading-relaxed">
                {f.desc}
              </p>

              {/* ACCENT LINE */}
              <div className="mt-4 h-[2px] w-0 bg-[#d6b77a] group-hover:w-full transition-all duration-300"></div>

            </div>
          ))}

        </div>
      </div>

    </section>
  );
}