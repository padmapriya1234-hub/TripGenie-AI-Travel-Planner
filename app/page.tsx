import TripForm from "../components/TripForm";
const destinations = [
  {
    name: "Bali, Indonesia",
    detail: "Tropical beaches & temples",
    price: "From ₹25,000",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800",
  },
  {
    name: "Paris, France",
    detail: "Romance & beautiful streets",
    price: "From ₹65,000",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800",
  },
  {
    name: "Swiss Alps",
    detail: "Mountains & scenic adventures",
    price: "From ₹75,000",
    image:
      "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fbfaf7] text-[#182b25]">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <a href="#" className="text-2xl font-extrabold tracking-tight">
          <span className="text-emerald-700">✈ Trip</span>Genie
        </a>

        <div className="hidden items-center gap-9 text-sm font-medium md:flex">
          <a href="#home" className="hover:text-emerald-700">Home</a>
          <a href="#destinations" className="hover:text-emerald-700">Destinations</a>
          <a href="#how-it-works" className="hover:text-emerald-700">How it works</a>
        </div>

        <a
          href="#plan"
          className="rounded-full bg-emerald-800 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-900"
        >
          Plan my trip →
        </a>
      </nav>

      <section id="home" className="mx-auto max-w-7xl px-6 pb-16 pt-8">
        <div
          className="relative flex min-h-[510px] items-center overflow-hidden rounded-[2rem] bg-cover bg-center px-8 py-16 md:px-16"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(8,30,25,0.85), rgba(8,30,25,0.15)), url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1800')",
          }}
        >
          <div className="max-w-2xl text-white">
            <span className="mb-6 inline-block rounded-full border border-white/40 bg-white/10 px-4 py-2 text-sm backdrop-blur">
              ✨ Your personal AI travel companion
            </span>

            <h1 className="text-5xl font-extrabold leading-tight tracking-tight md:text-7xl">
              Your dream trip,
              <br />
              <span className="text-emerald-300">designed by AI.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-white/85 md:text-lg">
              Discover amazing destinations and create personalized travel
              itineraries that match your budget, interests and travel style.
            </p>

            <a
              href="#plan"
              className="mt-9 inline-flex rounded-full bg-emerald-400 px-8 py-4 font-bold text-emerald-950 transition hover:bg-emerald-300"
            >
              Start exploring →
            </a>

            <div className="mt-12 flex flex-wrap gap-8 text-sm text-white/90">
              <div>
                <p className="text-2xl font-bold text-white">AI</p>
                <p>Smart planning</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">24/7</p>
                <p>Travel inspiration</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">100%</p>
                <p>Personalized ideas</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="plan" className="mx-auto max-w-6xl px-6 py-12">
        <div className="rounded-3xl border border-stone-200 bg-white p-7 shadow-lg shadow-stone-200/40 md:p-10">
          <div className="mb-7">
            <p className="text-sm font-bold uppercase tracking-widest text-emerald-700">
              Let's plan your journey
            </p>
            <h2 className="mt-2 text-3xl font-bold">
              Where do you want to go?
            </h2>
            <p className="mt-2 text-stone-500">
              Tell us your preferences. Let AI plan your adventure.
            </p>
          </div>

          <TripForm />
        </div>
      </section>

      <section id="destinations" className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-10">
          <p className="text-sm font-bold uppercase tracking-widest text-emerald-700">
            Get inspired
          </p>
          <h2 className="mt-2 text-3xl font-extrabold md:text-4xl">
            Popular destinations
          </h2>
          <p className="mt-3 text-stone-500">
            A little inspiration for your next big adventure.
          </p>
        </div>

        <div className="grid gap-7 md:grid-cols-3">
          {destinations.map((place) => (
            <article
              key={place.name}
              className="group overflow-hidden rounded-3xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div
                className="h-64 bg-cover bg-center transition duration-500 group-hover:scale-105"
                style={{ backgroundImage: `url('${place.image}')` }}
              />
              <div className="p-6">
                <h3 className="text-xl font-bold">{place.name}</h3>
                <p className="mt-2 text-sm text-stone-500">{place.detail}</p>
                <p className="mt-5 font-bold text-emerald-800">{place.price}</p>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-5 text-xs text-stone-400">
          Indicative starting budgets only; actual trip costs vary.
        </p>
      </section>

      <section id="how-it-works" className="bg-[#edf3ed] px-6 py-20">
        <div className="mx-auto max-w-6xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-emerald-700">
            Simple. Smart. Personal.
          </p>
          <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
            Your journey in three steps
          </h2>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            <div className="rounded-2xl bg-white p-8">
              <div className="text-4xl">🌍</div>
              <h3 className="mt-5 text-xl font-bold">1. Choose your destination</h3>
              <p className="mt-3 text-sm leading-7 text-stone-500">
                Tell TripGenie where you want to go and share your travel preferences.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-8">
              <div className="text-4xl">🤖</div>
              <h3 className="mt-5 text-xl font-bold">2. Let AI plan</h3>
              <p className="mt-3 text-sm leading-7 text-stone-500">
                Get a personalized itinerary with activities and estimated expenses.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-8">
              <div className="text-4xl">🧳</div>
              <h3 className="mt-5 text-xl font-bold">3. Explore the world</h3>
              <p className="mt-3 text-sm leading-7 text-stone-500">
                Review your travel plan and get ready for your next adventure.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="px-6 py-9 text-center text-sm text-stone-500">
        <p className="font-bold text-emerald-800">✈ TripGenie</p>
        <p className="mt-2">Made for explorers. Powered by AI.</p>
        <p className="mt-2">© 2026 TripGenie. All rights reserved.</p>
      </footer>
    </main>
  );
}
