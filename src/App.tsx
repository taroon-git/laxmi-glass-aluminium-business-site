import { useEffect, type FormEvent } from 'react';

const phone = '+91 7906232665';
const secondaryPhone = '+91 8920912449';
const cleanPhone = '917906232665';
const secondaryCleanPhone = '918920912449';
const email = 'laxmi2glass@gmail.com';
const visitorNotificationEmail = 'sharmatarun7827@gmail.com';
const address = 'GGXV+9VV, opposite the temple, behind the petrol pump, Milan Vihar, Dadri, Uttar Pradesh 203207';
const mapCoordinates = '28.548438,77.544120';
const whatsappMessage = encodeURIComponent(
  'Namaste Laxmi Glass & Aluminium House, mujhe glass/aluminium work ke liye enquiry karni hai.',
);
const whatsappChannel = 'https://whatsapp.com/channel/0029VbCQLn6Lo4hgysQeQo0I';
const whatsappGroup = 'https://chat.whatsapp.com/FdOMav8Ygcf0E7WbyOKMsf';
const googleBusinessLink =
  `https://www.google.com/maps/search/?api=1&query=${mapCoordinates}`;

const navItems = [
  ['About', '#about'],
  ['Services', '#services'],
  ['Projects', '#projects'],
  ['Highlights', '#videos'],
  ['Catalogue', '#catalogue'],
  ['Reviews', '#reviews'],
  ['Contact', '#contact'],
];

const heroSlides = [
  '/images/old-site/slide1.jpg',
  '/images/old-site/slide2.jpg',
  '/images/old-site/slide3.jpg',
  '/images/old-site/slide4.jpg',
  '/images/old-site/slide5.jpg',
];

const services = [
  ['Aluminium Windows', 'Sliding, fixed, and custom aluminium windows for homes, shops, and offices.', '/images/projects/aluminium-windows.jpg'],
  ['Window Glass', 'Toughened glass, partitions, railing glass, and clean replacement work.', '/images/projects/window-glass.jpg'],
  ['ACP Sheet', 'Modern ACP cladding and panel work for shop fronts and exterior elevations.', '/images/projects/acp.jpg'],
  ['UPVC Windows', 'Weather-resistant UPVC window solutions with neat finishing.', '/images/projects/upvc-windows.jpg'],
  ['Shop Front Glass', 'Premium showroom entrances with strong glass and aluminium framing.', '/images/projects/p1.jpg'],
  ['Interior Partitions', 'Office cabins, room dividers, and modern glass partition systems.', '/images/projects/p4.jpg'],
];

const benefits = [
  'Trusted local service',
  'Quality material',
  'Custom fitting',
  'Affordable pricing',
  'Fast service',
  'Residential and commercial expertise',
];

const projects = [
  ['Building Glass Work', 'Commercial glass elevation and aluminium framing.', '/images/projects/p1.jpg', 'Commercial'],
  ['Aluminium Window', 'Clean-finish aluminium window installation.', '/images/projects/p2.jpg', 'Residential'],
  ['Glass Railing', 'Modern railing and stair glass detailing.', '/images/projects/p3.jpg', 'Premium'],
  ['Office Partition', 'Glass partition setup for workplace interiors.', '/images/projects/p4.jpg', 'Office'],
  ['Sliding Window Work', 'Smooth aluminium sliding window solutions.', '/images/projects/aluminium-windows.jpg', 'Windows'],
  ['ACP Front Design', 'ACP sheet cladding for a sharper business facade.', '/images/projects/acp.jpg', 'ACP'],
];

const workHighlights = [
  ['Shop front glass finish', 'Premium frontage work for a clean commercial first impression.', '/images/old-site/slide1.jpg'],
  ['Aluminium window installation', 'Smooth sliding systems with accurate measurement and clean edges.', '/images/old-site/slide2.jpg'],
  ['ACP panel elevation', 'Modern panel finish for shops, offices, and exterior branding.', '/images/projects/acp.jpg'],
];

const reviews = [
  ['Mohit', 'Dadri', 'Best glasses and clean fitting. Work completed neatly.', '5.0'],
  ['Ravi', 'Gautam Buddha Nagar', 'Best windows. Aluminium work quality is very good.', '5.0'],
  ['Laxmi', 'Local customer', 'Good service and helpful team.', '5.0'],
  ['Shop Owner', 'Pink City Colony', 'Shop front glass looks premium and strong.', '5.0'],
];

