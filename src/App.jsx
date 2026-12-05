
import { useState } from 'react'
import QRCode from 'qrcode'

function App() {
  const [text, setText] = useState('')
  const [qrDataUrl, setQrDataUrl] = useState('')
  const [error, setError] = useState('')
  const [page, setPage] = useState('home')
  const [contactMessage, setContactMessage] = useState('')

  async function generateQRCode() {
    const content = text.trim()

    if (!content) return

    try {
      const imageUrl = await QRCode.toDataURL(content, {
        width: 320,
        margin: 2,
        color: {
          dark: '#111116',
          light: '#ffffff',
        },
      })

      setQrDataUrl(imageUrl)
      setError('')
    } catch {
      setError('Could not generate the QR code. Please try again.')
      setQrDataUrl('')
    }
  }

  function handleTextChange(event) {
    setText(event.target.value)
    setQrDataUrl('')
    setError('')
  }

  function navigateTo(nextPage) {
    setPage(nextPage)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleContactSubmit(event) {
    event.preventDefault()
    setContactMessage('Thank you for reaching out! Please email us directly at your contact email.')
  }

  const navItems = [
    { label: 'Home', value: 'home' },
    { label: 'About', value: 'about' },
    { label: 'Contact', value: 'contact' },
  ]

  return (
    <div className="min-h-screen bg-[#111116] text-white flex flex-col">

      {/* HEADER */}
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">

          <button
            onClick={() => navigateTo('home')}
            className="text-xl font-bold tracking-tight"
          >
            QR<span className="text-violet-400">Swift</span>
          </button>

          <nav className="flex items-center gap-5 text-sm">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => navigateTo(item.value)}
                className={`transition hover:text-violet-400 ${
                  page === item.value
                    ? 'text-violet-400'
                    : 'text-gray-400'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

        </div>
      </header>

      {/* HOME PAGE */}
      {page === 'home' && (
        <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-14 md:py-20">

          <div className="mb-10 max-w-2xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-violet-400">
              Create • Scan • Share
            </p>

            <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
              Your link,
              <br />
              <span className="text-violet-400">
                one scan away.
              </span>
            </h1>

            <p className="mt-5 max-w-xl leading-7 text-gray-400">
              Turn a link or a message into a QR code you can share
              anywhere. Simple, quick, and free to use with QRSWift.
            </p>
          </div>

          <section className="grid gap-5 md:grid-cols-[1.2fr_0.8fr]">

            {/* INPUT CARD */}
            <div className="rounded-2xl border border-white/10 bg-[#1b1b24] p-6 sm:p-8">

              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-500/15 font-bold text-violet-300">
                  01
                </div>

                <div>
                  <h2 className="font-semibold">Your content</h2>
                  <p className="text-sm text-gray-500">
                    Paste a link or enter text
                  </p>
                </div>
              </div>

              <label
                htmlFor="qr-content"
                className="mb-2 block text-sm text-gray-300"
              >
                Link or text
              </label>

              <textarea
                id="qr-content"
                value={text}
                onChange={handleTextChange}
                placeholder="https://yourwebsite.com"
                rows={5}
                className="w-full resize-y rounded-xl border border-white/10 bg-[#111116] p-4 text-sm text-white outline-none placeholder:text-gray-600 focus:border-violet-400"
              />

              <button
                type="button"
                onClick={generateQRCode}
                disabled={!text.trim()}
                className="mt-5 w-full rounded-xl bg-violet-500 px-6 py-3.5 font-semibold text-white transition hover:bg-violet-400 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Generate QR code
              </button>

              <p className="mt-4 text-xs text-gray-500">
                No account needed. Your content stays yours.
              </p>
            </div>

            {/* QR PREVIEW */}
            <div className="flex min-h-[340px] flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#1b1b24] p-6 sm:p-8">

              <div className="mb-6 flex w-full items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 font-bold text-gray-400">
                  02
                </div>

                <div>
                  <h2 className="font-semibold">Your QR code</h2>
                  <p className="text-sm text-gray-500">
                    {qrDataUrl ? 'Your code is ready' : 'Preview appears here'}
                  </p>
                </div>
              </div>

              <div className="flex h-48 w-48 items-center justify-center rounded-2xl border border-dashed border-white/15 bg-[#111116] p-3">

                {qrDataUrl ? (
                  <img
                    src={qrDataUrl}
                    alt="Generated QR code"
                    className="h-full w-full rounded-lg object-contain"
                  />
                ) : (
                  <div className="text-center">
                    <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-xl bg-violet-500/10 text-2xl text-violet-300">
                      ▦
                    </div>

                    <p className="text-sm text-gray-500">
                      Your code will
                      <br />
                      appear here
                    </p>
                  </div>
                )}

              </div>

              {qrDataUrl ? (
                <a
                  href={qrDataUrl}
                  download="qrswift-code.png"
                  className="mt-5 rounded-xl border border-violet-400/40 px-5 py-2.5 text-sm font-semibold text-violet-300 transition hover:bg-violet-500/10"
                >
                  Download PNG
                </a>
              ) : (
                <p className="mt-5 text-center text-xs text-gray-500">
                  Enter content to get started
                </p>
              )}

              {error && (
                <p className="mt-3 text-center text-sm text-red-400">
                  {error}
                </p>
              )}

            </div>
          </section>

          {/* FEATURES */}
          <section className="mt-20">
            <div className="mb-8 text-center">
              <h2 className="text-2xl font-bold">
                Everything you need to create QR codes
              </h2>
              <p className="mt-3 text-gray-400">
                A simple tool designed to make sharing easier.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-3">
              {[
                {
                  icon: '⚡',
                  title: 'Fast and simple',
                  description: 'Generate your QR code in seconds without complicated steps.',
                },
                {
                  icon: '↓',
                  title: 'Easy downloads',
                  description: 'Download your generated QR code as a PNG image.',
                },
                {
                  icon: '🔒',
                  title: 'No account needed',
                  description: 'Start creating QR codes without signing up.',
                },
              ].map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-white/10 bg-[#1b1b24] p-6"
                >
                  <div className="mb-4 text-2xl text-violet-400">
                    {feature.icon}
                  </div>

                  <h3 className="font-semibold">
                    {feature.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-400">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

        </main>
      )}

      {/* ABOUT PAGE */}
      {page === 'about' && (
        <main className="mx-auto w-full max-w-4xl flex-1 px-6 py-20">

          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-violet-400">
            About Us
          </p>

          <h1 className="text-4xl font-bold sm:text-5xl">
            Making sharing <span className="text-violet-400">simpler.</span>
          </h1>

          <div className="mt-10 space-y-6 leading-8 text-gray-400">

            <p>
              Welcome to QRSWift, a simple and accessible QR code
              generation tool designed to make sharing information easier.
            </p>

            <p>
              Whether you want to share a website link, a message or other
              text, QRSWift helps you turn your content into a QR code
              that people can scan using their devices.
            </p>

            <h2 className="pt-5 text-2xl font-bold text-white">
              Our mission
            </h2>

            <p>
              Our goal is to make QR code creation quick, convenient and
              accessible to everyone. We believe useful digital tools
              should be easy to understand and simple to use.
            </p>

            <h2 className="pt-5 text-2xl font-bold text-white">
              Why QRSWift?
            </h2>

            <p>
              No complicated setup, no account registration and no
              unnecessary steps. Just enter your content, generate your
              QR code and download it.
            </p>

          </div>

          <button
            onClick={() => navigateTo('home')}
            className="mt-10 rounded-xl bg-violet-500 px-6 py-3 font-semibold hover:bg-violet-400"
          >
            Create a QR code
          </button>

        </main>
      )}

      {/* CONTACT PAGE */}
      {page === 'contact' && (
        <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-20">

          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-violet-400">
            Get in touch
          </p>

          <h1 className="text-4xl font-bold">
            Contact <span className="text-violet-400">QRSWift.</span>
          </h1>

          <p className="mt-5 leading-7 text-gray-400">
            Have a question, suggestion or need help using QRSWift?
            We'd love to hear from you.
          </p>

          <div className="mt-10 rounded-2xl border border-white/10 bg-[#1b1b24] p-6 sm:p-8">

            <h2 className="text-xl font-semibold">
              Send us an email
            </h2>

            <p className="mt-3 text-gray-400">
              You can contact us directly at:
            </p>

            <p className="mt-3 font-semibold text-violet-400">
              [hmtech@gmail.com]
            </p>

            <p className="mt-5 text-sm text-gray-500">
              We welcome feedback, questions and reports about issues
              with the website.
            </p>

          </div>

        </main>
      )}

      {/* PRIVACY POLICY */}
      {page === 'privacy' && (
        <main className="mx-auto w-full max-w-4xl flex-1 px-6 py-16">

          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-violet-400">
            Legal
          </p>

          <h1 className="text-4xl font-bold">
            Privacy Policy
          </h1>

          <p className="mt-4 text-sm text-gray-500">
            Last updated: December 2026
          </p>

          <div className="mt-10 space-y-7 leading-7 text-gray-400">

            <section>
              <h2 className="mb-2 text-xl font-semibold text-white">
                1. Introduction
              </h2>
              <p>
                Welcome to QRSWift. We respect your privacy and are
                committed to explaining how information may be handled
                when you use our website.
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-xl font-semibold text-white">
                2. Information you enter
              </h2>
              <p>
                QRSWift processes the text or links you enter to generate
                QR codes in your browser. Our current QR generation
                functionality does not require an account or intentionally
                send the entered content to our own server.
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-xl font-semibold text-white">
                3. Advertising and cookies
              </h2>
              <p>
                We use third-party advertising services, including Monetag,
                to display advertisements. These providers may use cookies,
                identifiers or similar technologies to deliver and measure
                advertisements, subject to applicable consent requirements.
              </p>
              <p className="mt-3">
                Third-party advertising providers may collect information
                such as browser details, device information and interactions
                with advertisements according to their own privacy policies.
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-xl font-semibold text-white">
                4. How we use information
              </h2>
              <p>
                Information may be used to operate, maintain, protect and
                improve the website, respond to enquiries and support
                advertising services.
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-xl font-semibold text-white">
                5. Third-party services
              </h2>
              <p>
                Advertisements and other third-party services may have
                their own privacy policies and data practices. We encourage
                visitors to review the privacy information provided by
                those services.
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-xl font-semibold text-white">
                6. Your privacy choices
              </h2>
              <p>
                You may manage cookies through your browser settings.
                Where required, we will provide appropriate consent
                mechanisms for advertising and tracking technologies.
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-xl font-semibold text-white">
                7. Changes to this policy
              </h2>
              <p>
                We may update this Privacy Policy when our services or
                legal obligations change. Updates will be published
                on this page.
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-xl font-semibold text-white">
                8. Contact
              </h2>
              <p>
                For privacy-related questions, contact us using the
                contact details on our Contact page.
              </p>
            </section>

          </div>
        </main>
      )}

      {/* TERMS OF SERVICE */}
      {page === 'terms' && (
        <main className="mx-auto w-full max-w-4xl flex-1 px-6 py-16">

          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-violet-400">
            Legal
          </p>

          <h1 className="text-4xl font-bold">
            Terms of Service
          </h1>

          <p className="mt-4 text-sm text-gray-500">
            Last updated: December 2026
          </p>

          <div className="mt-10 space-y-7 leading-7 text-gray-400">

            <section>
              <h2 className="mb-2 text-xl font-semibold text-white">
                1. Acceptance of terms
              </h2>
              <p>
                By accessing or using QRSWift, you agree to these Terms
                of Service. If you do not agree, please discontinue
                using the website.
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-xl font-semibold text-white">
                2. Use of the service
              </h2>
              <p>
                QRSWift provides a tool for generating QR codes from
                text and links. You agree to use the service lawfully
                and responsibly.
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-xl font-semibold text-white">
                3. Prohibited use
              </h2>
              <p>
                You must not use QRSWift to facilitate fraud, distribute
                malicious links, violate another person's rights or
                engage in unlawful activities.
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-xl font-semibold text-white">
                4. QR codes and responsibility
              </h2>
              <p>
                You are responsible for the content you encode in your
                QR codes and for checking that the generated codes
                contain the intended information.
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-xl font-semibold text-white">
                5. Availability
              </h2>
              <p>
                We aim to keep QRSWift available and functioning, but
                we cannot guarantee uninterrupted access or that the
                service will always be error-free.
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-xl font-semibold text-white">
                6. Limitation of liability
              </h2>
              <p>
                To the extent permitted by applicable law, QRSWift
                is not responsible for losses arising from misuse of
                generated QR codes or temporary service interruptions.
              </p>
            </section>

            <section>
              <h2 className="mb-2 text-xl font-semibold text-white">
                7. Changes to these terms
              </h2>
              <p>
                We may update these terms from time to time. Continued
                use of the website after changes are published means
                you accept the updated terms.
              </p>
            </section>

          </div>
        </main>
      )}

      {/* FOOTER */}
      <footer className="mt-auto border-t border-white/10 px-6 py-8">

        <div className="mx-auto max-w-6xl">

          <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">

            <div>
              <button
                onClick={() => navigateTo('home')}
                className="text-xl font-bold"
              >
                QR<span className="text-violet-400">Swift</span>
              </button>

              <p className="mt-3 max-w-sm text-sm leading-6 text-gray-500">
                Create, scan and share. A simple free QR code generator
                designed to make sharing easier.
              </p>
            </div>

            <div>
              <h3 className="mb-4 text-sm font-semibold text-white">
                Explore
              </h3>

              <div className="flex flex-col gap-3 text-sm text-gray-400">
                <button onClick={() => navigateTo('home')} className="text-left hover:text-violet-400">
                  Home
                </button>

                <button onClick={() => navigateTo('about')} className="text-left hover:text-violet-400">
                  About Us
                </button>

                <button onClick={() => navigateTo('contact')} className="text-left hover:text-violet-400">
                  Contact Us
                </button>
              </div>
            </div>

            <div>
              <h3 className="mb-4 text-sm font-semibold text-white">
                Legal
              </h3>

              <div className="flex flex-col gap-3 text-sm text-gray-400">
                <button onClick={() => navigateTo('privacy')} className="text-left hover:text-violet-400">
                  Privacy Policy
                </button>

                <button onClick={() => navigateTo('terms')} className="text-left hover:text-violet-400">
                  Terms of Service
                </button>
              </div>
            </div>

          </div>

          <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-gray-500">
            © {new Date().getFullYear()} QRSWift. All rights reserved.
          </div>

        </div>
      </footer>

    </div>
  )
}

export default App
