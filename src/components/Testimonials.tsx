import { useEffect, useRef, useState } from "react";

const testimonials = [
  {
    id: 1,
    name: "Jean Marie Ndimbira",
    location: "Namibia",
    quote: "It was the first time for me to be introduced to bitcoin in an elaborate way. I understood the stuff and I enjoyed Real's course."
  },
  {
    id: 2,
    name: "Carmen Chang",
    location: "Lauderhill, Florida, USA",
    quote: "I took the Bitcoin 101 seminar with Mr Real in January 2022. It gave me a better understanding of how Bitcoin works as a monetary system. I highly recommend taking the course."
  },
  {
    id: 3,
    name: "Patrick David",
    location: "Brooklyn, NY",
    quote: "I've taken Real's Bitcoin & Crypto 101 course and it was a true learning experience. From terms to strategy and coming to a concrete understanding as to where we are moving towards in this new market. I will continuously encourage all that wish to learn, to seek out his courses. You will not regret it."
  },
  {
    id: 4,
    name: "Patrizio Sanzari",
    location: "Montreal, Canada",
    quote: "Real's three-weekend course was a great introduction to the Bitcoin and Crypto world, and I left feeling less intimidated about the topic at hand. It provided an in-depth understanding of what cryptocurrency is and how Bitcoin and cryptocurrency works. I am looking forward to taking more classes, and I highly recommend this one."
  },
  {
    id: 5,
    name: "Miki Jahkar",
    location: "Montréal, Canada",
    quote: "I was always interested in investing in Bitcoin, but I intimidated by the confusing information available online. This course was perfect for me, it allowed me to learn and understand the history of bitcoin, it also gave me the tools and the confidence to invest for my benefit. This course is highly informative yet it is simple and unpretentious - I highly recommend it!"
  },
  {
    id: 6,
    name: "Dorian King",
    location: "",
    quote: "One conversation with Real kickstarted my crypto journey. Prior to signing up for his beginner course, my curiosity was peaking and my limited learnings came from scattered information on the web. I needed guidance and I needed to learn the basics. Real's Bitcoin & Crypto 101 Seminar gave me the education I needed to gain understanding, clarity and direction. Most importantly I gained the confidence to put plans into action. I've since formulated my own investment strategy and am now on the road to setting up my family for a successful future. I'm thankful and I highly recommend The Real Crypto Academy"
  }
];

const AUTO_ADVANCE_MS = 8000;
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function moveSlide(track: HTMLDivElement, direction: -1 | 1, animate = false) {
  const width = track.getBoundingClientRect().width;
  if (!width) return;

  const current = Math.round(track.scrollLeft / width);
  const next = (current + direction + testimonials.length) % testimonials.length;
  const adjacent = Math.abs(next - current) === 1;

  track.scrollTo({ left: next * width, behavior: animate && adjacent ? "smooth" : "auto" });
}

export default function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    if (paused || !track) return;

    const motion = window.matchMedia(REDUCED_MOTION);
    let interval: number | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      window.clearInterval(interval);
      if (entry.intersectionRatio < .25) return;

      interval = window.setInterval(() => {
        if (!motion.matches && !document.hidden && !track.matches(":hover")) {
          moveSlide(track, 1, true);
        }
      }, AUTO_ADVANCE_MS);
    }, { threshold: .25 });

    observer.observe(track);
    return () => {
      window.clearInterval(interval);
      observer.disconnect();
    };
  }, [paused]);

  return (
    <section className="store-section store-section-muted" aria-labelledby="testimonials" aria-roledescription="carousel">
      <div className="store-wrap">
        <h2 className="store-heading" id="testimonials" tabIndex={-1}>What students said</h2>
        <p className="mt-3 text-sm text-[var(--secondary-text)]">From Mr Real’s 2022 Bitcoin 101 seminars.</p>
        <p className="sr-only" id="testimonial-navigation">Use the left and right arrow keys to browse the testimonials.</p>

        <div
          className="testimonial-track mt-6 border-t border-white/10 pt-6"
          ref={trackRef}
          role="group"
          aria-label="Testimonials"
          aria-describedby="testimonial-navigation"
          tabIndex={0}
          onFocus={() => setPaused(true)}
          onPointerDown={() => setPaused(true)}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
              event.preventDefault();
              moveSlide(event.currentTarget, event.key === "ArrowLeft" ? -1 : 1);
            }
          }}
        >
          {testimonials.map((testimonial) => (
            <figure key={testimonial.id} className="testimonial-slide">
              <blockquote className="max-w-3xl text-base leading-relaxed text-[var(--secondary-text)] sm:text-lg">
                <p>“{testimonial.quote}”</p>
              </blockquote>
              <figcaption className="mt-5 text-sm">
                <span className="block font-semibold text-white">{testimonial.name}</span>
                {testimonial.location && (
                  <span className="mt-1 block text-[var(--muted-text)]">{testimonial.location}</span>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
