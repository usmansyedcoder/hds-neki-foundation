import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";
import ProgramCard from "../components/ProgramCard";
import { Heart, Utensils, GraduationCap, Users, HandHeart } from "lucide-react";

const stats = [
  { icon: Users, label: "Families Served", value: "5,000+" },
  { icon: Utensils, label: "Meals Served", value: "50,000+" },
  { icon: GraduationCap, label: "Children Educated", value: "800+" },
  { icon: HandHeart, label: "Volunteers", value: "150+" },
];

const heroImages = [
  "/slider4.jpg",
  "/slider1.jpg",
  "/slider2.jpg",
  "/slider3.jpg",
];

export default function Home() {
  const [programs, setPrograms] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    API.get("/programs")
      .then((r) => setPrograms(r.data.slice(0, 6)))
      .catch(() => {});
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) =>
        prev === heroImages.length - 1 ? 0 : prev + 1,
      );
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="overflow-x-hidden">
      {/* HERO SLIDER SECTION */}
      <section className="relative h-[70vh] min-h-[500px] md:h-[80vh] md:min-h-[600px] flex items-center overflow-hidden">
        {heroImages.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            <img
              src={img}
              alt={`Slide ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}

        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/80 to-transparent z-10" />

        <div className="max-w-7xl mx-auto px-6 relative z-20 w-full pt-10">
          <div className="max-w-2xl text-white">
            <p className="text-brand-green font-bold mb-3 tracking-widest uppercase text-xs md:text-sm">
              Serving Communities Since 2020
            </p>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4 md:mb-6 drop-shadow-lg">
              Dignity, Access, and Hope for Every Household
            </h1>
            <p className="text-base md:text-lg text-slate-200 mb-8 max-w-xl leading-relaxed drop-shadow">
              HDS Neki Foundation delivers free education, food support,
              emergency relief and community welfare across Peshawar and Khyber
              Pakhtunkhwa.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/donate"
                className="btn-secondary flex justify-center items-center gap-2 shadow-lg shadow-brand-green/30"
              >
                <Heart size={18} /> Donate Now
              </Link>
              <Link
                to="/volunteer"
                className="px-6 py-3 rounded-full font-semibold border-2 border-white hover:bg-white hover:text-slate-900 transition-colors shadow-lg text-center"
              >
                Become a Volunteer
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {heroImages.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2 md:h-3 rounded-full transition-all ${
                idx === currentSlide
                  ? "bg-brand-green w-6 md:w-8"
                  : "bg-white/50 hover:bg-white w-2 md:w-3"
              }`}
            />
          ))}
        </div>
      </section>

      {/* STATS SECTION (Now placed below slider) */}
      <section className="bg-white border-b border-slate-100 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6">
            {stats.map((s) => (
              <div key={s.label} className="text-center group">
                <div className="w-14 h-14 md:w-16 md:h-16 mx-auto bg-brand-blue/5 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-brand-blue group-hover:-translate-y-1 transition-all duration-300">
                  <s.icon
                    className="text-brand-green group-hover:text-white transition-colors"
                    size={28}
                  />
                </div>
                <p className="text-3xl md:text-4xl font-extrabold text-slate-800 mb-1">
                  {s.value}
                </p>
                <p className="text-sm md:text-base font-semibold text-slate-500 uppercase tracking-wide">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="max-w-7xl mx-auto px-6 py-16 md:py-24 grid md:grid-cols-2 gap-10 md:gap-16 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 mb-4 md:mb-6">
            Our Mission
          </h2>
          <p className="text-base md:text-lg text-slate-600 mb-4 md:mb-6 leading-relaxed">
            To mobilize community participation and partnerships to deliver
            inclusive education, humanitarian assistance and practical welfare
            support through transparent, safe and accountable programmes.
          </p>
          <p className="text-base md:text-lg text-slate-600 mb-6 md:mb-8 leading-relaxed">
            We work where basic services are difficult to reach, focusing on
            dignity, access and direct assistance for vulnerable families and
            children.
          </p>
          <Link
            to="/about"
            className="btn-primary inline-block w-full md:w-auto text-center"
          >
            Learn More About Us
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 md:gap-4">
          {[
            {
              label: "Education",
              icon: GraduationCap,
              bg: "bg-blue-50",
              text: "text-blue-600",
            },
            {
              label: "Food Support",
              icon: Utensils,
              bg: "bg-orange-50",
              text: "text-orange-600",
            },
            {
              label: "Emergency Relief",
              icon: HandHeart,
              bg: "bg-red-50",
              text: "text-red-600",
            },
            {
              label: "Community Care",
              icon: Users,
              bg: "bg-green-50",
              text: "text-green-600",
            },
          ].map((item) => (
            <div
              key={item.label}
              className={`${item.bg} rounded-2xl p-6 md:p-8 flex flex-col items-center justify-center text-center shadow-sm hover:shadow-md transition-shadow`}
            >
              <item.icon className={`${item.text} mb-2 md:mb-3`} size={28} />
              <p className={`font-bold ${item.text} text-sm md:text-base`}>
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Programs Section */}
      <section className="bg-slate-50 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-10 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800">
              Our Programmes
            </h2>
            <div className="w-20 md:w-24 h-1 bg-brand-green mx-auto mt-4 md:mt-6 rounded-full"></div>
            <p className="text-base md:text-lg text-slate-600 mt-4 md:mt-6 max-w-2xl mx-auto">
              A broad community-service portfolio with a strong focus on
              dignity, access and direct assistance.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {programs.map((p) => (
              <ProgramCard key={p._id} program={p} />
            ))}
          </div>

          <div className="text-center mt-10 md:mt-12">
            <Link
              to="/programs"
              className="btn-primary inline-block w-full sm:w-auto text-center"
            >
              View All Programs
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-brand-blue py-16 md:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-2xl md:text-4xl font-extrabold text-white mb-4 md:mb-6">
            Let's Turn Community Need Into Measurable Impact
          </h2>
          <p className="text-blue-100 text-base md:text-lg mb-8 md:mb-10 max-w-2xl mx-auto">
            Support our education, food, and relief programs. Every contribution
            counts towards building a stronger community.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/donate"
              className="bg-brand-green text-white px-6 md:px-8 py-3 md:py-4 rounded-full font-bold text-base md:text-lg hover:bg-green-600 transition shadow-lg shadow-green-900/20 text-center"
            >
              Donate Now
            </Link>
            <Link
              to="/contact"
              className="bg-white text-brand-blue px-6 md:px-8 py-3 md:py-4 rounded-full font-bold text-base md:text-lg hover:bg-slate-50 transition shadow-lg text-center"
            >
              Partner With Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
