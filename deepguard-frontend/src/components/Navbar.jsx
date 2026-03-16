export default function Navbar() {

  return (

    <nav className="w-full backdrop-blur-md bg-white/5 border-b border-white/10 px-10 py-4 flex justify-between items-center">

      <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 text-transparent bg-clip-text">
        DeepGuard AI
      </h1>

      <div className="flex gap-8 text-slate-300">

        <a className="hover:text-white transition">Home</a>
        <a className="hover:text-white transition">How it Works</a>
        <a className="hover:text-white transition">FAQ</a>
        <a className="hover:text-white transition">GitHub</a>

      </div>

    </nav>

  );

}