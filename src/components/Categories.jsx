import {
    Cpu,
    Monitor,
    HardDrive,
    MemoryStick,
    CircuitBoard,
    Fan,
    Power,
    Gamepad2,
} from "lucide-react";

const categories = [
    { name: "Processor", icon: <Cpu />, count: "120+ Products" },
    { name: "Motherboard", icon: <CircuitBoard />, count: "80+ Products" },
    { name: "Graphics Card", icon: <Gamepad2 />, count: "60+ Products" },
    { name: "RAM", icon: <MemoryStick />, count: "100+ Products" },
    { name: "Storage", icon: <HardDrive />, count: "90+ Products" },
    { name: "Monitor", icon: <Monitor />, count: "70+ Products" },
    { name: "Power Supply", icon: <Power />, count: "50+ Products" },
    { name: "Cooling", icon: <Fan />, count: "40+ Products" },
];

export default function CategorySection() {
    return (
        <section className="bg-[#f5f3ef] py-14 font-serif">

            <div className="max-w-6xl mx-auto px-6">

                {/* TITLE */}
                <div className="text-center mb-10">
                    <h2 className="text-3xl font-semibold text-[#2b2521]">
                        Shop by Category
                    </h2>
                    <p className="text-[#7a6e63] text-sm mt-2">
                        Premium PC Components Collection
                    </p>
                </div>

                {/* GRID */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

                    {categories.map((cat, i) => (
                        <div
                            key={i}
                            className="group bg-white border border-[#e8e0d8] rounded-2xl p-5 cursor-pointer transition hover:-translate-y-1 hover:shadow-md"
                        >

                            {/* ICON BOX */}
                            <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#f1ece6] text-[#2b2521] group-hover:bg-[#2b2521] group-hover:text-white transition">
                                {cat.icon}
                            </div>

                            {/* TEXT */}
                            <h3 className="mt-4 font-medium text-[#2b2521]">
                                {cat.name}
                            </h3>

                            <p className="text-xs text-[#7a6e63] mt-1">
                                {cat.count}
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