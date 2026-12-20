import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  MapPin,
} from "lucide-react";
import { cms } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Club Life | Venkateshwara Health & Fitness Club",
  description:
    "Explore the training floor, equipment and community at Venkateshwara Health & Fitness Club in Ichalkaranji, and see upcoming club events.",
  alternates: {
    canonical: '/club-life',
  },
  openGraph: {
    title: 'Club Life | Venkateshwara Health & Fitness Club',
    description:
      'Explore the training floor, equipment and community at Venkateshwara Health & Fitness Club in Ichalkaranji, and see upcoming club events.',
    url: '/club-life',
  },
};

const whatsappUrl =
  "https://wa.me/918390821930?text=Hi%2C%20I%27d%20like%20to%20know%20about%20upcoming%20events%20at%20Venkateshwara%20Health%20%26%20Fitness%20Club.";

function displayDate(value: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(`${value}T12:00:00`));
}

export default async function ClubLifePage() {
  const [galleryEntries, eventEntries] = await Promise.all([
    cms.getEntries("gallery"),
    cms.getEntries("events"),
  ]);
  const gallery = galleryEntries
    .filter((entry) => entry.data.status === "published")
    .sort((a, b) => a.data.order - b.data.order);
  const events = eventEntries
    .filter((entry) => entry.data.status === "published")
    .sort((a, b) => a.data.eventDate.localeCompare(b.data.eventDate));

  return (
    <main className="club-life-page">
      <header className="site-header club-life-header">
        <Link
          className="brand"
          href="/#home"
          aria-label="Venkateshwara Health and Fitness Club home"
        >
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-5nRiX0yYFKEHwGWgR2plhstD3dcHDu.png"
            alt="Venkateshwara Health and Fitness Club emblem"
          />
          <span>
            <strong>VENKATESHWARA</strong>
            <small>HEALTH & FITNESS CLUB · ICHALKARANJI</small>
          </span>
        </Link>
        <nav
          className="nav-links club-life-nav"
          aria-label="Club Life navigation"
        >
          <Link href="/#programs">PROGRAMS</Link>
          <Link href="/#membership">MEMBERSHIP</Link>
          <Link className="nav-cta" href="/#contact">
            BOOK A VISIT <ArrowUpRight size={15} />
          </Link>
        </nav>
      </header>

      <section className="club-life-hero">
        <div
          className="club-life-hero-image"
          role="img"
          aria-label="Fitness training floor with gym equipment"
        />
        <div className="club-life-hero-copy">
          <Link className="club-back-link" href="/#home">
            <ArrowLeft size={15} /> BACK TO HOME
          </Link>
          <p className="eyebrow">
            <span /> INSIDE THE CLUB · ICHALKARANJI
          </p>
          <h1>
            THIS IS{" "}
            <em>
              CLUB <br /> LIFE.
            </em>
          </h1>

          <p className="club-life-lede">
            A closer look at the space, the people and the moments that make
            showing up feel good.
          </p>
          <a className="button button-orange" href="#gallery">
            EXPLORE THE GALLERY <ArrowRight size={16} />
          </a>
        </div>
        <span className="club-hero-index">VENKATESHWARA / 2004—2026</span>
      </section>

      <section id="gallery" className="club-gallery-section">
        <div className="club-section-heading">
          <div>
            <p className="eyebrow">
              <span /> THE SPACE, IN MOTION
            </p>
            <h2>
              MADE FOR
              <br />
              <em>YOUR NEXT REP.</em>
            </h2>
          </div>
          <p>
            Take a look around the gym floor, training zones and community.
            These starter images are illustrative; swap them for your
            club&apos;s own photos in the CMS gallery.
          </p>
        </div>
        <div className="club-gallery-grid">
          {gallery.map((photo, index) => (
            <figure
              className={`club-gallery-card gallery-card-${index % 6}`}
              key={photo.slug}
            >
              <img
                src={photo.data.image}
                alt={photo.data.alt}
                loading={index > 1 ? "lazy" : "eager"}
              />
              <figcaption>
                <span>{photo.data.category}</span>
                <strong>{photo.title}</strong>
              </figcaption>
            </figure>
          ))}
        </div>
        {gallery.length === 0 && (
          <p className="club-empty-note">
            The gallery is being updated. Check back soon for a look inside the
            club.
          </p>
        )}
      </section>

      <section id="events" className="club-events-section">
        <div className="club-events-heading">
          <div>
            <p className="eyebrow">
              <span /> MORE THAN A WORKOUT
            </p>
            <h2>
              GOOD THINGS
              <br />
              <em>HAPPEN HERE.</em>
            </h2>
          </div>
          <p>
            Workshops, challenges and community sessions are listed here as the
            club announces them.
          </p>
        </div>
        {events.length > 0 ? (
          <div className="club-event-list">
            {events.map((event) => (
              <article className="event-card" key={event.slug}>
                {event.data.image && (
                  <img src={event.data.image} alt="" loading="lazy" />
                )}
                <div className="event-card-date">
                  <CalendarDays size={17} />
                  <time dateTime={event.data.eventDate}>
                    {displayDate(event.data.eventDate)}
                  </time>
                </div>
                <div className="event-card-copy">
                  <span>{event.data.type}</span>
                  <h3>{event.title}</h3>
                  <p>{event.data.description}</p>
                  <small>
                    <MapPin size={13} /> {event.data.location}
                    {event.data.eventTime ? ` · ${event.data.eventTime}` : ""}
                  </small>
                </div>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Ask about ${event.title}`}
                >
                  <ArrowUpRight size={19} />
                </a>
              </article>
            ))}
          </div>
        ) : (
          <div className="club-events-empty">
            <CalendarDays size={21} />
            <div>
              <strong>THE NEXT ONE ISN&apos;T ON THE CALENDAR YET.</strong>
              <p>
                Message the club to ask about upcoming workshops, challenges and
                community sessions.
              </p>
            </div>
            <a
              className="button button-outline"
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
            >
              ASK ABOUT EVENTS <ArrowUpRight size={15} />
            </a>
          </div>
        )}
      </section>

      <section className="club-visit-cta">
        <p className="eyebrow">
          <span /> YOUR FIRST VISIT
        </p>
        <h2>
          THE BEST VIEW
          <br />
          IS <em>FROM INSIDE.</em>
        </h2>
        <p>Come by, meet the team and see if the club feels right for you.</p>
        <Link className="button button-orange" href="/#contact">
          PLAN A VISIT <ArrowRight size={16} />
        </Link>
      </section>

      <footer className="club-life-footer">
        <Link href="/#home">
          <ArrowLeft size={14} /> VENKATESHWARA HEALTH & FITNESS CLUB
        </Link>
        <a href="tel:+918390821930">+91 83908 21930</a>
        <span>ICHALKARANJI · MAHARASHTRA</span>
      </footer>
    </main>
  );
}
