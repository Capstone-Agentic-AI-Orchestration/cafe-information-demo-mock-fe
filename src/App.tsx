import { useState, type FormEvent } from 'react';

type Category = 'Coffee' | 'Non-Coffee' | 'Pastries';

const menu: { name: string; description: string; price: string; category: Category; tag?: string }[] = [
  { name: 'Honey Oat Latte', description: 'Double espresso, silky oat milk, local wildflower honey.', price: '₱190', category: 'Coffee', tag: 'House favorite' },
  { name: 'Brown Butter Flat White', description: 'Our seasonal espresso with a soft, toasted finish.', price: '₱170', category: 'Coffee' },
  { name: 'Cold Brew Tonic', description: 'Slow-steeped coffee, citrus, and a bright sparkle.', price: '₱180', category: 'Coffee' },
  { name: 'Ube Cloud', description: 'Ube cream over chilled milk and a little vanilla.', price: '₱165', category: 'Non-Coffee' },
  { name: 'Calamansi Spritz', description: 'Fresh calamansi, honey, and sparkling water.', price: '₱145', category: 'Non-Coffee' },
  { name: 'Cardamom Morning Bun', description: 'Flaky layers rolled in fragrant cardamom sugar.', price: '₱130', category: 'Pastries', tag: 'Baked daily' },
  { name: 'Dark Chocolate Cookie', description: 'Crisp edges, a soft center, and a pinch of sea salt.', price: '₱95', category: 'Pastries' },
  { name: 'Mango Danish', description: 'Buttery pastry with ripe mango and vanilla custard.', price: '₱155', category: 'Pastries' },
];

const categories: Category[] = ['Coffee', 'Non-Coffee', 'Pastries'];

export interface AppProps {
  title?: string;
}

