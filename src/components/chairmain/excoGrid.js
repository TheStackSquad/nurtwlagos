// src/components/chairman/excoGrid.jsx
export default function ExcoGrid({ members }) {
  return (
    <section className="py-12">
      <h2 className="text-2xl font-bold text-primary mb-8">
        State Executive Council
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {members.map((member) => (
          <div
            key={member.id}
            className="group relative bg-surface rounded-[var(--radius-lg)] border border-border shadow-sm overflow-hidden flex flex-col items-center text-center transition-shadow duration-200 hover:shadow-md"
          >
            {/* Accent bar — pure CSS, zero network cost */}
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_100%] group-hover:animate-[shimmer_1.5s_linear_infinite]" />

            {/* Avatar well */}
            <div className="relative mt-8 mb-4">
              {/* Decorative ring — CSS only */}
              <div className="absolute inset-0 rounded-full scale-110 border-2 border-accent opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
              <img
                src={member.image}
                alt={member.name}
                width={96}
                height={96}
                loading="lazy"
                decoding="async"
                className="w-24 h-24 rounded-full object-cover border-2 border-accent relative z-10"
              />
            </div>

            {/* Body */}
            <div className="px-6 pb-6 flex flex-col items-center w-full">
              <h3 className="font-bold text-lg leading-tight">{member.name}</h3>
              <p className="text-sm text-primary font-semibold mt-1 mb-4">
                {member.role}
              </p>

              {/* Divider */}
              <div className="w-8 h-px bg-accent mb-4 group-hover:w-16 transition-all duration-200" />

              {/* Phone CTA */}
              
               <a href={`tel:${member.phone}`}
                className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-primary transition-colors duration-150"
              >
                {/* Inline SVG — no extra HTTP request */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="w-4 h-4 shrink-0"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.77 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6.29 6.29l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>{member.phone}</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}