const cataloguePages = [
  '/catalogue/previews/acp-page-01.jpg',
  '/catalogue/previews/acp-page-02.jpg',
  '/catalogue/previews/acp-page-03.jpg',
  '/catalogue/previews/acp-page-04.jpg',
];

const updates = [
  ['Today', 'Free site discussion available for Dadri and nearby areas'],
  ['This week', 'ACP sheet catalogue is ready for online view and download'],
  ['Fast reply', 'WhatsApp photo/video enquiry supported for measurements'],
];

function getVisitorId() {
  try {
    const existingId = window.localStorage.getItem('laxmiVisitorId');

    if (existingId) {
      return existingId;
    }

    const visitorId = window.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    window.localStorage.setItem('laxmiVisitorId', visitorId);

    return visitorId;
  } catch {
    return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  }
}

function submitVisitorNotification() {
  const isLocalHost = ['localhost', '127.0.0.1', '::1'].includes(window.location.hostname);

  if (isLocalHost) {
    return;
  }

  try {
    if (window.sessionStorage.getItem('laxmiVisitNotificationSent') === 'true') {
      return;
    }

    window.sessionStorage.setItem('laxmiVisitNotificationSent', 'true');
  } catch {
    // Continue without session storage; the visit is still useful on locked-down browsers.
  }

  const visitorDetails = new URLSearchParams({
    'form-name': 'visitor-notification',
    ownerEmail: visitorNotificationEmail,
    visitedAt: new Date().toISOString(),
    pageUrl: window.location.href,
    pageTitle: document.title,
    referrer: document.referrer || 'Direct visit',
    visitorId: getVisitorId(),
    userAgent: window.navigator.userAgent,
    language: window.navigator.language,
    viewport: `${window.innerWidth}x${window.innerHeight}`,
  });

  window.fetch('/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: visitorDetails.toString(),
    keepalive: true,
  }).catch(() => {
    try {
      window.sessionStorage.removeItem('laxmiVisitNotificationSent');
    } catch {
      // Nothing else to do if storage is blocked.
    }
  });
}

