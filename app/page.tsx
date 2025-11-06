import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <Image src="/logo.svg" alt="Nexaurro" width={36} height={36} />
            <span className="text-xl font-semibold">Nexaurro</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm">
            <a href="#services" className="hover:text-brand-700">Services</a>
            <a href="#work" className="hover:text-brand-700">Work</a>
            <a href="#about" className="hover:text-brand-700">About</a>
            <a href="#contact" className="inline-flex items-center justify-center rounded-md bg-brand-600 px-6 py-3 text-white font-medium shadow-sm hover:bg-brand-700 transition-colors">Get a quote</a>
          </div>
        </div>
      </nav>

      <header className="py-16 bg-gradient-to-b from-brand-50 to-white">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 items-center gap-12">
          <div>
            <span className="inline-block mb-4 rounded-full border px-3 py-1 text-xs font-medium text-brand-700 border-brand-200 bg-white">Digital Services Partner</span>
            <h1 className="text-4xl sm:text-5xl font-bold leading-tight text-gray-900">
              Build. Launch. Grow. With Nexaurro.
            </h1>
            <p className="mt-5 text-gray-600 text-lg">
              We craft high-performing websites, data-driven marketing, delightful user experiences, and scalable business solutions to accelerate your growth.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#contact" className="inline-flex items-center justify-center rounded-md bg-brand-600 px-6 py-3 text-white font-medium shadow-sm hover:bg-brand-700 transition-colors">Start your project</a>
              <a href="#services" className="inline-flex items-center justify-center rounded-md border border-brand-600 px-6 py-3 text-brand-700 font-medium hover:bg-brand-50 transition-colors">Explore services</a>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-6 text-center">
              <div>
                <p className="text-3xl font-semibold text-gray-900">120+</p>
                <p className="text-sm text-gray-500">Projects delivered</p>
              </div>
              <div>
                <p className="text-3xl font-semibold text-gray-900">40%</p>
                <p className="text-sm text-gray-500">Avg. conversion lift</p>
              </div>
              <div>
                <p className="text-3xl font-semibold text-gray-900">24/7</p>
                <p className="text-sm text-gray-500">Customer support</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-6 bg-brand-100 blur-2xl rounded-3xl" aria-hidden />
            <div className="relative rounded-3xl border bg-white p-6 shadow-lg">
              <Image
                src="/hero-illustration.svg"
                alt="Digital services illustration"
                width={1200}
                height={900}
                className="rounded-xl w-full h-auto"
              />
              <div className="mt-4 text-sm text-gray-500">
                Holistic delivery: strategy -&gt; design -&gt; build -&gt; growth.
              </div>
            </div>
          </div>
        </div>
      </header>

      <section id="services" className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900">Services</h2>
          <p className="mt-3 text-gray-600 max-w-2xl">
            Full-stack digital capabilities tailored to your business outcomes.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <ServiceCard
              title="Digital Marketing"
              description="Performance marketing across SEO, SEM, social, and email with measurable ROI."
              bullets={["SEO & Content", "Paid Ads", "Analytics"]}
              icon="DM"
            />
            <ServiceCard
              title="Website Development"
              description="Fast, secure, SEO-friendly websites and web apps built with modern stacks."
              bullets={["Next.js", "Headless CMS", "eCommerce"]}
              icon="WD"
            />
            <ServiceCard
              title="UI/UX Design"
              description="Human-centered design that drives engagement and conversions."
              bullets={["Research", "Prototyping", "Design Systems"]}
              icon="UX"
            />
            <ServiceCard
              title="Business Solutions"
              description="Process automation, integrations, and data dashboards to scale operations."
              bullets={["Automation", "Integrations", "Dashboards"]}
              icon="BS"
            />
          </div>
        </div>
      </section>

      <section id="work" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900">Selected Work</h2>
          <p className="mt-3 text-gray-600 max-w-2xl">
            A glimpse of outcomes we've created with clients.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[1,2,3].map((i) => (
              <div key={i} className="rounded-xl border bg-white p-5 shadow-sm hover:shadow transition-shadow">
                <div className="aspect-[16/10] w-full rounded-lg bg-gradient-to-br from-brand-200 to-brand-50" />
                <h3 className="mt-4 font-semibold">Case Study {i}</h3>
                <p className="text-sm text-gray-600 mt-1">Conversion lift, faster pages, and revenue growth.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="py-16">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Why Nexaurro</h2>
            <p className="mt-3 text-gray-600">
              We combine deep technical expertise with performance marketing and product thinking. Our cross-functional team ships quickly, measures impact, and iterates to your KPIs.
            </p>
            <ul className="mt-6 grid sm:grid-cols-2 gap-4 text-sm">
              <li className="flex items-start gap-2"><span className="text-brand-600">-</span> Senior-led delivery</li>
              <li className="flex items-start gap-2"><span className="text-brand-600">-</span> Transparent roadmap</li>
              <li className="flex items-start gap-2"><span className="text-brand-600">-</span> Outcome-driven sprints</li>
              <li className="flex items-start gap-2"><span className="text-brand-600">-</span> Scalable architecture</li>
            </ul>
          </div>
          <div className="rounded-2xl border p-6 bg-white shadow-sm">
            <div className="grid grid-cols-2 gap-4 text-center">
              <Stat value="98%" label="Client Satisfaction" />
              <Stat value=">200%" label="Traffic Growth" />
              <Stat value="<2s" label="Avg. LCP" />
              <Stat value="A+" label="Security Grade" />
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-16 bg-gradient-to-b from-white to-brand-50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900">Ready to grow?</h2>
          <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
            Tell us about your goals. We'll come back with a tailored plan in 24 hours.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <a className="inline-flex items-center justify-center rounded-md bg-brand-600 px-6 py-3 text-white font-medium shadow-sm hover:bg-brand-700 transition-colors" href="mailto:hello@nexaurro.com?subject=Project%20Inquiry">hello@nexaurro.com</a>
            <Link className="inline-flex items-center justify-center rounded-md border border-brand-600 px-6 py-3 text-brand-700 font-medium hover:bg-brand-50 transition-colors" href="#services">View services</Link>
          </div>
        </div>
      </section>

      <footer className="border-t py-10">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <Image src="/logo.svg" alt="Nexaurro" width={24} height={24} />
            <span className="font-medium">Nexaurro</span>
          </div>
          <p className="text-sm text-gray-500">(c) {new Date().getFullYear()} Nexaurro. All rights reserved.</p>
          <div className="text-sm text-gray-600 flex gap-4">
            <a href="#" className="hover:text-brand-700">Privacy</a>
            <a href="#" className="hover:text-brand-700">Terms</a>
          </div>
        </div>
      </footer>
    </main>
  );
}

function ServiceCard({ title, description, bullets, icon }: {
  title: string;
  description: string;
  bullets: string[];
  icon: string;
}) {
  return (
    <div className="rounded-xl border p-6 bg-white shadow-sm hover:shadow-md transition-shadow">
      <div className="text-2xl">{icon}</div>
      <h3 className="mt-3 font-semibold text-gray-900">{title}</h3>
      <p className="mt-1 text-sm text-gray-600">{description}</p>
      <ul className="mt-4 space-y-1 text-sm text-gray-700">
        {bullets.map((b, i) => (
          <li key={i} className="flex items-start gap-2"><span className="text-brand-600">-</span> {b}</li>
        ))}
      </ul>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-lg border p-6 bg-white">
      <div className="text-2xl font-semibold text-gray-900">{value}</div>
      <div className="mt-1 text-sm text-gray-600">{label}</div>
    </div>
  );
}
