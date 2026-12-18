import Link from "next/link";

export default function NotFound() {
  return (
    <div className="bg-white min-h-[70vh] text-[#242424] font-sans flex items-center justify-center px-4 py-20">
      <div className="text-center max-w-lg">
        <div className="text-xs font-black uppercase tracking-widest text-[#0067b8] mb-4">404 · Page Not Found</div>
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight mb-4">This page does not exist</h1>
        <p className="text-sm md:text-base text-[#505050] font-medium leading-relaxed mb-8">
          The link may be old or mistyped. Explore live projects, services and certificates instead.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/projects" className="bg-[#0067b8] text-white font-black text-xs uppercase tracking-widest px-7 py-3.5 rounded-full">View Projects</Link>
          <Link href="/services" className="border border-gray-300 font-black text-xs uppercase tracking-widest px-7 py-3.5 rounded-full">Services</Link>
          <Link href="/contact" className="border border-gray-300 font-black text-xs uppercase tracking-widest px-7 py-3.5 rounded-full">Contact</Link>
        </div>
      </div>
    </div>
  );
}
