import React, { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import {
  HiOutlineBookOpen,
  HiOutlineChartBar,
  HiOutlineAcademicCap,
  HiOutlineBeaker,
  HiOutlineColorSwatch,
  HiOutlineArrowRight,
} from "react-icons/hi";

// Custom CountUp component
const CountUp = ({ end, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000;
      const increment = end / (duration / 16);

      const timer = setInterval(() => {
        start += increment;

        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    } else {
      setCount(0);
    }
  }, [end, isInView]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
};

const Academics = () => {
  const timeline = [
    {
      icon: <HiOutlineBookOpen size={22} />,
      stage: "CLASSES VI–VIII",
      title: "Foundation Stage",
      desc: "We build strong fundamentals in core subjects while focusing on discipline, curiosity, confidence and overall development.",
    },
    {
      icon: <HiOutlineChartBar size={22} />,
      stage: "CLASSES IX–X",
      title: "Board Preparation",
      desc: "Focused academic guidance, regular assessments and doubt-clearing sessions to ensure excellent preparation for HSLC examinations.",
    },
    {
      icon: <HiOutlineAcademicCap size={22} />,
      stage: "CLASSES XI–XII",
      title: "Future Ready",
      desc: "Advanced subject learning, career guidance, personal mentoring and preparation for higher education and competitive exams.",
    },
  ];

  const stats = [
    { label: "Pass Percentage", value: 100, suffix: "%" },
    { label: "Students Above 90%", value: 20, suffix: "+" },
    { label: "Students", value: 500, suffix: "+" },
    { label: "Faculty Members", value: 20, suffix: "+" },
  ];

  const streams = [
    {
      title: "Science",
      bg: "bg-blue-50",
      desc: "Physics, Chemistry, Mathematics, Biology, Computer Science",
      icon: <HiOutlineBeaker className="text-blue-600" size={24} />,
    },
    {
      title: "Arts",
      bg: "bg-green-50",
      desc: "English, Assamese, Education, Political Science, History",
      icon: <HiOutlineColorSwatch className="text-green-600" size={24} />,
    },
  ];

  return (
    <section id="academics" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <span className="text-[#2563EB] font-bold tracking-[0.2em] uppercase text-sm">
            Our Academics
          </span>

          <h2 className="text-5xl md:text-6xl font-bold text-[#111827] mt-4">
            Academic Excellence
          </h2>

          <p className="text-gray-600 mt-6 max-w-2xl text-lg leading-relaxed">
            Providing students with strong academic foundations,
            disciplined learning, and preparation for future success.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-16">

          {/* LEFT SIDE: Timeline */}
          <div className="lg:col-span-5 relative">
            {/* Adjusted the bottom value so the vertical line cleanly stops at the last icon */}
            <div className="absolute left-6 top-4 bottom-12 w-[2px] bg-gray-200"></div>

            <div className="space-y-14">
              {timeline.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.2 }}
                  className="relative flex gap-6"
                >
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    whileInView={{ scale: [0, 1.2, 1] }}
                    transition={{ duration: 0.5 }}
                    className="w-12 h-12 rounded-full bg-[#2563EB] text-white flex items-center justify-center z-10 shadow-lg flex-shrink-0"
                  >
                    {item.icon}
                  </motion.div>

                  <div>
                    <span className="text-[#2563EB] font-bold text-xs uppercase tracking-wider">
                      {item.stage}
                    </span>
                    <h3 className="text-3xl font-bold text-[#111827] mt-2 mb-3">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
            {/* Removed the disconnected left button completely */}
          </div>

          {/* RIGHT SIDE: Stats, Streams & Results */}
          <div className="lg:col-span-7 space-y-10">

            {/* Scrolling Stats */}
            <div className="grid grid-cols-2 gap-5">
              {stats.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  whileHover={{ y: -5 }}
                  className="bg-slate-50 border border-gray-100 rounded-2xl p-6"
                >
                  <div className="text-5xl font-bold text-[#2563EB]">
                    <CountUp end={s.value} suffix={s.suffix} />
                  </div>
                  <div className="mt-3 text-sm font-semibold text-gray-700 uppercase tracking-wide">
                    {s.label}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Streams */}
            <div>
              <h4 className="text-2xl font-bold text-[#111827] mb-6">
                Streams Offered
              </h4>
              <div className="grid md:grid-cols-2 gap-5">
                {streams.map((s, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15 }}
                    whileHover={{ y: -6 }}
                    className={`${s.bg} p-5 rounded-2xl border border-transparent hover:border-gray-200 transition-all`}
                  >
                    <div className="mb-3">{s.icon}</div>
                    <h5 className="font-bold text-[#111827] mb-2">{s.title}</h5>
                    <p className="text-sm text-gray-600 leading-relaxed">{s.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* View Results Section (Redesigned to match the flow) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-blue-50/50 border border-blue-100 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6"
            >
              <div>
                <h4 className="text-xl font-bold text-[#111827] mb-2">Outstanding Board Results</h4>
                <p className="text-gray-600 text-sm max-w-sm leading-relaxed">
                  Our students consistently secure top ranks in HSLC and AHSEC examinations. Discover our legacy of academic excellence.
                </p>
              </div>
              <Link 
                to="/results" 
                onClick={() => window.scrollTo(0, 0)}
                className="whitespace-nowrap w-full md:w-auto bg-[#2563EB] text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-all flex items-center justify-center gap-2 shadow-md shadow-blue-600/20"
              >
                View Results <HiOutlineArrowRight />
              </Link>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Academics;