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

// Add the images you saved in the public folder here
const heroImages = [
  "/slider1.png",
  "/slider1.jpg",
  "/slider2.jpg",
  "/slider3.jpg",
  "/slider4.jpg",
  "/slider2.png",
];

export default function Home() {
  const [programs, setPrograms] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    API.get("/programs")
      .then((r) => setPrograms(r.data.slice(0, 6)))
      .catch(() => {});
  }, []);

  // Auto-slide logic
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) =>
        prev === heroImages.length - 1 ? 0 : prev + 1,
      );
    }, 5000); // Changes image every 5 seconds
    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      {/* HERO SLIDER SECTION */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center overflow-hidden">
        {/* Background Images with Fade Effect */}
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

        {/* Dark Gradient Overlay so text is readable */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-transparent z-10" />

        {/* Hero Content */}
        <div className="max-w-7xl mx-auto px-4 relative z-20 w-full">
          <div className="max-w-2xl text-white">
            <p className="text-brand-green font-bold mb-3 tracking-widest uppercase text-sm">
              Serving Communities Since 2020
            </p>
            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6 drop-shadow-lg">
              Dignity, Access, and Hope for Every Household
            </h1>
            <p className="text-lg text-slate-200 mb-8 max-w-xl leading-relaxed drop-shadow">
              HDS Neki Foundation delivers free education, food support,
              emergency relief and community welfare across Peshawar and Khyber
              Pakhtunkhwa.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/donate"
                className="btn-secondary flex items-center gap-2 shadow-lg shadow-brand-green/30"
              >
                <Heart size={18} /> Donate Now
              </Link>
              <Link
                to="/volunteer"
                className="px-6 py-3 rounded-full font-semibold border-2 border-white hover:bg-white hover:text-slate-900 transition-colors shadow-lg"
              >
                Become a Volunteer
              </Link>
            </div>
          </div>
        </div>

        {/* Slider Indicators (Dots at the bottom) */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {heroImages.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-3 h-3 rounded-full transition-all ${
                idx === currentSlide
                  ? "bg-brand-green w-8"
                  : "bg-white/50 hover:bg-white"
              }`}
            />
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-slate-50 py-12 relative z-30 -mt-8 max-w-6xl mx-auto rounded-3xl shadow-xl border border-white">
        <div className="px-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s) => (
            <div key={s.label} className="text-center group">
              <div className="w-14 h-14 mx-auto bg-brand-blue/5 rounded-2xl flex items-center justify-center mb-3 group-hover:bg-brand-blue group-hover:text-white transition-colors">
                <s.icon
                  className="text-brand-green group-hover:text-white transition-colors"
                  size={28}
                />
              </div>
              <p className="text-3xl font-extrabold text-slate-800">
                {s.value}
              </p>
              <p className="text-sm font-medium text-slate-500">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Mission Section */}
      <section className="max-w-7xl mx-auto px-4 py-24 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl font-extrabold text-slate-800 mb-6">
            Our Mission
          </h2>
          <p className="text-lg text-slate-600 mb-6 leading-relaxed">
            To mobilize community participation and partnerships to deliver
            inclusive education, humanitarian assistance and practical welfare
            support through transparent, safe and accountable programmes.
          </p>
          <p className="text-lg text-slate-600 mb-8 leading-relaxed">
            We work where basic services are difficult to reach, focusing on
            dignity, access and direct assistance for vulnerable families and
            children.
          </p>
          <Link to="/about" className="btn-primary">
            Learn More About Us
          </Link>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-2 gap-4">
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
              className={`${item.bg} rounded-2xl p-8 flex flex-col items-center justify-center text-center shadow-sm hover:shadow-md transition-shadow`}
            >
              <item.icon className={`${item.text} mb-3`} size={32} />
              <p className={`font-bold ${item.text}`}>{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Programs Section */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-slate-800">
              Our Programmes
            </h2>
            <div className="w-24 h-1 bg-brand-green mx-auto mt-6 rounded-full"></div>
            <p className="text-slate-600 mt-6 max-w-2xl mx-auto text-lg">
              A broad community-service portfolio with a strong focus on
              dignity, access and direct assistance.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {programs.map((p) => (
              <ProgramCard key={p._id} program={p} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/programs" className="btn-primary">
              View All Programs
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-brand-blue py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6">
            Let's Turn Community Need Into Measurable Impact
          </h2>
          <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto">
            Support our education, food, and relief programs. Every contribution
            counts towards building a stronger community.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/donate"
              className="bg-brand-green text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-green-600 transition shadow-lg shadow-green-900/20"
            >
              Donate Now
            </Link>
            <Link
              to="/contact"
              className="bg-white text-brand-blue px-8 py-4 rounded-full font-bold text-lg hover:bg-slate-50 transition shadow-lg"
            >
              Partner With Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
