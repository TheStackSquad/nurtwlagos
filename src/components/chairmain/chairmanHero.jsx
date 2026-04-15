// src/components/chairman/chairmanHero.jsx

export default function ChairmanHero({ data }) {
  return (
    <section className="bg-primary text-white rounded-[var(--radius-lg)] p-12 flex flex-col md:flex-row items-center gap-12">
      <div className="flex-1 space-y-6">
        <span className="text-accent font-bold uppercase tracking-widest text-sm">
          State Chairman
        </span>
        <h1 className="text-5xl font-extrabold">{data.name}</h1>
        <p className="text-lg text-white/90 leading-relaxed italic border-l-4 border-accent pl-4">
          "{data.vision}"
        </p>
        <p className="text-white/80">{data.bio}</p>
        <a
          href={`mailto:${data.contact}`}
          className="inline-block bg-accent text-primary px-8 py-3 font-bold rounded-[var(--radius-sm)] hover:bg-white transition-colors"
        >
          Contact Office
        </a>
      </div>
      <div className="relative w-full md:w-1/3 aspect-square rounded-[var(--radius-lg)] overflow-hidden border-4 border-white/20">
        <img
          src={data.image}
          alt={data.name}
          className="object-cover w-full h-full"
        />
      </div>
    </section>
  );
}
