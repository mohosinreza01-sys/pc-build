import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function ContactSection() {
    return (
        <section className="bg-[#f7f3ec] py-16 font-serif">

            <div className="max-w-6xl mx-auto px-6">

                {/* HEADER */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-semibold text-[#2f2924]">
                        Contact Us
                    </h2>
                    <p className="text-sm text-[#6a5f55] mt-2">
                        We’re here to help you build your perfect PC
                    </p>
                </div>

                {/* GRID */}
                <div className="grid md:grid-cols-2 gap-10">

                    {/* LEFT INFO */}
                    <div className="space-y-5">

                        <div className="bg-white border border-[#e8e0d8] rounded-2xl p-5">
                            <div className="flex items-center gap-3">
                                <Phone className="text-[#2f2924]" size={18} />
                                <div>
                                    <p className="text-sm text-[#2f2924] font-medium">
                                        Phone
                                    </p>
                                    <p className="text-xs text-[#6a5f55]">
                                        +880 1XXX-XXXXXX
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white border border-[#e8e0d8] rounded-2xl p-5">
                            <div className="flex items-center gap-3">
                                <Mail className="text-[#2f2924]" size={18} />
                                <div>
                                    <p className="text-sm text-[#2f2924] font-medium">
                                        Email
                                    </p>
                                    <p className="text-xs text-[#6a5f55]">
                                        support@yourpcstore.com
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white border border-[#e8e0d8] rounded-2xl p-5">
                            <div className="flex items-center gap-3">
                                <MapPin className="text-[#2f2924]" size={18} />
                                <div>
                                    <p className="text-sm text-[#2f2924] font-medium">
                                        Location
                                    </p>
                                    <p className="text-xs text-[#6a5f55]">
                                        Mymensingh, Bangladesh
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white border border-[#e8e0d8] rounded-2xl p-5">
                            <div className="flex items-center gap-3">
                                <Clock className="text-[#2f2924]" size={18} />
                                <div>
                                    <p className="text-sm text-[#2f2924] font-medium">
                                        Working Hours
                                    </p>
                                    <p className="text-xs text-[#6a5f55]">
                                        10:00 AM - 9:00 PM (Daily)
                                    </p>
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* RIGHT FORM */}
                    <div className="bg-white border border-[#e8e0d8] rounded-2xl p-6">

                        <h3 className="text-lg font-medium text-[#2f2924] mb-5">
                            Send Message
                        </h3>

                        <div className="space-y-4">

                            <input
                                type="text"
                                placeholder="Your Name"
                                className="w-full border border-[#e8e0d8] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#d6b77a]"
                            />

                            <input
                                type="email"
                                placeholder="Your Email"
                                className="w-full border border-[#e8e0d8] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#d6b77a]"
                            />

                            <textarea
                                rows="5"
                                placeholder="Your Message"
                                className="w-full border border-[#e8e0d8] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#d6b77a]"
                            ></textarea>

                            <button className="w-full bg-[#2f2924] text-white py-3 rounded-lg text-sm hover:bg-black transition">
                                Send Message
                            </button>

                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
}