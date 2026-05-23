import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Rakib Hasan",
    role: "Gaming Enthusiast",
    review:
      "Build quality is amazing. I built my Ryzen gaming PC here and everything was perfectly compatible. Highly recommended!",
    rating: 5,
  },
  {
    name: "Nusrat Jahan",
    role: "Content Creator",
    review:
      "Very premium service. I got my workstation PC within budget and performance is outstanding for editing.",
    rating: 5,
  },
  {
    name: "Tanvir Ahmed",
    role: "Software Engineer",
    review:
      "Best PC builder platform in Bangladesh. Clean UI, easy selection, and fast delivery service.",
    rating: 4,
  },
];

export default function Testimonials() {
  return (
    <section className="bg-[#f7f3ec] py-16 font-serif">

      <div className="max-w-6xl mx-auto px-6">

        {/* HEADER */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-semibold text-[#2f2924] tracking-tight">
            What Customers Say
          </h2>
          <p className="text-sm text-[#6a5f55] mt-2">
            Real feedback from PC builders across Bangladesh
          </p>
        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-3 gap-6">

          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-white border border-[#e8e0d8] rounded-2xl p-6 hover:-translate-y-1 hover:shadow-lg transition"
            >

              {/* STARS */}
              <div className="flex gap-1 mb-4 text-[#d6b77a]">
                {Array.from({ length: t.rating }).map((_, idx) => (
                  <Star key={idx} size={16} fill="#d6b77a" />
                ))}
              </div>

              {/* REVIEW */}
              <p className="text-sm text-[#6a5f55] leading-6">
                "{t.review}"
              </p>

              {/* USER */}
              <div className="mt-6 border-t pt-4 border-[#f0e6d8]">
                <p className="text-[#2f2924] font-medium text-sm">
                  {t.name}
                </p>
                <p className="text-xs text-[#7a6e63]">
                  {t.role}
                </p>
              </div>

              {/* ACCENT LINE */}
              <div className="mt-4 h-[2px] w-0 bg-[#d6b77a] group-hover:w-full transition-all duration-300"></div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}