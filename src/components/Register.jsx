import React, { useState } from "react";
import { Link } from "react-router-dom";
import { User, Mail, Lock } from "lucide-react";

export default function Register() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleRegister = (e) => {
        e.preventDefault();
        console.log(form);
    };

    return (
        <section className="min-h-screen flex items-center justify-center bg-[#f7f3ec] font-serif px-4">

            <div className="w-full max-w-md bg-white border border-[#e8e0d8] rounded-2xl p-8 shadow-lg">

                {/* TITLE */}
                <h2 className="text-2xl font-semibold text-[#2f2924] text-center">
                    Create Account
                </h2>

                <p className="text-sm text-[#6a5f55] text-center mt-2">
                    Join PC Builder BD community
                </p>

                {/* FORM */}
                <form onSubmit={handleRegister} className="mt-8 space-y-5">

                    {/* NAME */}
                    <div className="relative">
                        <User className="absolute left-3 top-3 text-[#7a6e63]" size={18} />
                        <input
                            type="text"
                            name="name"
                            placeholder="Full Name"
                            value={form.name}
                            onChange={handleChange}
                            className="w-full border border-[#e8e0d8] rounded-lg pl-10 py-3 text-sm focus:outline-none focus:border-[#d6b77a]"
                            required
                        />
                    </div>

                    {/* EMAIL */}
                    <div className="relative">
                        <Mail className="absolute left-3 top-3 text-[#7a6e63]" size={18} />
                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={form.email}
                            onChange={handleChange}
                            className="w-full border border-[#e8e0d8] rounded-lg pl-10 py-3 text-sm focus:outline-none focus:border-[#d6b77a]"
                            required
                        />
                    </div>

                    {/* PASSWORD */}
                    <div className="relative">
                        <Lock className="absolute left-3 top-3 text-[#7a6e63]" size={18} />
                        <input
                            type="password"
                            name="password"
                            placeholder="Password"
                            value={form.password}
                            onChange={handleChange}
                            className="w-full border border-[#e8e0d8] rounded-lg pl-10 py-3 text-sm focus:outline-none focus:border-[#d6b77a]"
                            required
                        />
                    </div>

                    {/* BUTTON */}
                    <button
                        type="submit"
                        className="w-full bg-[#2f2924] text-white py-3 rounded-lg text-sm hover:bg-black transition"
                    >
                        Create Account
                    </button>

                </form>

                {/* LINKS */}
                <div className="mt-6 text-center text-xs text-[#6a5f55]">

                    <p>
                        Already have an account?{" "}
                        <Link to="/login" className="text-[#2f2924] font-medium">
                            Login
                        </Link>
                    </p>

                </div>

            </div>

        </section>
    );
}