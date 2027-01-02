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
  title: "Club Life",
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
  "https://wa.me/918421109812?text=Hi%2C%20I%27d%20like%20to%20know%20about%20upcoming%20events%20at%20Venkateshwara%20Health%20%26%20Fitness%20Club.";

type GalleryItem = {
  src: string;
  title: string;
  category: string;
  alt: string;
};

const featuredLead: GalleryItem = {
  src: "/gallery/first.jpeg.webp",
  category: "COMMUNITY",
  title: "Strength & Devotion",
  alt: "Lord Hanuman wall mural with Hanuman Chalisa lettering inside Venkateshwara Health & Fitness Club",
};

const featuredSlogans: GalleryItem[] = [
  {
    src: "/gallery/IMG_20270102_222441732.jpg.jpeg.webp",
    category: "MINDSET",
    title: "Fit Lifestyle — A Commitment",
    alt: "Wall slogan reading Fit Lifestyle, Not Just a Choice a Commitment",
  },
  {
    src: "/gallery/IMG_20270102_223500896.jpg.jpeg.webp",
    category: "CARDIO",
    title: "Enjoy Your Life",
    alt: "Wall slogan reading Enjoy Your Life, Run the Heart, Burn the Fat",
  },
];

const floorPairOne: GalleryItem[] = [
  {
    src: "/gallery/second.jpeg.webp",
    category: "EQUIPMENT",
    title: "Free Weights Floor",
    alt: "Dumbbell racks, curl bars and free weights training floor",
  },
  {
    src: "/gallery/IMG_20270102_222810026.jpg.jpeg.webp",
    category: "STRENGTH",
    title: "Main Training Floor",
    alt: "Main gym floor with benches, racks and wall slogan Fitness is Not a Destination, It is a Way Of Life",
  },
];

const portraitRowOne: GalleryItem[] = [
  {
    src: "/gallery/IMG_20270102_223320149.jpg.jpeg.webp",
    category: "FUNCTIONAL",
    title: "LED Functional Corridor",
    alt: "Functional training corridor with red and white chevron ceiling lights",
  },
  {
    src: "/gallery/IMG_20270102_223426678.jpg.jpeg.webp",
    category: "CARDIO",
    title: "Turf & Conditioning Lane",
    alt: "Green turf cardio lane with treadmill, spin bikes and ellipticals",
  },
  {
    src: "/gallery/IMG_20270102_222521788.jpg.jpeg.webp",
    category: "EQUIPMENT",
    title: "Dumbbell Rack & Mirror",
    alt: "Full dumbbell rack lined along the mirror wall",
  },
  {
    src: "/gallery/IMG_20270102_223038578.jpg.jpeg.webp",
    category: "TRAINING",
    title: "Upper Body Machine Zone",
    alt: "Strength training machines beneath geometric LED ceiling lighting",
  },
];

const floorPairTwo: GalleryItem[] = [
  {
    src: "/gallery/IMG_20270102_222752334.jpg.jpeg.webp",
    category: "STUDIO",
    title: "Functional Studio",
    alt: "Red and black plate-loaded machines in the functional studio area",
  },
  {
    src: "/gallery/IMG_20270102_222851898.jpg.jpeg.webp",
    category: "STRENGTH",
    title: "Plate-Loaded Machines",
    alt: "Row and lower-body plate-loaded machines on the training floor",
  },
];

const portraitRowTwo: GalleryItem[] = [
  {
    src: "/gallery/IMG_20270102_222953260.jpg.jpeg.webp",
    category: "EQUIPMENT",
    title: "Cable & Lat Station",
    alt: "Lat pulldown and dual cable station along the blue club wall",
  },
  {
    src: "/gallery/IMG_20270102_223235912.jpg.jpeg.webp",
    category: "CARDIO",
    title: "Curved Treadmill Line",
    alt: "Row of curved manual treadmills and elliptical machines",
  },
  {
    src: "/gallery/IMG_20270102_223255299.jpg.jpeg.webp",
    category: "CONDITIONING",
    title: "Spin Bike Zone",
    alt: "Indoor cycling spin bikes in front of the mirrored wall",
  },
];

function GalleryCard({
  item,
  className = "",
  eager = false,
}: {
  item: GalleryItem;
  className?: string;
  eager?: boolean;
}) {
  return (
    <figure className={`club-gallery-card ${className}`.trim()}>
      <img
        src={item.src}
        alt={item.alt}
        loading={eager ? "eager" : "lazy"}
      />
      <figcaption>
        <span>{item.category}</span>
        <strong>{item.title}</strong>
      </figcaption>
    </figure>
  );
}

function displayDate(value: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(`${value}T12:00:00`));
}

export default async function ClubLifePage() {
  const eventEntries = await cms.getEntries("events");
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
            A real look inside Venkateshwara Health &amp; Fitness Club — from
            our signature wall murals and slogans to the strength floor,
            machines and cardio zones.
          </p>
        </div>

        <div className="club-gallery-stack">
          <div className="gallery-featured-row">
            <GalleryCard
              item={featuredLead}
              className="gallery-featured-lead"
              eager
            />
            <div className="gallery-featured-stack">
              {featuredSlogans.map((item) => (
                <GalleryCard
                  key={item.src}
                  item={item}
                  className="gallery-wide-card"
                  eager
                />
              ))}
            </div>
          </div>

          <div className="gallery-pair-row">
            {floorPairOne.map((item) => (
              <GalleryCard
                key={item.src}
                item={item}
                className="gallery-wide-card"
              />
            ))}
          </div>

          <div className="gallery-portrait-four">
            {portraitRowOne.map((item) => (
              <GalleryCard
                key={item.src}
                item={item}
                className="gallery-portrait-card"
              />
            ))}
          </div>

          <div className="gallery-pair-row">
            {floorPairTwo.map((item) => (
              <GalleryCard
                key={item.src}
                item={item}
                className="gallery-wide-card"
              />
            ))}
          </div>

          <div className="gallery-portrait-three">
            {portraitRowTwo.map((item) => (
              <GalleryCard
                key={item.src}
                item={item}
                className="gallery-portrait-card"
              />
            ))}
          </div>
        </div>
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
        <a href="tel:+918421109812">+91 84211 09812</a>
        <span>ICHALKARANJI · MAHARASHTRA</span>
      </footer>
    </main>
  );
}
