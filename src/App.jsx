import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* ── Hero / center section ── */}
      <section
        id="center"
        className="flex flex-col gap-[25px] content-center items-center flex-grow max-lg:px-5 max-lg:py-8 max-lg:gap-[18px]"
      >
        <div className="hero relative">
          <img src={heroImg} className="base relative z-0 w-[170px] mx-auto" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework absolute z-10 top-[34px] h-7 mx-auto inset-x-0" alt="React logo" />
          <img src={viteLogo} className="vite absolute z-0 top-[107px] h-[26px] w-auto mx-auto inset-x-0" alt="Vite logo" />
        </div>

        <div>
          <h1 className="font-medium text-[56px] tracking-[-1.68px] my-8 text-[var(--text-h)] max-lg:text-[36px] max-lg:my-5">
            Get started
          </h1>
          <p className="m-0">
            Edit <code className="font-mono text-[15px] leading-[135%] px-2 py-1 bg-[var(--code-bg)] rounded inline-flex text-[var(--text-h)]">src/App.jsx</code> and save to test{' '}
            <code className="font-mono text-[15px] leading-[135%] px-2 py-1 bg-[var(--code-bg)] rounded inline-flex text-[var(--text-h)]">HMR</code>
          </p>
        </div>

        <button
          className="font-mono text-base px-2.5 py-[5px] rounded border-2 border-transparent
                     text-[var(--accent)] bg-[var(--accent-bg)] transition-colors duration-300 mb-6
                     hover:border-[var(--accent-border)]
                     focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-2"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks" />

      {/* ── Next steps section ── */}
      <section
        id="next-steps"
        className="flex border-t border-[var(--border)] text-left max-lg:flex-col max-lg:text-center"
      >
        {/* Docs */}
        <div
          id="docs"
          className="flex-1 p-8 border-r border-[var(--border)] max-lg:p-5 max-lg:border-r-0 max-lg:border-b max-lg:border-b-[var(--border)]"
        >
          <svg className="mb-4 w-[22px] h-[22px]" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon" />
          </svg>
          <h2 className="font-medium text-2xl leading-[118%] tracking-[-0.24px] mb-2 text-[var(--text-h)] max-lg:text-xl">Documentation</h2>
          <p className="m-0">Your questions, answered</p>
          <ul className="list-none p-0 flex gap-2 mt-8 max-lg:mt-5 max-lg:flex-wrap max-lg:justify-center">
            <li className="max-lg:flex-[1_1_calc(50%-8px)]">
              <a
                href="https://vite.dev/"
                target="_blank"
                className="text-[var(--text-h)] text-base rounded-md bg-[var(--social-bg)] flex px-3 py-1.5 items-center gap-2 no-underline transition-shadow duration-300 hover:shadow-[var(--shadow)] max-lg:w-full max-lg:justify-center max-lg:box-border"
              >
                <img className="h-[18px]" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li className="max-lg:flex-[1_1_calc(50%-8px)]">
              <a
                href="https://react.dev/"
                target="_blank"
                className="text-[var(--text-h)] text-base rounded-md bg-[var(--social-bg)] flex px-3 py-1.5 items-center gap-2 no-underline transition-shadow duration-300 hover:shadow-[var(--shadow)] max-lg:w-full max-lg:justify-center max-lg:box-border"
              >
                <img className="h-[18px] w-[18px]" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>

        {/* Social */}
        <div id="social" className="flex-1 p-8 max-lg:p-5">
          <svg className="mb-4 w-[22px] h-[22px]" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon" />
          </svg>
          <h2 className="font-medium text-2xl leading-[118%] tracking-[-0.24px] mb-2 text-[var(--text-h)] max-lg:text-xl">Connect with us</h2>
          <p className="m-0">Join the Vite community</p>
          <ul className="list-none p-0 flex gap-2 mt-8 max-lg:mt-5 max-lg:flex-wrap max-lg:justify-center">
            {[
              { href: 'https://github.com/vitejs/vite', icon: '#github-icon', label: 'GitHub' },
              { href: 'https://chat.vite.dev/', icon: '#discord-icon', label: 'Discord' },
              { href: 'https://x.com/vite_js', icon: '#x-icon', label: 'X.com' },
              { href: 'https://bsky.app/profile/vite.dev', icon: '#bluesky-icon', label: 'Bluesky' },
            ].map(({ href, icon, label }) => (
              <li key={label} className="max-lg:flex-[1_1_calc(50%-8px)]">
                <a
                  href={href}
                  target="_blank"
                  className="text-[var(--text-h)] text-base rounded-md bg-[var(--social-bg)] flex px-3 py-1.5 items-center gap-2 no-underline transition-shadow duration-300 hover:shadow-[var(--shadow)] max-lg:w-full max-lg:justify-center max-lg:box-border"
                >
                  <svg className="h-[18px] w-[18px]" role="presentation" aria-hidden="true">
                    <use href={`/icons.svg${icon}`} />
                  </svg>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="ticks" />
      <section id="spacer" className="h-[88px] border-t border-[var(--border)] max-lg:h-12" />
    </>
  )
}
() => {
  console.log(5 * 2)
}
export default App
