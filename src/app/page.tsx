import Image from "next/image";

const sponsors = [
  { name: "Shopify", url: "https://shopify.com" },
  { name: "Vercel", url: "https://vercel.com" },
  { name: "OpenAI", url: "https://openai.com" },
  { name: "Clerk", url: "https://clerk.dev" },
  { name: "Supabase", url: "https://supabase.com" },
  { name: "Cursor", url: "https://cursor.com" },
  { name: "Midjourney", url: "https://midjourney.com" },
  { name: "Stripe", url: "https://stripe.com" },
  { name: "Reddit", url: "https://reddit.com" },
  { name: "NASA", url: "https://jpl.nasa.gov" },
];

const companyLogos = [
  { name: "OpenAI", url: "https://openai.com" },
  { name: "Shopify", url: "https://shopify.com" },
  { name: "Stripe", url: "https://stripe.com" },
  { name: "Clerk", url: "https://clerk.dev" },
  { name: "Vercel", url: "https://vercel.com" },
  { name: "Midjourney", url: "https://midjourney.com" },
  { name: "Rivian", url: "https://rivian.com" },
  { name: "Reddit", url: "https://reddit.com" },
  { name: "NASA", url: "https://jpl.nasa.gov" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-950 dark:bg-gray-950 dark:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-md dark:border-gray-800 dark:bg-gray-950/80">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
          <div className="flex items-center gap-8">
            <a href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#38bdf8]">
                <svg className="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </div>
              <span className="text-xl font-bold tracking-tight">Tailwind</span>
            </a>
            <div className="hidden md:flex items-center gap-6 text-sm font-medium">
              <a href="#" className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white">Docs</a>
              <a href="#" className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white">Blog</a>
              <a href="#" className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white">Showcase</a>
              <a href="#" className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white">Plus</a>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="hidden md:flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-1.5 text-sm text-gray-500 hover:border-gray-300 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400">
              <span>Quick search</span>
              <kbd className="rounded bg-white px-1.5 py-0.5 text-xs font-semibold dark:bg-gray-800">⌘K</kbd>
            </button>
            <a href="https://github.com" className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white">
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="mx-auto max-w-5xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-sm dark:border-gray-800 dark:bg-gray-900">
            <span className="flex h-2 w-2 rounded-full bg-[#38bdf8]"></span>
            <span className="text-gray-600 dark:text-gray-400">v4.1 is now available</span>
          </div>
          <h1 className="mb-6 text-5xl font-bold tracking-tight text-gray-950 dark:text-white sm:text-6xl lg:text-7xl">
            Rapidly build modern websites without ever leaving your HTML.
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-gray-600 dark:text-gray-400">
            A utility-first CSS framework packed with classes like <code className="rounded bg-gray-100 px-1.5 py-0.5 text-sm dark:bg-gray-800">flex</code>, <code className="rounded bg-gray-100 px-1.5 py-0.5 text-sm dark:bg-gray-800">pt-4</code>, <code className="rounded bg-gray-100 px-1.5 py-0.5 text-sm dark:bg-gray-800">text-center</code> and <code className="rounded bg-gray-100 px-1.5 py-0.5 text-sm dark:bg-gray-800">rotate-90</code> that can be composed to build any design, directly in your markup.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#" className="inline-flex h-12 items-center justify-center rounded-lg bg-gray-950 px-8 font-medium text-white transition-colors hover:bg-gray-800 dark:bg-white dark:text-gray-950 dark:hover:bg-gray-200">
              Get started
            </a>
            <a href="#" className="inline-flex h-12 items-center justify-center rounded-lg border border-gray-200 bg-white px-8 font-medium text-gray-950 transition-colors hover:bg-gray-50 dark:border-gray-800 dark:bg-gray-900 dark:text-white dark:hover:bg-gray-800">
              Download
            </a>
          </div>
        </div>
      </section>

      {/* Class Warfare Card */}
      <section className="py-12 px-4">
        <div className="mx-auto max-w-3xl">
          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900">
            <div className="aspect-[16/9] relative bg-gradient-to-br from-cyan-500 to-blue-600">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="text-6xl font-bold">Power Meets Precision</div>
                  <div className="mt-4 text-xl">Redefining real-time performance</div>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between px-6 py-4">
              <div>
                <h3 className="font-semibold text-gray-950 dark:text-white">Class Warfare</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">The Anti-Patterns · No. 4 · 2025</p>
              </div>
              <div className="flex gap-8 text-center">
                <div>
                  <div className="text-2xl font-bold text-gray-950 dark:text-white">6.4x</div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">Render time</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-950 dark:text-white">4.2x</div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">Frame rate</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sponsors */}
      <section className="py-16 px-4">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold tracking-tight text-gray-950 dark:text-white mb-4">
              Supported by the best.
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Tailwind is supported by incredible partners and sponsors who make it possible.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center">
            {sponsors.map((sponsor) => (
              <a
                key={sponsor.name}
                href={sponsor.url}
                className="flex items-center justify-center h-12 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
              >
                <span className="font-semibold text-lg">{sponsor.name}</span>
              </a>
            ))}
          </div>
          <div className="text-center mt-8">
            <a href="#" className="text-sm font-medium text-[#38bdf8] hover:underline">
              Become a sponsor →
            </a>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 bg-gray-50 dark:bg-gray-900">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight text-gray-950 dark:text-white mb-4">
              Built for the modern web.
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Tailwind is unapologetically modern, and takes advantage of all the latest and greatest CSS features.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Responsive Design */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
              <h3 className="text-xl font-bold text-gray-950 dark:text-white mb-2">Responsive design</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">
                Throw a screen size in front of literally any utility to apply it at a specific breakpoint.
              </p>
              <div className="space-y-2">
                {["sm", "md", "lg", "xl"].map((size) => (
                  <div key={size} className="flex items-center gap-4">
                    <span className="w-12 text-xs font-mono text-gray-500">{size}</span>
                    <div className="flex-1 h-6 bg-gray-100 dark:bg-gray-700 rounded flex items-center px-2">
                      <span className="text-xs text-gray-500">Breakpoint: {size}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Dark Mode */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
              <h3 className="text-xl font-bold text-gray-950 dark:text-white mb-2">Dark mode</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">
                If you&apos;re not a fan of burning your retinas, just stick <code className="text-sm bg-gray-100 dark:bg-gray-700 px-1 rounded">dark:</code> in front of any color.
              </p>
              <div className="flex gap-2">
                <div className="flex-1 h-16 bg-white rounded-lg border flex items-center justify-center text-sm">Light</div>
                <div className="flex-1 h-16 bg-gray-900 rounded-lg border flex items-center justify-center text-sm text-white">Dark</div>
              </div>
            </div>

            {/* CSS Variables */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
              <h3 className="text-xl font-bold text-gray-950 dark:text-white mb-2">CSS variables</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">
                Customizing your theme is as simple as creating a few CSS variables.
              </p>
              <pre className="text-xs bg-gray-900 text-gray-100 p-3 rounded-lg overflow-x-auto">
                <code>{`@theme {
  --font-sans: "Inter";
  --color-mint-500: oklch(0.7 0.28 145);
}`}</code>
              </pre>
            </div>

            {/* CSS Grid */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
              <h3 className="text-xl font-bold text-gray-950 dark:text-white mb-2">CSS grid layout</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">
                Using grid utilities directly in your HTML makes it so much easier to reason about complex layouts.
              </p>
              <div className="grid grid-cols-3 gap-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className={`aspect-square rounded-lg flex items-center justify-center text-xs font-medium ${i === 1 ? 'col-span-2 row-span-2 bg-gradient-to-br from-cyan-400 to-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}>
                    {i === 1 ? "Large" : i}
                  </div>
                ))}
              </div>
            </div>

            {/* Transitions */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
              <h3 className="text-xl font-bold text-gray-950 dark:text-white mb-2">Transitions</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">
                Transitions that work the way you&apos;d expect — throw a few utilities on an element.
              </p>
              <div className="space-y-3">
                {["ease-out", "ease-in", "ease-in-out", "linear"].map((ease) => (
                  <div key={ease} className="flex items-center gap-3">
                    <span className="w-20 text-xs text-gray-500">{ease}</span>
                    <div className="flex-1 h-8 bg-gray-200 dark:bg-gray-700 rounded overflow-hidden">
                      <div className={`h-full bg-[#38bdf8] w-1/2 animate-pulse`}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Gradients */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
              <h3 className="text-xl font-bold text-gray-950 dark:text-white mb-2">Gradients</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">
                Create silky-smooth gradients with just a few utility classes.
              </p>
              <div className="grid grid-cols-2 gap-2">
                <div className="h-12 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-500"></div>
                <div className="h-12 rounded-lg bg-gradient-to-r from-purple-400 to-pink-500"></div>
                <div className="h-12 rounded-lg bg-gradient-to-r from-yellow-400 to-orange-500"></div>
                <div className="h-12 rounded-lg bg-gradient-to-r from-green-400 to-emerald-500"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold tracking-tight text-gray-950 dark:text-white mb-4">
              Ship faster and smaller.
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Tailwind automatically removes all unused CSS when building for production.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
              <div className="text-xs font-mono text-gray-500 mb-2">index.html</div>
              <pre className="text-xs text-gray-700 dark:text-gray-300">
                <code>{`<button class="btn">
  Click me
</button>`}</code>
              </pre>
            </div>
            <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
              <div className="text-xs font-mono text-gray-500 mb-2">app.css</div>
              <pre className="text-xs text-gray-700 dark:text-gray-300">
                <code>{`/* All your styles */`}</code>
              </pre>
            </div>
            <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
              <div className="text-xs font-mono text-gray-500 mb-2">build.css</div>
              <pre className="text-xs text-green-600 dark:text-green-400">
                <code>{`@layer utilities {}`}</code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Company Showcase */}
      <section className="py-20 px-4 bg-gray-50 dark:bg-gray-900">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold tracking-tight text-gray-950 dark:text-white mb-4">
              Build whatever you want.
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Some of your favorite sites are built with Tailwind.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {companyLogos.slice(0, 9).map((company) => (
              <a
                key={company.name}
                href={company.url}
                className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow flex items-center justify-center h-32"
              >
                <span className="text-2xl font-bold text-gray-400">{company.name}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-4xl font-bold tracking-tight text-gray-950 dark:text-white mb-4">
            Ready-made Components
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
            Move even faster with Tailwind Plus — a collection of beautiful, fully responsive UI components.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#" className="inline-flex h-12 items-center justify-center rounded-lg bg-[#38bdf8] px-8 font-medium text-white hover:bg-sky-400">
              Explore Tailwind Plus
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-gray-50 py-16 dark:border-gray-800 dark:bg-gray-950">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#38bdf8]">
                  <svg className="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                </div>
                <span className="text-xl font-bold">Tailwind</span>
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                A utility-first CSS framework for building modern websites.
              </p>
              <div className="flex gap-4">
                <a href="#" className="text-gray-400 hover:text-gray-600">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" /></svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-gray-600">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-gray-600">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-gray-950 dark:text-white mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li><a href="#" className="hover:text-gray-900 dark:hover:text-white">Documentation</a></li>
                <li><a href="#" className="hover:text-gray-900 dark:hover:text-white">Playground</a></li>
                <li><a href="#" className="hover:text-gray-900 dark:hover:text-white">Blog</a></li>
                <li><a href="#" className="hover:text-gray-900 dark:hover:text-white">Showcase</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-950 dark:text-white mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li><a href="#" className="hover:text-gray-900 dark:hover:text-white">Headless UI</a></li>
                <li><a href="#" className="hover:text-gray-900 dark:hover:text-white">Heroicons</a></li>
                <li><a href="#" className="hover:text-gray-900 dark:hover:text-white">Hero Patterns</a></li>
                <li><a href="#" className="hover:text-gray-900 dark:hover:text-white">Refactoring UI</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-8 dark:border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500">© 2026 Tailwind Labs Inc.</p>
            <div className="flex gap-6 text-sm text-gray-500">
              <a href="#" className="hover:text-gray-900 dark:hover:text-white">Trademark Policy</a>
              <a href="#" className="hover:text-gray-900 dark:hover:text-white">Privacy Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
