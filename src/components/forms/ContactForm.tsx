"use client";

import { useState } from "react";
import { Send } from "lucide-react";

export default function ContactForm() {
  const [success, setSuccess] = useState(false);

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

    setSuccess(true);

    setFormData({
      name: "",
      email: "",
      phone: "",
      city: "",
      message: "",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    setTimeout(() => {
      setSuccess(false);
    }, 3000);
  };

  return (
    <>

      <form
        onSubmit={handleSubmit}
        className="
          w-full
          rounded-3xl
          border border-[#0C79B1]/15
          bg-white
          p-6
          shadow-[0_15px_50px_rgba(12,121,177,0.12)]
          sm:p-8
          md:p-10
        "
      >
        {/* Heading */}

        <h3 className="text-2xl font-bold text-[#0C79B1] sm:text-3xl">
          Book Free Demo
        </h3>

        <p className="mb-6 mt-2 text-base text-[#0C79B1]/70 sm:mb-8 sm:text-lg">
          Fill in your details and we&apos;ll get back to you within 24 hours.
        </p>

        <div className="space-y-5 sm:space-y-6">
          {/* Name */}

          <div>
            <label className="mb-2 block text-[15px] font-semibold text-[#0C79B1] sm:text-[17px]">
              Full Name
            </label>

            <input
              type="text"
              name="name"
              placeholder="John Doe"
              value={formData.name}
              onChange={handleChange}
              required
              className="
                h-12
                w-full
                rounded-2xl
                border
                border-[#0C79B1]/20
                bg-white
                px-4
                text-base
                text-[#0C79B1]
                outline-none
                transition-all
                duration-300
                placeholder:text-[#0C79B1]/60
                focus:border-[#0C79B1]
                focus:ring-4
                focus:ring-[#0C79B1]/10
                sm:h-14
                sm:px-5
                sm:text-[17px]
              "
            />
          </div>

          {/* Email */}

          <div>
            <label className="mb-2 block text-[15px] font-semibold text-[#0C79B1] sm:text-[17px]">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              placeholder="john@example.com"
              value={formData.email}
              onChange={handleChange}
              required
              className="
                h-12
                w-full
                rounded-2xl
                border
                border-[#0C79B1]/20
                bg-white
                px-4
                text-base
                text-[#0C79B1]
                outline-none
                transition-all
                duration-300
                placeholder:text-[#0C79B1]/60
                focus:border-[#0C79B1]
                focus:ring-4
                focus:ring-[#0C79B1]/10
                sm:h-14
                sm:px-5
                sm:text-[17px]
              "
            />
          </div>

          {/* Phone */}

          <div>
            <label className="mb-2 block text-[15px] font-semibold text-[#0C79B1] sm:text-[17px]">
              Phone Number
            </label>

            <input
              type="tel"
              name="phone"
              placeholder="+91 98765 43210"
              value={formData.phone}
              onChange={handleChange}
              required
              className="
                h-12
                w-full
                rounded-2xl
                border
                border-[#0C79B1]/20
                bg-white
                px-4
                text-base
                text-[#14556E]
                outline-none
                transition-all
                duration-300
                placeholder:text-[#0C79B1]/60
                focus:border-[#0C79B1]
                focus:ring-4
                focus:ring-[#0C79B1]/10
                sm:h-14
                sm:px-5
                sm:text-[17px]
              "
            />
          </div>

          {/* City */}

          <div>
            <label className="mb-2 block text-[15px] font-semibold text-[#0C79B1] sm:text-[17px]">
              Select City
            </label>

            <div className="relative">
              <select
                name="city"
                value={formData.city}
                onChange={handleChange}
                required
                className="
        h-12
        w-full
        appearance-none
        rounded-2xl
        border
        border-[#0C79B1]/20
        bg-white
        px-4
        pr-12
        text-base
        text-[#0C79B1]
        outline-none
        transition-all
        duration-300
        focus:border-[#0C79B1]
        focus:ring-4
        focus:ring-[#0C79B1]/10
        sm:h-14
        sm:px-5
        sm:pr-14
        sm:text-[17px]
      "
              >
                <option value="" disabled hidden>
                  Select City
                </option>

                <option value="Hyderabad">Hyderabad</option>
                <option value="Warangal">Warangal</option>
                <option value="Nizamabad">Nizamabad</option>
                <option value="Khammam">Khammam</option>
                <option value="Karimnagar">Karimnagar</option>
                <option value="Ramagundam">Ramagundam</option>

                <option value="Visakhapatnam">Visakhapatnam</option>
                <option value="Vijayawada">Vijayawada</option>
                <option value="Guntur">Guntur</option>
                <option value="Nellore">Nellore</option>
                <option value="Kurnool">Kurnool</option>
                <option value="Tirupati">Tirupati</option>
                <option value="Kakinada">Kakinada</option>
              </select>

              {/* Custom Arrow */}
              <svg
                className="pointer-events-none absolute right-5 top-1/2 h-5 w-5 -translate-y-1/2 text-[#0C79B1]"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>
          </div>

          {/* Message */}

          <div>
            <label className="mb-2 block text-[15px] font-semibold text-[#0C79B1] sm:text-[17px]">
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
                border-[#0C79B1]/20
                bg-white
                p-4
                text-base
                text-[#0C79B1]
                outline-none
                transition-all
                duration-300
                placeholder:text-[#0C79B1]/60
                focus:border-[#0C79B1]
                focus:ring-4
                focus:ring-[#0C79B1]/10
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
              from-[#0C79B1]
              to-[#52DD48]
              text-lg
              font-semibold
              text-white
              shadow-lg
              shadow-[#0C79B1]/20
              transition-all
              duration-300
              hover:-translate-y-1
              hover:shadow-xl
              hover:shadow-[#52DD48]/20
              sm:h-16
              sm:text-xl
            "
          >
            Send Inquiry
            <Send size={20} />
          </button>
        </div>
      </form>
      {success && (
        <div
          className="
      fixed
      top-5
      right-5
      z-[9999]
      flex
      items-center
      gap-3
      rounded-xl
      bg-green-600
      px-5
      py-4
      text-white
      shadow-2xl
      transition-all
      duration-300
    "
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="h-6 w-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>

          <span className="font-medium">
            Successfully mail has been sent.
          </span>
        </div>
      )}
    </>
  );
}