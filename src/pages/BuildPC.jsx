import React, { useEffect, useRef, useState } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

import {
    Cpu,
    Monitor,
    HardDrive,
    MemoryStick,
    Power,
    Fan,
    CircuitBoard,
} from "lucide-react";

const BuildPC = () => {
    const pdfRef = useRef();

    const [build, setBuild] = useState({
        cpu: null,
        motherboard: null,
        gpu: null,
        ram: null,
        storage: null,
        monitor: null,
        psu: null,
        cooling: null,
    });

    // 🇧🇩 Bangladeshi style product data
    const components = {
        cpu: [
            {
                name: "AMD Ryzen 7 7700X (8-Core 4.5GHz)",
                price: 320,
                socket: "AM5",
                brand: "AMD",
                stock: 5,
            },
            {
                name: "Intel Core i7-13700K (16-Core 5.4GHz)",
                price: 410,
                socket: "LGA1700",
                brand: "Intel",
                stock: 3,
            },
        ],

        motherboard: [
            {
                name: "ASUS TUF B650-PLUS WiFi (AM5)",
                price: 180,
                socket: "AM5",
                brand: "ASUS",
                stock: 4,
            },
            {
                name: "MSI PRO Z790-A WiFi DDR5",
                price: 250,
                socket: "LGA1700",
                brand: "MSI",
                stock: 2,
            },
        ],

        gpu: [
            {
                name: "MSI RTX 4070 VENTUS 12GB GDDR6X",
                price: 599,
                brand: "MSI",
                vram: "12GB",
                stock: 6,
            },
            {
                name: "ASUS ROG RTX 4080 STRIX 16GB",
                price: 1199,
                brand: "ASUS ROG",
                vram: "16GB",
                stock: 1,
            },
        ],

        ram: [
            {
                name: "Corsair Vengeance 32GB DDR5 6000MHz",
                price: 160,
                brand: "Corsair",
                size: "32GB",
                stock: 10,
            },
            {
                name: "G.Skill Trident Z 64GB DDR5 5600MHz",
                price: 300,
                brand: "G.Skill",
                size: "64GB",
                stock: 4,
            },
        ],

        storage: [
            {
                name: "Samsung 980 Pro 1TB NVMe Gen4 SSD",
                price: 90,
                brand: "Samsung",
                size: "1TB",
                stock: 8,
            },
            {
                name: "WD Blue 2TB HDD",
                price: 160,
                brand: "Western Digital",
                size: "2TB",
                stock: 5,
            },
        ],

        monitor: [
            {
                name: "LG UltraGear 27'' 144Hz IPS Gaming Monitor",
                price: 300,
                brand: "LG",
                size: "27 inch",
                stock: 6,
            },
            {
                name: "Samsung 32'' 4K UHD Monitor",
                price: 500,
                brand: "Samsung",
                size: "32 inch",
                stock: 3,
            },
        ],

        psu: [
            {
                name: "Corsair RM650 650W 80+ Gold",
                price: 90,
                brand: "Corsair",
                watt: "650W",
                stock: 7,
            },
            {
                name: "Cooler Master 750W 80+ Gold",
                price: 120,
                brand: "Cooler Master",
                watt: "750W",
                stock: 4,
            },
        ],

        cooling: [
            {
                name: "DeepCool AK400 Air Cooler",
                price: 40,
                brand: "DeepCool",
                stock: 12,
            },
            {
                name: "NZXT Kraken X63 Liquid Cooler RGB",
                price: 120,
                brand: "NZXT",
                stock: 2,
            },
        ],
    };

    // icons
    const icons = {
        cpu: <Cpu size={18} />,
        motherboard: <CircuitBoard size={18} />,
        gpu: <Cpu size={18} />,
        ram: <MemoryStick size={18} />,
        storage: <HardDrive size={18} />,
        monitor: <Monitor size={18} />,
        psu: <Power size={18} />,
        cooling: <Fan size={18} />,
    };

    const setComponent = (type, item) => {
        setBuild({ ...build, [type]: item });
    };

    // compatibility
    const compatible =
        !build.cpu ||
        !build.motherboard ||
        build.cpu.socket === build.motherboard.socket;

    // total in BDT
    const total = Object.values(build)
        .filter(Boolean)
        .reduce((s, i) => s + i.price, 0);

    // save
    const saveBuild = () => {
        localStorage.setItem("bd-pc-build", JSON.stringify(build));
        alert("Build Saved!");
    };

    // load
    useEffect(() => {
        const saved = localStorage.getItem("bd-pc-build");
        if (saved) setBuild(JSON.parse(saved));
    }, []);

    // PDF export
    const exportPDF = async () => {
        const canvas = await html2canvas(pdfRef.current, {
            scale: 2,
            backgroundColor: "#ffffff",
        });

        const img = canvas.toDataURL("image/png");
        const pdf = new jsPDF("p", "mm", "a4");

        const w = 210;
        const h = (canvas.height * w) / canvas.width;

        pdf.addImage(img, "PNG", 0, 0, w, h);
        pdf.save("pc-build-bd.pdf");
    };

    return (
        <section className="min-h-screen bg-[#f5f3ef] font-serif py-10">

            <div className="max-w-6xl mx-auto px-6">

                {/* HEADER */}
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-semibold text-[#2b2521]">
                        Bangladeshi PC Builder
                    </h1>
                </div>

                {/* ACTIONS */}
                <div className="flex justify-end gap-3 mb-6">
                    <button
                        onClick={saveBuild}
                        className="px-4 py-2 text-sm border rounded-md bg-white hover:bg-[#f1ece6]"
                    >
                        Save
                    </button>

                    <button
                        onClick={exportPDF}
                        className="px-4 py-2 text-sm bg-[#2b2521] text-white rounded-md"
                    >
                        Export PDF
                    </button>
                </div>

                {/* WARNING */}
                {!compatible && (
                    <div className="mb-5 bg-red-50 text-red-600 px-4 py-3 rounded-md text-sm">
                        ⚠ CPU & Motherboard not compatible
                    </div>
                )}

                {/* GRID */}
                <div className="grid md:grid-cols-2 gap-10">

                    {/* LEFT */}
                    <div className="space-y-6 max-h-[85vh] overflow-y-auto pr-2 custom-scroll">

                        {Object.entries(components).map(([type, items]) => (
                            <div
                                key={type}
                                className="bg-white/70 backdrop-blur border border-[#e8e0d8] rounded-2xl p-5"
                            >

                                <h2 className="flex items-center gap-2 text-sm font-medium capitalize mb-4">
                                    {icons[type]}
                                    {type}
                                </h2>

                                <div className="space-y-2">

                                    {items.map((item, i) => {
                                        const selected = build[type]?.name === item.name;

                                        return (
                                            <button
                                                key={i}
                                                onClick={() => setComponent(type, item)}
                                                className={`w-full flex justify-between px-4 py-3 rounded-lg text-sm border transition relative ${selected
                                                        ? "bg-[#2b2521] text-white border-[#2b2521]"
                                                        : "bg-white hover:bg-[#f7f4f0] border-[#e8e0d8]"
                                                    }`}
                                            >
                                                {selected && (
                                                    <span className="absolute left-0 top-0 h-full w-1 bg-[#d6b77a] rounded-l-lg"></span>
                                                )}

                                                <div className="text-left">
                                                    <div>{item.name}</div>

                                                    <div className="text-xs opacity-60 mt-1">
                                                        Brand: {item.brand} • Stock: {item.stock} pcs
                                                    </div>
                                                </div>

                                                <span>৳ {item.price * 110}</span>
                                            </button>
                                        );
                                    })}

                                </div>
                            </div>
                        ))}

                    </div>

                    {/* RIGHT */}
                    <div
                        ref={pdfRef}
                        className="bg-white border border-[#e8e0d8] rounded-2xl p-6 sticky top-10"
                    >

                        <h2 className="text-xl font-medium mb-6">
                            Build Summary
                        </h2>

                        <div className="space-y-3 text-sm">

                            {Object.entries(build).map(([key, value]) => (
                                <div
                                    key={key}
                                    className="flex justify-between border-b pb-2"
                                >
                                    <span className="text-gray-500 capitalize">
                                        {key}
                                    </span>
                                    <span>
                                        {value ? value.name : "—"}
                                    </span>
                                </div>
                            ))}

                        </div>

                        {/* TOTAL */}
                        <div className="mt-6 flex justify-between text-lg font-semibold">
                            <span>Total</span>
                            <span>৳ {total * 110}</span>
                        </div>

                        <button className="w-full mt-6 bg-[#2b2521] text-white py-2.5 rounded-lg">
                            Proceed to Checkout
                        </button>

                    </div>

                </div>
            </div>

            {/* SCROLL STYLE */}
            <style>{`
        .custom-scroll {
          scrollbar-width: thin;
          scrollbar-color: #c7b9a8 transparent;
        }
        .custom-scroll::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scroll::-webkit-scrollbar-thumb {
          background: #c7b9a8;
          border-radius: 10px;
        }
      `}</style>

        </section>
    );
};

export default BuildPC;