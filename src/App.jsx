
import { useState } from 'react'
import QRCode from 'qrcode'

function App() {
  const [page, setPage] = useState('home')
  const [text, setText] = useState('')
  const [qrDataUrl, setQrDataUrl] = useState('')
  const [error, setError] = useState('')

  async function generateQRCode() {
    const content = text.trim()

    if (!content) {
      setError('Please enter a link or text first.')
      return
    }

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

  function downloadQRCode() {
    if (!qrDataUrl) return

    const link = document.createElement('a')
    link.href = qrDataUrl
    link.download = 'qrswift-qr-code.png'
    link.click()
  }

  function Header() {
    return (
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="text-xl font-bold tracking-tight"
          >
            QR<span className="text-violet-400">Swift</span>
          </button>

          <nav className="flex items-center gap-5 text-sm text-gray-400 sm:gap-7">
            <button
              onClick={() => navigateTo('home')}
              className={page === 'home' ? 'text-violet-400' : 'hover:text-white'}
            >
              Home
            </button>

            <button
              onClick={() => navigateTo('about')}
              className={page === 'about' ? 'text-violet-400' : 'hover:text-white'}
            >
              About
            </button>

            <button
              onClick={() => navigateTo('contact')}
              className={page === 'contact' ? 'text-violet-400' : 'hover:text-white'}
            >
              Contact
            </button>
          </nav>
        </div>
      </header>
    )
  }

  function Footer() {
    return (
      <footer className="mt-20 border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-6">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-lg font-bold">
                QR<span className="text-violet-400">Swift</span>
              </p>
              <p className="mt-2 text-sm text-gray-500">
                Create. Scan. Share.
              </p>
            </div>

            <div className="flex flex-wrap gap-x-5 gap-y-3 text-sm text-gray-500">
              <button onClick={() => navigateTo('home')} className="hover:text-violet-400">
                Home
              </button>
              <button onClick={() => navigateTo('about')} className="hover:text-violet-400">
                About
              </button>
              <button onClick={() => navigateTo('contact')} className="hover:text-violet-400">
                Contact
              </button>
              <button onClick={() => navigateTo('privacy')} className="hover:text-violet-400">
                Privacy Policy
              </button>
              <button onClick={() => navigateTo('terms')} className="hover:text-violet-400">
                Terms
              </button>
            </div>
          </div>

          <div className="border-t border-white/10 pt-5 text-sm text-gray-500">
            <p>© {new Date().getFullYear()} QRSWift. All rights reserved.</p>
          </div>
        </div>
      </footer>
    )
  }

  function HomePage() {
    return (
      <>
        <main className="mx-auto max-w-6xl px-6 py-14 md:py-20">
          <div className="mb-10 max-w-2xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-violet-400">
              Create • Scan • Share
            </p>

            <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
              Free QR Code
              <br />
              <span className="text-violet-400">Generator Online.</span>
            </h1>

            <p className="mt-5 max-w-xl leading-7 text-gray-400">
              Create free QR codes for website links and text in seconds.
              Download your QR code as a PNG image and share it anywhere.
              No account required.
            </p>
          </div>

          <section className="grid gap-5 md:grid-cols-[1.2fr_0.8fr]">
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

              <label htmlFor="qr-content" className="mb-2 block text-sm text-gray-300">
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

              {error && (
                <p className="mt-3 text-sm text-red-400">{error}</p>
              )}
            </div>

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
                <button
                  type="button"
                  onClick={downloadQRCode}
                  className="mt-5 rounded-xl border border-violet-400/40 px-5 py-2.5 text-sm font-semibold text-violet-300 transition hover:bg-violet-500/10"
                >
                  Download PNG
                </button>
              ) : (
                <p className="mt-5 text-center text-xs text-gray-500">
                  Enter content to get started
                </p>
              )}
            </div>
          </section>

          {/* SEO CONTENT */}
          <section className="mx-auto mt-20 max-w-4xl">
            <div className="border-t border-white/10 pt-12">
              <h2 className="text-2xl font-bold sm:text-3xl">
                Create Free QR Codes Online with QRSWift
              </h2>

              <p className="mt-5 leading-8 text-gray-400">
                QRSWift is a free online QR code generator that makes it
                easy to turn website links and text into scannable QR codes.
                Create your code in seconds and download it as a PNG image
                without creating an account.
              </p>

              <h3 className="mt-10 text-xl font-semibold">
                How to Create a QR Code
              </h3>

              <ol className="mt-4 list-decimal space-y-3 pl-6 leading-7 text-gray-400">
                <li>Enter a website link or text in the content box.</li>
                <li>Click the Generate QR code button.</li>
                <li>Preview your generated QR code.</li>
                <li>Click Download PNG to save your QR code.</li>
              </ol>

              <h3 className="mt-10 text-xl font-semibold">
                What Can You Create QR Codes For?
              </h3>

              <p className="mt-4 leading-8 text-gray-400">
                With QRSWift, you can create QR codes for website URLs,
                social media links, contact information written as text,
                messages, and other text-based content.
              </p>

              <h3 className="mt-10 text-xl font-semibold">
                Why Use QRSWift?
              </h3>

              <ul className="mt-4 list-disc space-y-3 pl-6 leading-7 text-gray-400">
                <li>Free QR code generation.</li>
                <li>No account or registration required.</li>
                <li>Quick QR code previews.</li>
                <li>Download QR codes as PNG images.</li>
                <li>Simple and easy-to-use interface.</li>
              </ul>
            </div>
          </section>
        </main>
      </>
    )
  }

  function AboutPage() {
    return (
      <main className="mx-auto min-h-[65vh] max-w-4xl px-6 py-16">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-violet-400">
          About us
        </p>

        <h1 className="text-4xl font-bold sm:text-5xl">
          About <span className="text-violet-400">QRSWift</span>
        </h1>

        <p className="mt-8 leading-8 text-gray-400">
          QRSWift is a free online QR code generator designed to make
          creating and sharing QR codes simple. Whether you need to turn
          a website link, social media link or text into a QR code,
          QRSWift helps you do it quickly.
        </p>

        <h2 className="mt-10 text-2xl font-semibold">Our purpose</h2>

        <p className="mt-4 leading-8 text-gray-400">
          We want to make QR code creation accessible and straightforward.
          Our tool provides a simple way to generate QR codes and download
          them as PNG images without requiring an account.
        </p>
      </main>
    )
  }

  function ContactPage() {
    return (
      <main className="mx-auto min-h-[65vh] max-w-4xl px-6 py-16">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-violet-400">
          Get in touch
        </p>

        <h1 className="text-4xl font-bold sm:text-5xl">
          Contact <span className="text-violet-400">Us</span>
        </h1>

        <p className="mt-8 leading-8 text-gray-400">
          Have a question, suggestion or feedback about QRSWift?
          We would love to hear from you.
        </p>

        <div className="mt-10 rounded-2xl border border-white/10 bg-[#1b1b24] p-6 sm:p-8">
          <h2 className="text-xl font-semibold">Send us an email</h2>

          <p className="mt-3 leading-7 text-gray-400">
            You can contact us directly at:
          </p>

          <a
            href="mailto:hmtech@gmail.com"
            className="mt-3 inline-block font-semibold text-violet-400 hover:text-violet-300"
          >
            hmtech@gmail.com
          </a>

          <p className="mt-5 text-sm text-gray-500">
            We welcome feedback, questions and suggestions about the website.
          </p>
        </div>
      </main>
    )
  }

  function PrivacyPage() {
    return (
      <main className="mx-auto min-h-[65vh] max-w-4xl px-6 py-16">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-violet-400">
          Your information
        </p>

        <h1 className="text-4xl font-bold sm:text-5xl">
          Privacy <span className="text-violet-400">Policy</span>
        </h1>

        <p className="mt-5 text-sm text-gray-500">
          Last updated: December 5, 2026
        </p>

        <div className="mt-10 space-y-8 leading-8 text-gray-400">
          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              1. Introduction
            </h2>
            <p>
              Welcome to QRSWift. We respect your privacy and aim to be
              transparent about how information may be handled when you
              visit and use our website.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              2. Information you enter
            </h2>
            <p>
              QRSWift generates QR codes in your browser using the content
              you enter. The current QR generation feature does not require
              you to create an account. Avoid entering confidential,
              sensitive or private information into QR codes.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              3. Cookies and advertising
            </h2>
            <p>
              QRSWift uses third-party advertising services, including
              Monetag. These services may use cookies, device information
              or similar technologies to display advertisements, measure
              advertising performance and support their services.
            </p>
            <p className="mt-3">
              Third-party advertising providers may process information
              according to their own privacy policies and practices.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              4. Third-party services
            </h2>
            <p>
              Our website may contain or use services provided by third
              parties. We do not control the privacy practices of those
              services. Please review their privacy policies for more
              information.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              5. Changes to this policy
            </h2>
            <p>
              We may update this Privacy Policy when our website or services
              change. Updates will be published on this page.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              6. Contact
            </h2>
            <p>
              If you have questions about this Privacy Policy, contact us
              at hmtech@gmail.com.
            </p>
          </section>
        </div>
      </main>
    )
  }

  function TermsPage() {
    return (
      <main className="mx-auto min-h-[65vh] max-w-4xl px-6 py-16">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-violet-400">
          Website guidelines
        </p>

        <h1 className="text-4xl font-bold sm:text-5xl">
          Terms of <span className="text-violet-400">Use</span>
        </h1>

        <p className="mt-5 text-sm text-gray-500">
          Last updated: December 5, 2026
        </p>

        <div className="mt-10 space-y-8 leading-8 text-gray-400">
          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              1. Agreement
            </h2>
            <p>
              By accessing or using QRSWift, you agree to these Terms of Use.
              If you do not agree with these terms, please do not use the
              website.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              2. Use of the tool
            </h2>
            <p>
              QRSWift provides a tool for generating QR codes from links
              and text. You agree to use the service responsibly and
              lawfully.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              3. Your responsibility
            </h2>
            <p>
              You are responsible for the content you enter and the QR codes
              you create or distribute. Do not use QRSWift to facilitate
              fraud, harassment, unlawful activity or harmful content.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              4. Availability
            </h2>
            <p>
              We aim to keep QRSWift available and working properly, but
              we cannot guarantee uninterrupted access or that the service
              will always be error-free.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              5. Changes to the service
            </h2>
            <p>
              We may update, change or discontinue parts of the website
              when necessary.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              6. Contact
            </h2>
            <p>
              If you have questions about these Terms of Use, contact us
              at hmtech@gmail.com.
            </p>
          </section>
        </div>
      </main>
    )
  }

  return (
    <div className="min-h-screen bg-[#111116] text-white">
      <Header />

      {page === 'home' && <HomePage />}
      {page === 'about' && <AboutPage />}
      {page === 'contact' && <ContactPage />}
      {page === 'privacy' && <PrivacyPage />}
      {page === 'terms' && <TermsPage />}

      <Footer />
    </div>
  )
}

export default App
