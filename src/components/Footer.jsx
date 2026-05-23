import { Phone, Mail } from "lucide-react";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="bg-[#2f2924] text-[#e8e0d8] font-serif">

            <div className="max-w-6xl mx-auto px-6 py-14">

                {/* GRID */}
                <div className="grid md:grid-cols-4 gap-10">

                    {/* BRAND */}
                    <div>
                        <h2 className="text-xl font-semibold text-white">
                            PC Builder BD
                        </h2>

                        <p className="text-xs text-[#cfc2b6] mt-4 leading-6">
                            Premium custom PC building platform in Bangladesh.
                            Build gaming rigs, workstations, and creative setups
                            with trusted components and expert guidance.
                        </p>
                    </div>

                    {/* QUICK LINKS */}
                    <div>
                        <h3 className="text-sm font-medium text-white mb-4">
                            Quick Links
                        </h3>

                        <ul className="space-y-2 text-xs text-[#cfc2b6]">
                            <li className="hover:text-white cursor-pointer">Home</li>
                            <li className="hover:text-white cursor-pointer">Shop</li>
                            <li className="hover:text-white cursor-pointer">Build PC</li>
                            <li className="hover:text-white cursor-pointer">Categories</li>
                            <li className="hover:text-white cursor-pointer">Contact</li>
                        </ul>
                    </div>

                    {/* SUPPORT */}
                    <div>
                        <h3 className="text-sm font-medium text-white mb-4">
                            Support
                        </h3>

                        <ul className="space-y-2 text-xs text-[#cfc2b6]">
                            <li className="hover:text-white cursor-pointer">Warranty Policy</li>
                            <li className="hover:text-white cursor-pointer">Refund Policy</li>
                            <li className="hover:text-white cursor-pointer">Terms & Conditions</li>
                            <li className="hover:text-white cursor-pointer">Privacy Policy</li>
                        </ul>
                    </div>

                    {/* CONTACT */}
                    <div>
                        <h3 className="text-sm font-medium text-white mb-4">
                            Contact
                        </h3>

                        <div className="space-y-3 text-xs text-[#cfc2b6]">

                            <p className="flex items-center gap-2">
                                <Phone size={14} />
                                +880 1XXX-XXXXXX
                            </p>

                            <p className="flex items-center gap-2">
                                <Mail size={14} />
                                support@pcbuilderbd.com
                            </p>

                            <p>
                                Mymensingh, Bangladesh
                            </p>

                        </div>

                    </div>

                </div>

                {/* BOTTOM BAR */}
                <div className="mt-12 border-t border-[#4a4038] pt-6 flex flex-col md:flex-row justify-between items-center gap-5">

                    <p className="text-xs text-[#cfc2b6]">
                        © {new Date().getFullYear()} PC Builder BD. All rights reserved.
                    </p>

                    {/* SOCIAL ICONS */}
                    <div className="flex gap-5 text-[#cfc2b6] text-sm">

                        <FaFacebookF className="hover:text-white cursor-pointer transition" />
                        <FaInstagram className="hover:text-white cursor-pointer transition" />
                        <FaYoutube className="hover:text-white cursor-pointer transition" />

                    </div>

                </div>

            </div>

        </footer>
    );
}