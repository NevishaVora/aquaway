"use client";

import { useState } from "react";
import { Send } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="
        w-full
        rounded-3xl
        border border-slate-100
        bg-white
        p-6
        shadow-[0_15px_50px_rgba(15,23,42,0.08)]
        sm:p-8
        md:p-10
      "
    >
      {/* Heading */}

      <h3 className="text-2xl font-bold text-slate-900 sm:text-3xl">
        Book Free Demo
      </h3>

      <p className="mb-6 mt-2 text-base text-slate-500 sm:mb-8 sm:text-lg">
        Fill in your details and we'll get back to you within 24 hours.
      </p>

      <div className="space-y-5 sm:space-y-6">
        {/* Name */}

        <div>
          <label className="mb-2 block text-[15px] font-semibold text-slate-800 sm:text-[17px]">
            Full Name
          </label>

          <input
            type="text"
            name="name"
            placeholder="John Doe"
            value={formData.name}
            onChange={handleChange}
            className="
              h-12
              w-full
              rounded-2xl
              border
              border-slate-200
              bg-white
              px-4
              text-base
              text-slate-700
              outline-none
              transition-all
              duration-300
              placeholder:text-slate-400
              focus:border-cyan-500
              focus:ring-4
              focus:ring-cyan-100
              sm:h-14
              sm:px-5
              sm:text-[17px]
            "
          />
        </div>

        {/* Email */}

        <div>
          <label className="mb-2 block text-[15px] font-semibold text-slate-800 sm:text-[17px]">
            Email Address
          </label>

          <input
            type="email"
            name="email"
            placeholder="john@example.com"
            value={formData.email}
            onChange={handleChange}
            className="
              h-12
              w-full
              rounded-2xl
              border
              border-slate-200
              bg-white
              px-4
              text-base
              text-slate-700
              outline-none
              transition-all
              duration-300
              placeholder:text-slate-400
              focus:border-cyan-500
              focus:ring-4
              focus:ring-cyan-100
              sm:h-14
              sm:px-5
              sm:text-[17px]
            "
          />
        </div>

        {/* Phone */}

        <div>
          <label className="mb-2 block text-[15px] font-semibold text-slate-800 sm:text-[17px]">
            Phone Number
          </label>

          <input
            type="tel"
            name="phone"
            placeholder="+91 98765 43210"
            value={formData.phone}
            onChange={handleChange}
            className="
              h-12
              w-full
              rounded-2xl
              border
              border-slate-200
              bg-white
              px-4
              text-base
              text-slate-700
              outline-none
              transition-all
              duration-300
              placeholder:text-slate-400
              focus:border-cyan-500
              focus:ring-4
              focus:ring-cyan-100
              sm:h-14
              sm:px-5
              sm:text-[17px]
            "
          />
        </div>

        {/* City */}

        <div>
          <label className="mb-2 block text-[15px] font-semibold text-slate-800 sm:text-[17px]">
            Select City
          </label>

          <select
            name="city"
            value={formData.city}
            onChange={handleChange}
            className="
              h-12
              w-full
              rounded-2xl
              border
              border-slate-200
              bg-white
              px-4
              text-base
              text-slate-700
              outline-none
              transition-all
              duration-300
              focus:border-cyan-500
              focus:ring-4
              focus:ring-cyan-100
              sm:h-14
              sm:px-5
              sm:text-[17px]
            "
          >
            <option value="">Mumbai</option>
            <option>Surat</option>
            <option>Delhi</option>
            <option>Pune</option>
          </select>
        </div>

        {/* Message */}

        <div>
          <label className="mb-2 block text-[15px] font-semibold text-slate-800 sm:text-[17px]">
            Message (Optional)
          </label>

          <textarea
            rows={3}
            name="message"
            placeholder="Tell us about your requirements..."
            value={formData.message}
            onChange={handleChange}
            className="
              w-full
              rounded-2xl
              border
              border-slate-200
              bg-white
              p-4
              text-base
              text-slate-700
              outline-none
              transition-all
              duration-300
              placeholder:text-slate-400
              focus:border-cyan-500
              focus:ring-4
              focus:ring-cyan-100
              sm:p-5
              sm:text-[17px]
            "
          />
        </div>

        {/* Button */}

        <button
          type="submit"
          className="
            flex
            h-14
            w-full
            items-center
            justify-center
            gap-3
            rounded-2xl
            bg-gradient-to-r
            from-blue-600
            to-cyan-500
            text-lg
            font-semibold
            text-white
            shadow-lg
            shadow-cyan-200
            transition-all
            duration-300
            hover:-translate-y-1
            hover:shadow-xl
            hover:shadow-cyan-300
            sm:h-16
            sm:text-xl
          "
        >
          Send Inquiry
          <Send size={20} />
        </button>
      </div>
    </form>
  );
}