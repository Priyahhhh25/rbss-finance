"use client";

import { motion } from "framer-motion";

export default function Home() {
  const letters = "R.B.S.S".split("");
  const finance = "FINANCE".split("");

  return (
    <main className="relative min-h-screen w-full overflow-x-clip bg-[#050505] text-white">

      {/* Background glow */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-[500px] h-[500px] rounded-full bg-red-700/20 blur-[160px] -top-40 left-1/4" />
        <div className="absolute w-[450px] h-[450px] rounded-full bg-red-600/20 blur-[150px] bottom-0 right-0" />
        <div className="absolute w-[350px] h-[350px] rounded-full bg-red-900/20 blur-[130px] top-1/3 -left-40" />
      </div>

      {/* INTRO SECTION */}
      <section className="relative z-10 min-h-screen flex items-center justify-center px-5">

        <div className="flex flex-col items-center text-center">

          {/* Floating Logo */}
          <motion.div
            initial={{ y: 420, scale: 0.25, opacity: 0, filter: "blur(22px)" }}
            animate={{
              y: [420, -12, 0],
              scale: [0.25, 1.08, 1],
              opacity: [0, 1, 1],
              filter: ["blur(22px)", "blur(0px)", "blur(0px)"],
            }}
            transition={{ duration: 2.6, times: [0, 0.78, 1], ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <img
                src="/rbss-logo.jpeg"
                alt="RBSS Finance Logo"
                className="w-40 h-40 xs:w-48 xs:h-48 sm:w-64 sm:h-64 object-contain drop-shadow-[0_0_35px_rgba(255,0,0,0.65)]"
              />
            </motion.div>
          </motion.div>

          {/* R.B.S.S */}
          <div className="mt-8 flex justify-center gap-1 sm:gap-3">
            {letters.map((letter, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, filter: "blur(8px)", y: 15 }}
                animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                transition={{
                  delay: 2.65 + index * 0.12,
                  duration: 0.85,
                  ease: "easeOut",
                }}
                className="text-3xl min-[375px]:text-4xl sm:text-7xl font-serif font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-200 to-gray-500 drop-shadow-[0_0_18px_rgba(255,0,0,0.75)]"
              >
                {letter}
              </motion.span>
            ))}
          </div>

          {/* FINANCE */}
          <div className="mt-2 flex justify-center gap-1 sm:gap-2">
            {finance.map((letter, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, filter: "blur(20px)", y: 20 }}
                animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                transition={{
                  delay: 4.25 + index * 0.12,
                  duration: 0.85,
                  ease: "easeOut",
                }}
                className="text-3xl sm:text-5xl font-serif font-bold tracking-[0.22em] text-transparent bg-clip-text bg-gradient-to-b from-red-200 via-red-500 to-red-900 drop-shadow-[0_0_22px_rgba(255,0,0,0.8)]"
              >
                {letter}
              </motion.span>
            ))}
          </div>

          {/* Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 20, filter: "blur(15px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 6.0, duration: 1, ease: "easeOut" }}
            className="mt-8 px-7 py-3 rounded-full border border-red-500/30 bg-white/[0.04] backdrop-blur-xl shadow-[0_0_30px_rgba(255,0,0,0.15)]"
          >
            <p className="text-[10px] sm:text-sm tracking-[0.25em] text-gray-300">
              PROPERTY LOAN <span className="text-red-500">|</span> ALL VEHICLE LOAN
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 6.8, duration: 0.8 }}
            className="mt-16 text-xs tracking-[0.3em] text-gray-500"
          >
            SCROLL TO EXPLORE
          </motion.p>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="relative z-10 min-h-screen flex items-center justify-center px-6 py-24">

        <div className="max-w-6xl w-full mx-auto">

          <motion.div
            initial={{ opacity: 0, y: 60, filter: "blur(15px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 1 }}
            className="text-center mb-16"
          >
            <p className="text-red-500 tracking-[0.4em] text-xs sm:text-sm mb-4">
              GET TO KNOW US
            </p>

            <h2 className="text-4xl sm:text-6xl font-serif font-bold">
              ABOUT <span className="text-red-500">US</span>
            </h2>

            <div className="w-24 h-[2px] bg-red-600 mx-auto mt-6 shadow-[0_0_15px_#ef4444]" />
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">

            {/* About content */}
            <motion.div
              initial={{ opacity: 0, x: -60, filter: "blur(15px)" }}
              whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 1 }}
            >
              <p className="text-red-400 text-sm tracking-[0.3em] mb-5">
                R.B.S.S FINANCE
              </p>

              <h3 className="text-3xl sm:text-4xl font-serif font-bold leading-tight mb-7">
                Your Journey Towards
                <span className="text-red-500"> Financial Support</span>
              </h3>

              <p className="text-gray-400 leading-8 text-sm sm:text-base">
                R.B.S.S Finance focuses on property loans and vehicle loan
                services. We aim to make the loan enquiry process simple
                and help customers explore suitable financial options
                based on their requirements.
              </p>

              <p className="text-gray-400 leading-8 text-sm sm:text-base mt-5">
                Whether you are looking for property finance or vehicle
                finance, our team is here to assist you with your enquiry
                and guide you through the next steps.
              </p>
            </motion.div>

            {/* Glass card */}
            <motion.div
              initial={{ opacity: 0, x: 60, scale: 0.9, filter: "blur(15px)" }}
              whileInView={{ opacity: 1, x: 0, scale: 1, filter: "blur(0px)" }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 1, delay: 0.2 }}
              whileHover={{ y: -8 }}
              className="relative rounded-3xl border border-red-500/20 bg-gradient-to-br from-[#151010]/90 via-[#090909]/95 to-[#050505]/95 backdrop-blur-2xl p-8 sm:p-12 shadow-[0_0_50px_rgba(255,0,0,0.08)]"
            >
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-red-600/10 via-transparent to-transparent pointer-events-none" />

              <div className="relative">
                <p className="text-xs tracking-[0.3em] text-gray-500 mb-5">
                  OUR SERVICES
                </p>

                <div className="space-y-6">
                  {[
                    "Property Loan",
                    "Two Wheeler Loan",
                    "Car Loan",
                    "Lorry Loan",
                    "Bus Loan",
                    "All Vehicle Loans",
                  ].map((service, index) => (
                    <motion.div
                      key={service}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: false }}
                      transition={{ delay: 0.3 + index * 0.12 }}
                      className="flex items-center gap-4 border-b border-white/10 pb-4 last:border-0"
                    >
                      <span className="text-red-500 text-lg">✦</span>
                      <span className="text-gray-200 tracking-wide">
                        {service}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* PROPERTY & VEHICLE SHOWCASE */}
      <section className="relative z-10 px-5 sm:px-8 py-28">

        <div className="max-w-7xl mx-auto">

          {/* PROPERTY IMAGE */}
          <motion.div
            initial={{ opacity: 0, filter: "blur(20px)", y: 60 }}
            whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 1 }}
            className="mb-16"
          >
            <h3 className="text-2xl sm:text-3xl font-serif mb-6">
              <span className="text-red-500">PROPERTY LOAN</span>
            </h3>

            <div className="relative group max-w-5xl mx-auto rounded-3xl overflow-hidden border border-red-500/30 bg-[#080808] shadow-[0_0_35px_rgba(255,0,0,0.18)]">
              <img
                src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200"
                alt="Luxury property"
                className="relative w-full h-[200px] sm:h-[300px] md:h-[360px] object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />

              <div className="absolute bottom-5 left-5 sm:bottom-8 sm:left-8">
                <p className="text-white text-xl sm:text-3xl font-serif font-bold tracking-[0.2em] drop-shadow-[0_0_15px_rgba(255,0,0,0.9)]">
                  PROPERTY LOAN
                </p>
              </div>
            </div>
          </motion.div>

          {/* VEHICLE GALLERY */}
          <div>
            <motion.div
              initial={{ opacity: 0, filter: "blur(15px)", y: 30 }}
              whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.9 }}
              className="mb-10 text-center"
            >
              <p className="text-red-500 text-xs tracking-[0.4em] mb-3">
                EXPLORE OUR COLLECTION
              </p>

              <h3 className="text-3xl sm:text-5xl font-serif font-bold tracking-wide">
                ALL TYPES OF <span className="text-red-500">VEHICLES LOANS</span>
              </h3>

              <p className="text-gray-400 mt-4 text-sm sm:text-base">
                Two wheelers, luxury cars and all commercial vehicles
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
              {[
                {
                  name: "Yamaha RX100",
                  type: "TWO WHEELER",
                  image: "/vehicles/rx-100.webp",
                },
                {
                  name: "Hindustan Contessa",
                  type: "CLASSIC CAR",
                  image: "/vehicles/contessa.webp",
                },
                {
                  name: "BMW",
                  type: "LUXURY CAR",
                  image: "/vehicles/bmw.webp",
                },
                {
                  name: "Heavy Lorry",
                  type: "COMMERCIAL VEHICLE",
                  image: "/vehicles/lorry.webp",
                },
                {
                  name: "JCB",
                  type: "CONSTRUCTION VEHICLE",
                  image: "/vehicles/jcb.webp",
                },
                {
                  name: "Bus",
                  type: "PASSENGER VEHICLE",
                  image: "/vehicles/bus.webp",
                },
              ].map((vehicle, index) => (
                <motion.div
                  key={vehicle.name}
                  initial={{ opacity: 0, y: 45, filter: "blur(12px)" }}
                  whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  viewport={{ once: false, amount: 0.15 }}
                  transition={{ duration: 0.7, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="relative group rounded-2xl overflow-hidden border border-red-500/25 bg-[#090909] shadow-[0_0_20px_rgba(255,0,0,0.08)] hover:border-red-500/70 hover:shadow-[0_0_35px_rgba(255,0,0,0.28)] transition-all duration-500"
                >
                  {/* VEHICLE IMAGE */}
                  <div className="relative w-full aspect-[16/10] overflow-hidden bg-black">
                    <img
                      src={vehicle.image}
                      alt={vehicle.name}
                      className="w-full h-full object-cover object-center scale-[1.08] group-hover:scale-[1.16] transition-transform duration-700"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                    <div className="absolute top-4 left-4">
                      <span className="text-[9px] tracking-[0.2em] text-white bg-red-600/80 backdrop-blur-md px-3 py-2 rounded-full border border-red-400/40">
                        {vehicle.type}
                      </span>
                    </div>
                  </div>

                  {/* VEHICLE DETAILS */}
                  <div className="relative p-5 border-t border-white/10">
                    <h4 className="text-lg sm:text-xl font-serif font-bold text-white group-hover:text-red-400 transition-colors duration-300">
                      {vehicle.name}
                    </h4>

                    <div className="mt-3 h-[2px] w-10 bg-red-600 group-hover:w-full transition-all duration-700 shadow-[0_0_10px_rgba(255,0,0,0.8)]" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* LOAN OPTIONS */}
      <section className="relative z-10 px-5 sm:px-8 py-28">

        <div className="max-w-7xl mx-auto">

          <motion.div
            initial={{ opacity: 0, y: 40, filter: "blur(15px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: false }}
            transition={{ duration: 1 }}
            className="text-center mb-16"
          >
            <p className="text-red-500 text-xs tracking-[0.4em] mb-4">
              FINANCIAL SOLUTIONS
            </p>
            <h2 className="text-4xl sm:text-6xl font-serif font-bold">
              OUR <span className="text-red-500">LOAN OPTIONS</span>
            </h2>
            <p className="text-gray-400 mt-5">
              Explore property and vehicle loan categories
            </p>
          </motion.div>

          {/* PROPERTY LOANS */}
          <motion.div
            initial={{ opacity: 0, filter: "blur(15px)", y: 40 }}
            whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.9 }}
          >
            <h3 className="text-2xl sm:text-3xl font-serif mb-8">
              Property <span className="text-red-500">Loans</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-20">
              {[
                "Residential Property Loan",
                "Commercial Property Loan",
                "Land & Plot Loan",
                "Mortgage Loan",
                "Property Against Loan",
                "Construction Loan",
              ].map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 35, filter: "blur(12px)" }}
                  whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  viewport={{ once: false }}
                  transition={{ delay: index * 0.1, duration: 0.7 }}
                  whileHover={{ y: -7, scale: 1.02 }}
                  className="group relative overflow-hidden rounded-2xl border border-red-500/20 bg-gradient-to-br from-[#151010]/90 via-[#090909]/95 to-[#050505]/95 backdrop-blur-2xl p-7 shadow-[0_0_25px_rgba(255,0,0,0.08)] hover:shadow-[0_0_35px_rgba(255,0,0,0.2)] transition-all"
                >
                  <div className="absolute -right-10 -top-10 w-28 h-28 bg-red-600/20 blur-3xl group-hover:bg-red-500/40" />
                  <div className="relative">
                    <span className="text-red-500 text-2xl">✦</span>
                    <h4 className="text-lg font-semibold mt-5">{item}</h4>
                    <p className="text-gray-500 text-xs mt-3 tracking-wider">
                      PROPERTY FINANCE
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* VEHICLE LOANS */}
          <motion.div
            initial={{ opacity: 0, filter: "blur(15px)", y: 40 }}
            whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.9 }}
          >
            <h3 className="text-2xl sm:text-3xl font-serif mb-8">
              Vehicle <span className="text-red-500">Loans</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                "Bike Loan",
                "Car Loan",
                "Used Car Loan",
                "Lorry Loan",
                "Mini Lorry Loan",
                "Bus Loan",
                "Commercial Vehicle Loan",
                "Heavy Vehicle Loan",
                "All Vehicle Loans",
              ].map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 35, filter: "blur(12px)" }}
                  whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  viewport={{ once: false }}
                  transition={{ delay: index * 0.1, duration: 0.7 }}
                  whileHover={{ y: -7, scale: 1.02 }}
                  className="group relative overflow-hidden rounded-2xl border border-red-500/20 bg-gradient-to-br from-[#151010]/90 via-[#090909]/95 to-[#050505]/95 backdrop-blur-2xl p-7 shadow-[0_0_25px_rgba(255,0,0,0.08)] hover:shadow-[0_0_35px_rgba(255,0,0,0.2)] transition-all"
                >
                  <div className="absolute -right-10 -top-10 w-28 h-28 bg-red-600/20 blur-3xl group-hover:bg-red-500/40" />
                  <div className="relative">
                    <span className="text-red-500 text-2xl">✦</span>
                    <h4 className="text-lg font-semibold mt-5">{item}</h4>
                    <p className="text-gray-500 text-xs mt-3 tracking-wider">
                      VEHICLE FINANCE
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </section>

      {/* CONTACT TEAM SECTION */}
      <section className="relative z-10 px-5 sm:px-8 py-28">

        <div className="max-w-7xl mx-auto">

          <motion.div
            initial={{ opacity: 0, y: 40, filter: "blur(15px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: false }}
            transition={{ duration: 1 }}
            className="text-center mb-16"
          >
            <p className="text-red-500 text-xs tracking-[0.4em] mb-4">
              WE ARE HERE TO HELP
            </p>
            <h2 className="text-4xl sm:text-6xl font-serif font-bold">
              CONTACT <span className="text-red-500">OUR TEAM</span>
            </h2>
            <p className="text-gray-400 mt-5">
              Connect with our team for your loan enquiries
            </p>
          </motion.div>

          {/* FEATURED RBSS PRASANTH CARD */}
          <motion.div
            initial={{ opacity: 0, y: 60, filter: "blur(20px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 1 }}
            className="relative max-w-4xl mx-auto mb-16 group"
          >
            <div className="absolute -inset-2 rounded-[2rem] bg-amber-500/20 blur-3xl group-hover:bg-amber-400/30 transition-all duration-700" />

            <div className="relative overflow-hidden rounded-[2rem] border border-amber-400/40 bg-gradient-to-br from-[#29200d] via-[#11100d] to-[#090909] backdrop-blur-2xl p-8 sm:p-12 shadow-[0_0_55px_rgba(212,175,55,0.18)]">

              <div className="absolute inset-0 bg-gradient-to-br from-amber-300/[0.12] via-transparent to-transparent pointer-events-none" />

              <div className="absolute -top-24 -right-20 w-64 h-64 bg-yellow-500/20 blur-[100px]" />

              <div className="relative text-center">

                <div className="inline-flex px-5 py-2 rounded-full border border-amber-400/40 bg-amber-400/10 text-amber-300 text-[10px] tracking-[0.35em] mb-7">
                  R.B.S.S FINANCE
                </div>

                <h3 className="text-3xl sm:text-5xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#fff4c2] via-[#e9c76a] to-[#b88628] drop-shadow-[0_0_18px_rgba(212,175,55,0.35)]">
                  RBSS Prasanth
                </h3>

                <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto my-7" />

                <div className="flex flex-wrap justify-center gap-4 mt-9">

                  <a
                    href="tel:8883999460"
                    className="px-7 py-3 rounded-full bg-gradient-to-r from-[#d9b65b] to-[#9b7024] text-white font-bold shadow-[0_0_25px_rgba(212,175,55,0.3)] hover:scale-105 transition"
                  >
                    CALL 8883999460
                  </a>

                  <a
                    href="https://wa.me/918883999460"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-7 py-3 rounded-full border border-amber-400/50 bg-white/[0.06] text-amber-200 backdrop-blur-xl hover:bg-amber-400/15 transition"
                  >
                    WHATSAPP
                  </a>

                  <a
                    href="tel:9342999460"
                    className="px-7 py-3 rounded-full bg-gradient-to-r from-[#d9b65b] to-[#9b7024] text-black font-bold shadow-[0_0_25px_rgba(212,175,55,0.3)] hover:scale-105 transition"
                  >
                    CALL 9342999460
                  </a>

                  <a
                    href="https://wa.me/919342994460"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-7 py-3 rounded-full border border-amber-400/50 bg-white/[0.06] text-amber-200 backdrop-blur-xl hover:bg-amber-400/15 transition"
                  >
                    WHATSAPP
                  </a>

                </div>
              </div>
            </div>
          </motion.div>

          {/* OTHER 10 CONTACTS - PREMIUM BLACK RED GLASS */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {[
              { name: "RBSS Nishanth", phone: "7904631534" },
              { name: "K. Muthukumar", phone: "9843108530" },
              { name: "V. Anandhu", phone: "9344651160" },
              { name: "G. Muthu Kumar", phone: "9790670574" },
              { name: "Bonda Mani", phone: "8148877164" },
              { name: "S. Raja", phone: "8825734571" },
              { name: "R. Kiran", phone: "9626941103" },
              { name: "R. Kathirvel", phone: "9361495252" },
              { name: "B. Abishek", phone: "6369465520" },
              { name: "M. Mathi", phone: "9791227374" },
            ].map((person, index) => (
              <motion.div
                key={person.phone}
                initial={{
                  opacity: 0,
                  y: 35,
                  filter: "blur(12px)",
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.07,
                }}
                whileHover={{ y: -7, scale: 1.015 }}
                className="relative group overflow-hidden rounded-2xl border border-red-500/25 bg-gradient-to-br from-[#171010] via-[#090909] to-[#050505] p-5 sm:p-6 shadow-[0_0_22px_rgba(255,0,0,0.10)] hover:border-red-500/70 hover:shadow-[0_0_35px_rgba(255,0,0,0.30)] transition-all duration-500"
              >
                {/* RED GLOW */}
                <div className="absolute -top-16 -right-12 w-40 h-40 rounded-full bg-red-600/15 blur-[65px] group-hover:bg-red-600/30 transition-all duration-700" />

                {/* SHINE EFFECT */}
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full bg-gradient-to-r from-transparent via-white/[0.06] to-transparent transition-transform duration-1000 pointer-events-none" />

                <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-5">

                  {/* CONTACT DETAILS */}
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_12px_#ff0000]" />
                      <p className="text-[9px] tracking-[0.3em] text-red-400 font-semibold">
                        R.B.S.S FINANCE
                      </p>
                    </div>

                    <h3 className="text-lg sm:text-xl font-serif font-bold text-white group-hover:text-red-100 transition-colors">
                      {person.name}
                    </h3>

                    <p className="text-sm text-gray-400 mt-2 tracking-[0.12em]">
                      +91 {person.phone}
                    </p>

                    <div className="mt-4 h-[2px] w-12 bg-gradient-to-r from-red-600 to-transparent group-hover:w-28 transition-all duration-500" />
                  </div>

                  {/* ACTION BUTTONS */}
                  <div className="flex items-center gap-3 sm:flex-col sm:items-stretch">

                    <a
                      href={`tel:${person.phone}`}
                      className="flex-1 text-center px-5 py-3 rounded-xl bg-gradient-to-r from-red-700 to-red-500 text-white text-[11px] font-bold tracking-[0.15em] shadow-[0_0_18px_rgba(255,0,0,0.22)] hover:shadow-[0_0_28px_rgba(255,0,0,0.55)] hover:from-red-600 hover:to-red-400 transition-all duration-300"
                    >
                      ☎ CALL
                    </a>

                    <a
                      href={`https://wa.me/91${person.phone}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center px-5 py-3 rounded-xl border border-red-500/50 bg-white/[0.04] text-white text-[11px] font-bold tracking-[0.12em] hover:bg-red-600/15 hover:border-red-400 hover:shadow-[0_0_22px_rgba(255,0,0,0.3)] transition-all duration-300"
                    >
                      WHATSAPP ↗
                    </a>

                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* OFFICE LOCATION - PREMIUM BLACK RED GLASS */}
        <motion.div
          initial={{ opacity: 0, y: 45, filter: "blur(15px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.9 }}
          className="relative mt-20 mx-auto max-w-7xl group grid grid-cols-1 md:grid-cols-2 gap-8 items-center overflow-hidden rounded-3xl border border-red-500/30 bg-gradient-to-br from-[#170909] via-[#090909] to-[#030303] p-5 sm:p-8 md:p-10 shadow-[0_0_30px_rgba(255,0,0,0.12)] hover:border-red-500/60 hover:shadow-[0_0_45px_rgba(255,0,0,0.28)] transition-all duration-700"
        >
          {/* AMBIENT GLOW */}
          <div className="absolute -top-24 -left-20 w-72 h-72 rounded-full bg-red-600/15 blur-[100px] pointer-events-none" />
          <div className="absolute -bottom-24 right-0 w-64 h-64 rounded-full bg-red-600/10 blur-[100px] pointer-events-none" />

          {/* SHINE */}
          <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full bg-gradient-to-r from-transparent via-white/[0.04] to-transparent transition-transform duration-[1400ms] pointer-events-none" />

          {/* LOCATION DETAILS */}
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-5">
              <span className="w-8 h-[2px] bg-red-500 shadow-[0_0_12px_#ff1010]" />
              <p className="text-[10px] sm:text-xs tracking-[0.35em] text-red-400 font-semibold">
                FIND US HERE
              </p>
            </div>

            <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-white leading-tight">
              OUR OFFICE
              <span className="block text-red-500 mt-1 drop-shadow-[0_0_15px_rgba(255,0,0,0.35)]">
                LOCATION
              </span>
            </h3>

            <div className="w-16 h-[2px] bg-gradient-to-r from-red-600 to-transparent mt-6 mb-6" />

            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-11 h-11 rounded-xl border border-red-500/40 bg-red-500/10 flex items-center justify-center text-red-400 shadow-[0_0_15px_rgba(255,0,0,0.12)]">
                <span className="text-xl">⌖</span>
              </div>

              <div>
                <p className="text-[10px] tracking-[0.25em] text-gray-500 mb-2">
                  R.B.S.S FINANCE ADDRESS
                </p>
                <p className="text-sm sm:text-base leading-7 text-gray-200">
                  M.R. Radha Colony, Ariyamangalam Area,
                  Tiruchirappalli, Tamil Nadu – 620004.
                </p>
              </div>
            </div>

            <a
              href="https://maps.app.goo.gl/UE1EzQfkshDrxFqu5"
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn inline-flex items-center justify-center gap-3 mt-8 rounded-xl border border-red-500/50 bg-gradient-to-r from-red-700 to-red-600 px-7 py-4 text-xs font-bold tracking-[0.18em] text-white shadow-[0_0_20px_rgba(255,0,0,0.2)] hover:from-red-600 hover:to-red-500 hover:shadow-[0_0_32px_rgba(255,0,0,0.5)] hover:-translate-y-1 transition-all duration-300"
            >
              GET DIRECTIONS
              <span className="text-base group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform">
                ↗
              </span>
            </a>
          </div>

          {/* OFFICE IMAGE */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.5 }}
            className="relative z-10 group/image overflow-hidden rounded-2xl border border-red-500/30 bg-black shadow-[0_0_25px_rgba(255,0,0,0.15)]"
          >
            <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none" />

            <img
              src="/shop-image.jpeg"
              alt="R.B.S.S Finance Office"
              className="w-full h-[240px] sm:h-[300px] md:h-[340px] object-cover object-center group-hover/image:scale-110 transition-transform duration-700"
            />

            <div className="absolute bottom-4 left-4 z-20 rounded-lg border border-white/20 bg-black/60 backdrop-blur-md px-4 py-2">
              <p className="text-[9px] tracking-[0.25em] text-white font-semibold">
                R.B.S.S FINANCE
              </p>
            </div>
          </motion.div>
        </motion.div>

      </section>

    </main>
  );
}