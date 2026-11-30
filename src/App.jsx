import { useState } from 'react'
import QRCode from 'qrcode'

function App() {
  const [text, setText] = useState('')
  const [qrDataUrl, setQrDataUrl] = useState('')
  const [error, setError] = useState('')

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

  return (
    <div className="min-h-screen bg-[#111116] text-white">
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <a href="#" className="text-lg font-bold tracking-tight">
            QR<span className="text-violet-400">/</span>Generator
          </a>

          <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-gray-400">
            Free tool
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-14 md:py-20">
        <div className="mb-10 max-w-2xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-violet-400">
            Create • Scan • Share
          </p>

          <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
            Your link,
            <br />
            <span className="text-violet-400">one scan away.</span>
          </h1>

          <p className="mt-5 max-w-xl leading-7 text-gray-400">
            Turn a link or a message into a QR code you can share anywhere.
            Simple, quick, and free to use.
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
                <p className="text-sm text-gray-500">Paste a link or enter text</p>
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
              <a
                href={qrDataUrl}
                download="qr-code.png"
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
              <p className="mt-3 text-center text-sm text-red-400">{error}</p>
            )}
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 px-6 py-6">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-2 text-sm text-gray-500 sm:flex-row">
          <span>QR Code Generator</span>
          <span>Built by halima.builds</span>
        </div>
      </footer>
    </div>
  )
}

export default App