export function App({ title = 'Kape & Co. Roasters' }: AppProps) {
  const [category, setCategory] = useState<Category>('Coffee');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setFormError('');
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      form.reset();
    }, 250);
  }

  return (
    <main className="overflow-hidden bg-[#f8f5ef] text-[#20352e]">
      <header className="absolute inset-x-0 top-0 z-10">
        <nav aria-label="Main navigation" className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
          <a href="#home" className="flex items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d68c55]">
            <span className="grid size-10 place-items-center rounded-full bg-[#d68c55] font-serif text-lg text-white">K</span>
            <span className="text-sm font-semibold tracking-[0.12em]">KAPE <span className="text-[#bd7650]">&</span> CO.</span>
          </a>
          <div className="hidden items-center gap-8 text-sm font-medium md:flex">
            <a className="hover:text-[#a66542] focus-visible:outline-2 focus-visible:outline-offset-4" href="#story">Our story</a>
            <a className="hover:text-[#a66542] focus-visible:outline-2 focus-visible:outline-offset-4" href="#menu">The menu</a>
            <a className="hover:text-[#a66542] focus-visible:outline-2 focus-visible:outline-offset-4" href="#visit">Find us</a>
          </div>
          <a href="#catering" className="rounded-full border border-[#20352e]/25 px-4 py-2 text-xs font-semibold tracking-wide transition-colors hover:bg-[#20352e] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d68c55]">LET'S GATHER</a>
        </nav>
      </header>

      <section id="home" className="relative flex min-h-[690px] items-center bg-[#20352e] text-[#f8f5ef] sm:min-h-[760px]">
        <div className="absolute inset-0 opacity-35" aria-hidden="true" style={{ backgroundImage: 'radial-gradient(ellipse at 74% 52%, #cf8859 0%, transparent 30%), radial-gradient(ellipse at 82% 88%, #5f7b62 0%, transparent 32%)' }} />
        <div className="absolute right-[8%] top-[24%] hidden size-80 rounded-full border border-white/15 md:block" aria-hidden="true" />
        <div className="absolute right-[13%] top-[29%] hidden size-64 rounded-full border border-white/20 md:block" aria-hidden="true" />
        <div className="relative mx-auto grid w-full max-w-7xl gap-10 px-5 pb-16 pt-32 sm:px-8 md:grid-cols-[1.1fr_.9fr] md:items-center md:pt-28">
          <div>
            <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#e4b18a]"><span className="h-px w-8 bg-[#e4b18a]" />A little pause, brewed well</p>
            <h1 className="max-w-2xl font-serif text-5xl leading-[1.02] tracking-tight text-balance sm:text-7xl lg:text-8xl">{title}</h1>
            <p className="mt-7 max-w-lg text-base leading-7 text-white/75 sm:text-lg">Good coffee, slow mornings, and a seat saved just for you. Your neighborhood corner in the heart of Makati.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#menu" className="rounded-full bg-[#d68c55] px-6 py-3 text-sm font-semibold text-[#20352e] transition hover:bg-[#e5aa7d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">See what’s brewing <span aria-hidden="true">↘</span></a>
              <a href="#story" className="rounded-full border border-white/30 px-6 py-3 text-sm font-medium transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">A little about us</a>
            </div>
            <p className="mt-12 text-xs tracking-wide text-white/55">SPECIALTY COFFEE · BAKED FRESH DAILY · MAKATI</p>
          </div>
          <div className="relative mx-auto flex h-72 w-full max-w-sm items-center justify-center sm:h-96" aria-label="Illustration of a cup of coffee" role="img">
            <div className="absolute size-64 rounded-full bg-[#d68c55]/20 blur-2xl sm:size-80" />
            <div className="relative grid size-52 place-items-center rounded-b-[5rem] rounded-t-[4.5rem] border-[10px] border-[#efe6d9] bg-[#f8f5ef] shadow-2xl sm:size-64">
              <div className="absolute -right-12 top-14 size-24 rounded-full border-[10px] border-[#efe6d9]" />
              <div className="grid size-36 place-items-center rounded-full border-2 border-[#d68c55] bg-[#754a35] text-5xl text-[#e9bb96]">✿</div>
              <span className="absolute -bottom-7 rounded-full bg-[#d68c55] px-5 py-2 text-[10px] font-bold tracking-[0.2em] text-[#20352e]">KAPE & CO.</span>
            </div>
            <span className="absolute right-3 top-8 rotate-6 font-serif text-lg text-[#efc49e] sm:right-0">roasted with care ✳</span>
          </div>
        </div>
        <a href="#story" className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs tracking-widest text-white/60 hover:text-white focus-visible:outline-2 focus-visible:outline-white">SCROLL TO SLOW DOWN ↓</a>
      </section>

      <section id="story" className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 sm:py-28 md:grid-cols-[.8fr_1.2fr] md:gap-24">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a66542]">A neighborhood kind of coffee</p>
          <h2 className="mt-5 font-serif text-4xl leading-tight text-balance sm:text-5xl">Rooted here.<br />Roasted with care.</h2>
        </div>
        <div className="max-w-2xl">
          <p className="text-lg leading-8 text-[#53625a]">Kape means coffee, but to us it means a reason to come together. We started with a tiny roaster, a few good friends, and a belief that the everyday cup deserves a little extra care.</p>
          <p className="mt-5 text-base leading-7 text-[#718078]">Today, we work with thoughtful growers across the Philippines and beyond. We roast in small batches, bake each morning, and make room at the table for everyone.</p>
          <a href="#visit" className="mt-7 inline-flex items-center gap-2 border-b border-[#d68c55] pb-1 text-sm font-semibold hover:text-[#a66542] focus-visible:outline-2 focus-visible:outline-offset-4">Come say hello <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <section id="menu" className="bg-[#ede8dc] px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a66542]">Made for your moment</p><h2 className="mt-4 font-serif text-4xl sm:text-5xl">A few good things</h2><p className="mt-3 text-[#718078]">A little something for here, or the walk ahead.</p></div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#718078]">Seasonal menu · all prices in PHP</span>
          </div>
          <div className="mt-9 flex flex-wrap gap-2" role="group" aria-label="Filter menu by category">
            {categories.map((item) => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)} className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a66542] ${category === item ? 'border-[#20352e] bg-[#20352e] text-white' : 'border-[#20352e]/20 bg-transparent text-[#53625a] hover:border-[#20352e] hover:bg-white/60'}`}>{item}</button>)}
          </div>
          <div className="mt-6 grid gap-3 md:grid-cols-2" aria-live="polite">
            {menu.filter((item) => item.category === category).map((item) => (
              <article key={item.name} className="group rounded-xl border border-[#20352e]/10 bg-[#f8f5ef] p-5 transition duration-200 hover:-translate-y-1 hover:shadow-lg sm:p-6">
                <div className="flex items-start justify-between gap-5"><div><div className="flex flex-wrap items-center gap-2"><h3 className="font-serif text-xl">{item.name}</h3>{item.tag && <span className="rounded-full bg-[#ead4c3] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#8e5d3e]">{item.tag}</span>}</div><p className="mt-2 max-w-sm text-sm leading-6 text-[#718078]">{item.description}</p></div><span className="shrink-0 text-sm font-bold">{item.price}</span></div>
              </article>
            ))}
          </div>
          <p className="mt-6 text-xs text-[#718078]">Our menu changes with the seasons. Ask us what’s fresh today.</p>
        </div>
      </section>

      <section id="catering" className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 md:grid-cols-[.9fr_1.1fr]">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a66542]">Good things, together</p>
          <h2 className="mt-5 font-serif text-4xl leading-tight text-balance sm:text-5xl">Let us bring the coffee to you.</h2>
          <p className="mt-5 max-w-md leading-7 text-[#718078]">Planning a gathering? Tell us a little about it and we’ll help put together a coffee and pastry spread your people will love.</p>
          <p className="mt-8 text-sm text-[#53625a]">Prefer a chat? <a className="font-semibold underline decoration-[#d68c55] underline-offset-4 hover:text-[#a66542] focus-visible:outline-2" href="mailto:hello@kapeandco.ph">hello@kapeandco.ph</a></p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-[#20352e]/8 sm:p-9">
          {submitted ? (
            <div role="status" className="py-8">
              <span className="grid size-12 place-items-center rounded-full bg-[#e5eee6] text-xl text-[#3c6c51]" aria-hidden="true">✓</span>
              <h3 className="mt-5 font-serif text-2xl">Thanks for reaching out!</h3>
              <p className="mt-2 leading-6 text-[#718078]">Your inquiry is ready. We’ll be in touch soon to dream up something lovely.</p>
              <button type="button" onClick={() => setSubmitted(false)} className="mt-6 text-sm font-semibold underline underline-offset-4 focus-visible:outline-2">Send another inquiry</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} onChange={() => formError && setFormError('')} noValidate className="space-y-5">
              <div><label htmlFor="name" className="mb-2 block text-sm font-semibold">Your name <span aria-hidden="true">*</span></label><input id="name" name="name" required autoComplete="name" className="w-full rounded-lg border border-[#20352e]/15 bg-[#fbfaf7] px-4 py-3 text-sm outline-none transition focus:border-[#a66542] focus:ring-2 focus:ring-[#d68c55]/25" placeholder="Jamie Santos" /></div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div><label htmlFor="email" className="mb-2 block text-sm font-semibold">Email address <span aria-hidden="true">*</span></label><input id="email" name="email" type="email" required autoComplete="email" className="w-full rounded-lg border border-[#20352e]/15 bg-[#fbfaf7] px-4 py-3 text-sm outline-none transition focus:border-[#a66542] focus:ring-2 focus:ring-[#d68c55]/25" placeholder="you@example.com" /></div>
                <div><label htmlFor="guests" className="mb-2 block text-sm font-semibold">Guests <span className="font-normal text-[#718078]">(approx.)</span></label><input id="guests" name="guests" type="number" min="1" max="500" className="w-full rounded-lg border border-[#20352e]/15 bg-[#fbfaf7] px-4 py-3 text-sm outline-none transition focus:border-[#a66542] focus:ring-2 focus:ring-[#d68c55]/25" placeholder="30" /></div>
              </div>
              <div><label htmlFor="details" className="mb-2 block text-sm font-semibold">Tell us about your gathering <span aria-hidden="true">*</span></label><textarea id="details" name="details" required minLength={10} rows={3} className="w-full resize-y rounded-lg border border-[#20352e]/15 bg-[#fbfaf7] px-4 py-3 text-sm outline-none transition focus:border-[#a66542] focus:ring-2 focus:ring-[#d68c55]/25" placeholder="Date, occasion, or anything you're dreaming of…" /></div>
              {formError && <p role="alert" className="text-sm text-red-700">{formError}</p>}
              <button type="submit" disabled={submitting} className="w-full rounded-full bg-[#20352e] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#365449] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a66542] disabled:cursor-wait disabled:opacity-70">{submitting ? 'Sending your note…' : 'Send a catering inquiry'} <span aria-hidden="true">→</span></button>
              <p className="text-center text-xs text-[#8b968f]">Just a local demo—your note isn’t sent or stored.</p>
            </form>
          )}
        </div>
      </section>

      <footer id="visit" className="bg-[#20352e] px-5 py-14 text-[#f8f5ef] sm:px-8 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-[1.1fr_1fr_1fr_1fr]">
          <div><a href="#home" className="font-serif text-2xl">Kape <span className="text-[#d68c55]">&</span> Co.</a><p className="mt-3 max-w-xs text-sm leading-6 text-white/60">A neighborhood coffee house for unhurried moments and really good cups.</p></div>
          <div><h2 className="text-xs font-bold uppercase tracking-[0.17em] text-[#e4b18a]">Find the cafe</h2><address className="mt-4 text-sm not-italic leading-6 text-white/75">18 Jupiter Street<br />Bel-Air, Makati City<br />Metro Manila, Philippines</address><a className="mt-3 inline-block text-sm underline decoration-[#d68c55] underline-offset-4 hover:text-[#e4b18a] focus-visible:outline-2" href="https://maps.google.com/?q=18+Jupiter+Street+Bel-Air+Makati+City">Get directions ↗</a></div>
          <div><h2 className="text-xs font-bold uppercase tracking-[0.17em] text-[#e4b18a]">Come by</h2><dl className="mt-4 space-y-2 text-sm text-white/75"><div className="flex justify-between gap-4"><dt>Mon – Fri</dt><dd>7am – 7pm</dd></div><div className="flex justify-between gap-4"><dt>Saturday</dt><dd>8am – 8pm</dd></div><div className="flex justify-between gap-4"><dt>Sunday</dt><dd>8am – 5pm</dd></div></dl></div>
          <div><h2 className="text-xs font-bold uppercase tracking-[0.17em] text-[#e4b18a]">Say hello</h2><a className="mt-4 block text-sm text-white/75 hover:text-white focus-visible:outline-2" href="mailto:hello@kapeandco.ph">hello@kapeandco.ph</a><a className="mt-2 block text-sm text-white/75 hover:text-white focus-visible:outline-2" href="tel:+63281234567">+63 2 8123 4567</a><p className="mt-6 text-xs text-white/45">© 2025 Kape & Co. Roasters</p></div>
        </div>
      </footer>
    </main>
  );
}
