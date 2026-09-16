export default function HeroCard() {
  return (
    <div className="relative p-[2px] rounded-3xl bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-400 shadow-[0_0_40px_rgba(168,85,247,0.4)]">

      {/* Inner Card */}
      <div className="relative w-[80vw] max-w-3xl h-[60vh] bg-[#05050a] rounded-3xl flex items-center justify-center overflow-hidden">

        {/* Purple Glow */}
        <div className="absolute w-72 h-72 bg-purple-500/30 blur-[90px] rounded-full" />

        {/* Profile Image */}
        <img
          src="/profile.jpeg"
          alt="Sri Ram Teja"
          className="
            relative z-10
            w-56 h-56 md:w-64 md:h-64
            rounded-full
            object-cover object-top
            border-4 border-purple-500/40
            shadow-[0_0_40px_rgba(168,85,247,0.6)]
            transition-transform duration-500 hover:scale-105
          "
        />

        {/* Left Bubble */}
        <div className="absolute left-6 top-1/3 bg-black/80 text-white px-4 py-2 rounded-xl border border-white/10 shadow-lg animate-bounceSlow">
          Hey, welcome! 👋
        </div>

        {/* Right Bubble */}
        <div className="absolute right-6 bottom-1/3 bg-black/80 text-white px-4 py-2 rounded-xl border border-white/10 shadow-lg animate-bounceSlow">
          Let's build something cool 🚀
        </div>

      </div>
    </div>
  );
}