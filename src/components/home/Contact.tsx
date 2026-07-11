import {
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

import Section from "../common/Section";
import ContactForm from "../forms/ContactForm";

export default function Contact() {
  return (
    <Section
      id="contact"
      className="scroll-mt-24 bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className="grid items-start gap-10 md:gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Left */}
        <div className="order-2 lg:order-1">
          <span className="inline-flex rounded-full bg-[#0C79B1] px-4 py-2 text-xs font-semibold text-white sm:px-5 sm:text-sm">
            Get Started Today
          </span>

          <h2 className="mt-5 text-3xl font-bold leading-tight text-[#0A5D8C] sm:text-4xl lg:mt-6">
            Ready for Pure Water?
          </h2>

          <p className="mt-5 text-[15px] leading-7 text-[#0C79B1]/80 sm:mt-6 sm:text-base sm:leading-8">
            Book a free demo at your home and experience the Aquaway
            difference. Our experts will help you choose the perfect purifier
            for your needs.
          </p>

          <div className="mt-8 space-y-6 sm:mt-10 sm:space-y-7 lg:mt-12 lg:space-y-8">
            {/* Phone */}
            <div className="flex items-center gap-4 sm:gap-5">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#0C79B1] text-white sm:h-16 sm:w-16">
                <Phone className="h-5 w-5 sm:h-6 sm:w-6" />
              </div>

              <div>
                <h4 className="text-base font-bold text-[#0C79B1] sm:text-lg">
                  Call Us
                </h4>

                <p className="text-sm text-[#0C79B1]/80 sm:text-base">
                  +91 8926189189
                </p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-center gap-4 sm:gap-5">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#0C79B1] text-white sm:h-16 sm:w-16">
                <Mail className="h-5 w-5 sm:h-6 sm:w-6" />
              </div>

              <div>
                <h4 className="text-base font-bold text-[#0C79B1] sm:text-lg">
                  Email
                </h4>

                <p className="break-all text-sm text-[#0C79B1]/80 sm:text-base">
                  aquawaytechnologies1@gmail.com
                </p>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-start gap-4 sm:gap-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#0C79B1] text-white sm:h-16 sm:w-16">
                <MapPin className="h-5 w-5 sm:h-6 sm:w-6" />
              </div>

              <div>
                <h4 className="text-base font-bold text-[#0C79B1] sm:text-lg">
                  Head Office
                </h4>

                <p className="mt-1 text-sm leading-7 text-[#0C79B1]/80 sm:text-base">
                  # Shop No. 1, 2, 3, D.No. 8-15-106, Opp. Parking Gate,
                  Vijayalaxmi Theatre (B.V.K. Multiplex), Sriramnagar,
                  L.B. Nagar, Hyderabad.
                </p>
              </div>
            </div>

            {/* Google Map */}
            <div className="mt-8 overflow-hidden rounded-3xl border border-[#0C79B1]/10 shadow-lg">
              <iframe
                title="Aquaway Technologies Location"
                src="https://www.google.com/maps?q=Vijayalaxmi+Theatre+LB+Nagar+Hyderabad&output=embed"
                width="100%"
                height="320"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="w-full"
              />
            </div>

          
          </div>
        </div>

        {/* Right */}
        <div className="order-1 lg:order-2">
          <ContactForm />
        </div>
      </div>
    </Section>
  );
}