function App() {
  useEffect(() => {
    submitVisitorNotification();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Videos />
        <Catalogue />
        <BrandAmbassador />
        <WhyChooseUs />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <a
        className="floating-whatsapp"
        href={`https://wa.me/${secondaryCleanPhone}?text=${whatsappMessage}`}
        aria-label="Chat on WhatsApp"
      >
        WA
      </a>
    </div>
  );
}

function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/82 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8" aria-label="Primary navigation">
        <a href="#home" className="flex min-w-0 items-center gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded border border-cyan-200/30 bg-white">
            <img src="/images/old-site/logo.png" alt="Laxmi Glass & Aluminium House logo" className="h-full w-full object-cover" />
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block text-sm font-bold sm:text-base">Laxmi Glass & Aluminium House</span>
            <span className="block text-xs text-cyan-100/70">Dadri, Gautam Buddha Nagar</span>
          </span>
        </a>

        <div className="hidden items-center gap-5 lg:flex">
          {navItems.map(([label, href]) => (
            <a key={label} href={href} className="text-sm font-medium text-slate-200 transition hover:text-cyan-200">
              {label}
            </a>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <a className="hidden rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white transition hover:border-cyan-200 hover:text-cyan-100 sm:inline-flex" href={`tel:${secondaryCleanPhone}`}>
            Call
          </a>
          <a className="rounded-full bg-cyan-300 px-4 py-2 text-sm font-bold text-slate-950 transition hover:bg-white" href={`https://wa.me/${secondaryCleanPhone}?text=${whatsappMessage}`}>
            WhatsApp
          </a>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative isolate flex min-h-screen items-center overflow-hidden pt-24">
      <div className="absolute inset-0 -z-10 hero-grid" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_25%_20%,rgba(103,232,249,0.20),transparent_28%),radial-gradient(circle_at_80%_35%,rgba(255,255,255,0.12),transparent_30%),linear-gradient(135deg,#020617_0%,#0f172a_46%,#111827_100%)]" />

      <div className="mx-auto grid w-full max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1fr] lg:px-8">
        <div className="max-w-3xl">
          <p className="mb-5 inline-flex rounded-full border border-cyan-100/20 bg-white/10 px-4 py-2 text-sm font-semibold text-cyan-100 backdrop-blur">
            Dadri ka trusted glass aur aluminium specialist
          </p>
          <h1 className="text-4xl font-black leading-tight tracking-normal text-white sm:text-5xl lg:text-7xl">
            Laxmi Glass & Aluminium House
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200 sm:text-xl">
            Premium aluminium, glass, ACP, UPVC, mirror, shop front, and interior partition solutions for homes and businesses in Dadri.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a className="rounded-full bg-cyan-300 px-6 py-3 text-center font-bold text-slate-950 shadow-lg shadow-cyan-950/30 transition hover:bg-white" href={`tel:${secondaryCleanPhone}`}>
              Call Now
            </a>
            <a className="rounded-full border border-white/20 px-6 py-3 text-center font-bold text-white transition hover:border-cyan-200 hover:text-cyan-100" href={`https://wa.me/${secondaryCleanPhone}?text=${whatsappMessage}`}>
              WhatsApp
            </a>
            <a className="rounded-full border border-white/20 bg-white/10 px-6 py-3 text-center font-bold text-white backdrop-blur transition hover:border-white/40" href="#catalogue">
              View Catalogue
            </a>
          </div>
          <div className="mt-8 grid gap-3 text-sm text-slate-300 sm:grid-cols-3">
            {updates.map(([label, copy]) => (
              <div key={label} className="rounded border border-white/10 bg-white/5 p-4 backdrop-blur">
                <p className="font-black text-cyan-100">{label}</p>
                <p className="mt-1 leading-5">{copy}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-media glass-panel relative mx-auto w-full max-w-xl overflow-hidden p-3">
          <div className="slide-stack">
            <video
              className="hero-showcase-video"
              src="/videos/laxmi-project-showcase.mp4"
              poster="/images/old-site/slide1.jpg"
              autoPlay
              muted
              loop
              playsInline
            />
          </div>
          <div className="absolute bottom-5 left-5 right-5 rounded border border-white/15 bg-slate-950/70 p-5 backdrop-blur">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-100">Real project visuals</p>
            <p className="mt-2 text-2xl font-black text-white">Glass, aluminium, ACP and interior finishing.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section bg-white text-slate-950">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.75fr_1.25fr] lg:px-8">
        <div>
          <p className="eyebrow">About</p>
          <h2 className="section-title">Local workmanship for modern homes, shops, and offices.</h2>
        </div>
        <div className="space-y-5 text-lg leading-8 text-slate-700">
          <p>
            Laxmi Glass & Aluminium House provides reliable aluminium fabrication, glass work, ACP sheet, UPVC, mirror, and interior solutions across Dadri and Gautam Buddha Nagar.
          </p>
          <p>
            Every project is planned around accurate measurement, durable material, clean finishing, transparent pricing, and fast communication through call and WhatsApp.
          </p>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="section bg-slate-100 text-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="eyebrow">Services</p>
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="section-title max-w-2xl">Real services with real visual proof.</h2>
          <p className="max-w-md text-slate-600">Glass, aluminium, ACP, UPVC, and interior fitting work for residential and commercial projects.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(([service, copy, image], index) => (
            <article key={service} className="service-card overflow-hidden p-0">
              <img src={image} alt={service} className="h-48 w-full object-cover" />
              <div className="p-5">
                <span className="text-sm font-black text-cyan-700">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="mt-4 text-xl font-black">{service}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{copy}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="section bg-white text-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="eyebrow">Real Projects</p>
        <h2 className="section-title mb-10 max-w-3xl">Portfolio photos from the existing business media library.</h2>
        <div className="project-grid">
          {projects.map(([title, copy, image, tag]) => (
            <article key={title} className="project-card">
              <img src={image} alt={title} />
              <div className="project-overlay">
                <span>{tag}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Videos() {
  return (
    <section id="videos" className="section bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="eyebrow text-cyan-100">Work Highlights</p>
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <h2 className="section-title max-w-3xl">Project visuals that show the finishing, material quality, and site confidence.</h2>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a className="rounded-full border border-white/15 px-5 py-3 text-center font-black text-white" href={whatsappChannel}>Follow Channel</a>
          </div>
        </div>
        <div className="mb-6 overflow-hidden rounded border border-white/10 bg-white/5 p-2 shadow-glass">
          <video
            className="showcase-player"
            src="/videos/laxmi-project-showcase.mp4"
            poster="/images/old-site/slide1.jpg"
            controls
            playsInline
          />
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {workHighlights.map(([title, copy, poster]) => (
            <article key={title} className="reel-card">
              <img src={poster} alt={title} />
              <div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Catalogue() {
  return (
    <section id="catalogue" className="section bg-slate-100 text-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="catalogue-panel">
          <div>
            <p className="eyebrow">Catalogue</p>
            <h2 className="section-title max-w-2xl">ACP panel sheet catalogue ready to view or download.</h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-700">
              Customers can check the catalogue online and download the original PDF directly from the website.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a className="rounded-full bg-slate-950 px-6 py-3 text-center font-black text-white transition hover:bg-cyan-700" href="/catalogue/acp-panel-sheet.pdf" target="_blank" rel="noreferrer">
                View Catalogue
              </a>
              <a className="rounded-full border border-slate-300 bg-white px-6 py-3 text-center font-black text-slate-950 transition hover:border-cyan-600" href="/catalogue/acp-panel-sheet.pdf" download>
                Download PDF
              </a>
            </div>
          </div>
          <div className="catalogue-preview">
            {cataloguePages.map((page, index) => (
              <img key={page} src={page} alt={`ACP catalogue preview page ${index + 1}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function BrandAmbassador() {
  return (
    <section className="section bg-white text-slate-950">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div className="brand-photo">
          <img src="/images/brand/tarun-lobby.png" alt="Tarun representing Laxmi Glass & Aluminium House" />
        </div>
        <div className="self-center">
          <p className="eyebrow">Business Representative</p>
          <h2 className="section-title">A confident face for premium glass and aluminium solutions.</h2>
          <p className="mt-5 text-lg leading-8 text-slate-700">
            Tarun represents the service-first promise of Laxmi Glass & Aluminium House: clear guidance, professional presentation, and dependable execution for every residential and commercial project.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded border border-slate-200 bg-slate-50 p-5">
              <p className="font-black">Product clarity</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">Catalogue-led consultation helps customers compare ACP, glass, aluminium, and fitting options with confidence.</p>
            </div>
            <div className="rounded border border-slate-200 bg-slate-50 p-5">
              <p className="font-black">Professional trust</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">A polished business presence reflects the same neat finishing expected in every installation.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  return (
    <section className="section bg-slate-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <div>
          <p className="eyebrow text-cyan-100">Why Choose Us</p>
          <h2 className="section-title">Reliable fitting, honest guidance, and work that looks sharp.</h2>
          <img src="/images/old-site/choose-us.jpg" alt="Why choose Laxmi Glass & Aluminium House" className="mt-8 rounded border border-white/10 object-cover shadow-glass" />
        </div>
        <div className="grid content-start gap-4 sm:grid-cols-2">
          {benefits.map((benefit) => (
            <div key={benefit} className="rounded border border-white/10 bg-white/5 p-5 backdrop-blur">
              <div className="mb-4 h-1 w-12 rounded bg-cyan-300" />
              <h3 className="font-black">{benefit}</h3>
            </div>
          ))}
          <a className="rounded border border-cyan-200/30 bg-cyan-300 p-5 font-black text-slate-950" href={whatsappGroup}>
            Join WhatsApp Group for updates
          </a>
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section id="reviews" className="section bg-white text-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="eyebrow">Client Reviews</p>
        <h2 className="section-title mb-10 max-w-3xl">Customer trust signals from existing testimonials and local enquiries.</h2>
        <div className="grid gap-5 md:grid-cols-4">
          {reviews.map(([name, area, copy, rating]) => (
            <article key={`${name}-${area}`} className="review-card">
              <p className="text-xl font-black text-cyan-700">{rating}</p>
              <p className="mt-2 text-sm font-black text-amber-500">★★★★★</p>
              <p className="mt-4 leading-7 text-slate-700">"{copy}"</p>
              <div className="mt-5 border-t border-slate-200 pt-4">
                <h3 className="font-black">{name}</h3>
                <p className="text-sm text-slate-500">{area}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  function handleEnquirySubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get('name') || '').trim();
    const customerPhone = String(formData.get('phone') || '').trim();
    const service = String(formData.get('service') || '').trim();
    const message = String(formData.get('message') || '').trim();

    const enquiry = [
      'Namaste Laxmi Glass & Aluminium House, I want to enquire about your work.',
      '',
      `Name: ${name}`,
      `Phone: ${customerPhone}`,
      `Service: ${service}`,
      `Message: ${message}`,
    ].join('\n');

    window.open(`https://wa.me/${secondaryCleanPhone}?text=${encodeURIComponent(enquiry)}`, '_blank', 'noopener,noreferrer');
    form.reset();
  }

  return (
    <section id="contact" className="section bg-slate-100 text-slate-950">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <div>
          <p className="eyebrow">Contact</p>
          <h2 className="section-title">Need glass or aluminium work in Dadri?</h2>
          <div className="mt-8 space-y-4 text-slate-700">
            <p><strong className="text-slate-950">Phone:</strong> <a href={`tel:${cleanPhone}`} className="hover:text-cyan-700">{phone}</a>, <a href={`tel:${secondaryCleanPhone}`} className="hover:text-cyan-700">{secondaryPhone}</a></p>
          <p><strong className="text-slate-950">Email:</strong> <a href={`mailto:${email}`} className="hover:text-cyan-700">{email}</a></p>
          <p><strong className="text-slate-950">Location:</strong> {address}</p>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a className="rounded-full bg-slate-950 px-6 py-3 text-center font-bold text-white transition hover:bg-cyan-700" href={`https://wa.me/${secondaryCleanPhone}?text=${whatsappMessage}`}>
              WhatsApp Enquiry
            </a>
            <a className="rounded-full border border-slate-300 bg-white px-6 py-3 text-center font-bold text-slate-950 transition hover:border-cyan-600" href="/catalogue/acp-panel-sheet.pdf" download>
              Download Catalogue
            </a>
            <a className="rounded-full border border-slate-300 bg-white px-6 py-3 text-center font-bold text-slate-950 transition hover:border-cyan-600" href={googleBusinessLink}>
              Open Google Profile
            </a>
          </div>
        </div>
        <div className="overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
          <img src="/images/old-site/contact.jpg" alt="Contact Laxmi Glass & Aluminium House" className="h-64 w-full object-cover" />
          <form className="p-5 sm:p-7" aria-label="Enquiry form" onSubmit={handleEnquirySubmit}>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="form-field">
                <span>Name</span>
                <input name="name" type="text" placeholder="Your name" required />
              </label>
              <label className="form-field">
                <span>Phone</span>
                <input name="phone" type="tel" placeholder="Your phone number" required />
              </label>
            </div>
            <label className="form-field mt-4">
              <span>Service required</span>
              <select name="service" defaultValue="" required>
                <option value="" disabled>Select a service</option>
                {services.map(([service]) => (
                  <option key={service}>{service}</option>
                ))}
              </select>
            </label>
            <label className="form-field mt-4">
              <span>Message</span>
              <textarea name="message" rows={5} placeholder="Tell us what you need measured or fitted" required />
            </label>
            <button type="submit" className="mt-5 w-full rounded bg-cyan-300 px-5 py-3 font-black text-slate-950 transition hover:bg-cyan-200">
              Send on WhatsApp
            </button>
          </form>
        </div>
      </div>
      <div className="mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
        <iframe
          title="Laxmi Glass & Aluminium House map"
          src={`https://www.google.com/maps?q=${mapCoordinates}&z=18&output=embed`}
          className="h-[360px] w-full rounded border border-slate-200"
          loading="lazy"
          allowFullScreen
        />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-slate-950 px-4 py-10 text-slate-300 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-4">
        <div>
          <img src="/images/old-site/logo.png" alt="Laxmi Glass & Aluminium House logo" className="mb-4 h-14 w-14 rounded bg-white object-cover" />
          <h2 className="text-xl font-black text-white">Laxmi Glass & Aluminium House</h2>
          <p className="mt-3 text-sm leading-6">Premium aluminium, glass, ACP, UPVC and interior solutions in Dadri.</p>
        </div>
        <div>
          <h3 className="font-black text-white">Glass Services</h3>
          <p className="mt-3 text-sm leading-6">Glass doors, partitions, railings, mirror work, safety glass, toughened glass.</p>
        </div>
        <div>
          <h3 className="font-black text-white">Aluminium Services</h3>
          <p className="mt-3 text-sm leading-6">Aluminium windows, doors, gates, partitions, sliding doors, ACP work, shop fronts.</p>
        </div>
        <div>
          <h3 className="font-black text-white">Contact</h3>
          <p className="mt-3 text-sm leading-6">{phone}<br />{secondaryPhone}<br />{email}<br />{address}</p>
        </div>
      </div>
      <p className="mx-auto mt-8 max-w-7xl border-t border-white/10 pt-6 text-sm">Copyright © 2026 Laxmi Glass & Aluminium House. All rights reserved.</p>
    </footer>
  );
}

export default App;
