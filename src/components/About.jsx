export default function About() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center justify-center px-6 py-32 bg-black overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-blue-900/20" />
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-purple-600/20 blur-[200px]" />
      <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-blue-600/20 blur-[200px]" />

      {/* Card */}
      <div className="relative z-10 max-w-4xl w-full rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-10 md:p-16 text-center shadow-[0_0_80px_rgba(168,85,247,0.15)]">

        <p className="text-purple-400 tracking-widest text-sm mb-4">
          [ ABOUT ME ]
        </p>

        <h2 className="text-4xl md:text-5xl font-bold text-white mb-10">
          Who I Am
        </h2>

        {/* Profile Center */}
        <div className="flex justify-center mb-10">
          <div className="relative">

            {/* Glow */}
            <div className="absolute inset-0 rounded-full bg-purple-500 blur-2xl opacity-40 scale-110" />

            {/* Fixed Circle Frame */}
            <div className="relative w-44 h-44 md:w-52 md:h-52 rounded-full overflow-hidden border-4 border-purple-500/40 shadow-[0_0_40px_rgba(168,85,247,0.6)]">

              {/* Profile Image */}
              <img
                src="/profile.jpeg"
                alt="Sri Ram Teja"
                className="absolute inset-0 w-full h-full object-cover"
                style={{
                  objectPosition: "center center",
                  transform: "translate(-18px, 26px) scale(1.25)",
                  transformOrigin: "center center",
                }}
              />

            </div>
          </div>
        </div>

        {/* Content Below Photo */}
        <div className="text-gray-300 leading-relaxed text-lg max-w-2xl mx-auto text-center">

          {/* Who I Am */}
          <div className="mb-8">
            <p>
              I'm <span className="text-white font-semibold">Sri Ram Teja</span>, a
              Computer Science graduate passionate about building full-stack web
              applications and AI-powered solutions that solve real-world problems.
            </p>
          </div>

          {/* What I Build */}
          <div className="mb-8">
            <h3 className="text-white text-2xl font-semibold mb-3">
              What I Build
            </h3>
            <p>
              I've built projects like{" "}
              <span className="text-purple-400 font-medium">FoodBridge AI</span>,{" "}
              <span className="text-purple-400 font-medium">FraudShield AI</span>, and{" "}
              <span className="text-purple-400 font-medium">BankBot</span>, where I
              worked on everything from responsive frontends and REST APIs to
              backend systems and AI integration.
            </p>
          </div>

          {/* My Focus */}
          <div>
            <h3 className="text-white text-2xl font-semibold mb-3">
              My Focus
            </h3>
            <p>
              I enjoy creating software that's scalable, user-friendly, and
              reliable—while continuously learning new technologies and
              improving with every project.
            </p>
          </div>

          {/* Closing Quote */}
          <p className="mt-10 text-center text-purple-300 italic text-base">
            “Building ideas into real-world products.”
          </p>

        </div>
      </div>
    </section>
  );
}