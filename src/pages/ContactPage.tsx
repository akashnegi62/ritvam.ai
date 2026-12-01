import { useState, type FormEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('All three fields are required.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="bg-[#121213] px-gutter pt-[clamp(7rem,16vh,10rem)] pb-[clamp(5rem,14vh,9rem)] text-[#efeee8]">
      <div className="grid grid-cols-1 gap-y-8 border-b border-[#252527] pb-12 md:grid-cols-12 md:items-end md:gap-x-[calc(var(--gutter)*1.2)]">
        <div className="md:col-span-8">
          <p className="text-[11px] font-semibold tracking-label text-[#838387] uppercase">
            Contact
          </p>
          <h1 className="mt-4 text-[clamp(3rem,8vw,6.8rem)] leading-[0.94] font-medium tracking-[-0.05em]">
            What’s on your mind
            <span
              aria-hidden="true"
              className="ml-[0.06em] inline-block size-[0.14em] bg-[#bccf3f] align-baseline"
            />
          </h1>
        </div>
        <p className="text-base leading-relaxed text-[#cfcdc5] md:col-span-4">
          A question, a shared curiosity, or just a hello. You don’t need a reason all figured out.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-y-14 md:grid-cols-12 md:gap-x-[calc(var(--gutter)*1.2)]">
        {/* Form */}
        <div className="md:col-span-7">
          <p className="text-[11px] font-semibold tracking-label text-[#838387] uppercase">
            01 / A note
          </p>
          <p className="mt-2 text-sm text-[#a9a8a3]">
            Start wherever you like. A few words are enough. All three fields are required.
          </p>

          {submitted ? (
            <div className="mt-8 border border-[#38383b] bg-[#1a1a1c] p-8">
              <div className="flex items-center gap-2.5">
                <span aria-hidden="true" className="size-[7px] bg-[#bccf3f]" />
                <p className="text-xs font-semibold tracking-label text-[#bccf3f] uppercase">
                  Note received
                </p>
              </div>
              <p className="mt-4 text-xl font-medium tracking-tight text-[#efeee8]">
                Thanks, {name}. Your message has been prepared.
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#cfcdc5]">
                No newsletter, no marketing — Sandra replies personally from Barcelona.
              </p>
              <button
                type="button"
                onClick={() => {
                  setName('');
                  setEmail('');
                  setMessage('');
                  setSubmitted(false);
                }}
                className="mt-6 border-b border-[#38383b] pb-1 text-xs font-semibold tracking-label text-[#efeee8] uppercase hover:border-[#bccf3f]"
              >
                Send another note
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-[11px] font-semibold tracking-label text-[#a9a8a3] uppercase"
                >
                  01 Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-2 w-full border-b border-[#38383b] bg-transparent py-3 text-base text-[#efeee8] placeholder:text-[#838387]/60 focus:border-[#bccf3f] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-[11px] font-semibold tracking-label text-[#a9a8a3] uppercase"
                >
                  02 Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="mt-2 w-full border-b border-[#38383b] bg-transparent py-3 text-base text-[#efeee8] placeholder:text-[#838387]/60 focus:border-[#bccf3f] focus:outline-none"
                />
              </div>

              <div>
                <div className="flex items-baseline justify-between">
                  <label
                    htmlFor="contact-message"
                    className="block text-[11px] font-semibold tracking-label text-[#a9a8a3] uppercase"
                  >
                    03 Message
                  </label>
                  <span className="font-mono text-[11px] text-[#838387] tabular-nums">
                    {message.length} / 4,000 characters
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  rows={5}
                  maxLength={4000}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write what you're thinking about..."
                  className="mt-2 w-full resize-y border-b border-[#38383b] bg-transparent py-3 text-base text-[#efeee8] placeholder:text-[#838387]/60 focus:border-[#bccf3f] focus:outline-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-[#bccf3f]">
                  {error}
                </p>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center gap-3 border border-[#efeee8] bg-[#efeee8] px-6 py-2.5 text-xs font-semibold tracking-label text-[#0a0a0b] uppercase transition-colors hover:border-[#bccf3f] hover:bg-[#bccf3f]"
                >
                  <span>Send message</span>
                </button>
              </div>

              <p className="max-w-[52ch] text-xs leading-relaxed text-[#838387]">
                Sandra Villalba (Sandra Bamboo) uses your name, email and message only to reply to
                you. No newsletter, no marketing.
              </p>
            </form>
          )}
        </div>

        {/* Direct Channels */}
        <aside className="space-y-8 md:col-span-4 md:col-start-9">
          <div>
            <p className="text-[11px] font-semibold tracking-label text-[#838387] uppercase">
              02 / Other ways in
            </p>
            <p className="mt-2 text-sm text-[#a9a8a3]">Prefer your own inbox?</p>
          </div>

          <dl className="divide-y divide-[#252527] border-t border-b border-[#252527]">
            <div className="py-4">
              <dt className="text-[11px] font-semibold tracking-label text-[#838387] uppercase">
                Email
              </dt>
              <dd className="mt-1">
                <a
                  href="mailto:hi@sandrabamboo.com"
                  className="text-base font-medium text-[#efeee8] underline decoration-[#38383b] underline-offset-4 hover:decoration-[#bccf3f]"
                >
                  hi@sandrabamboo.com
                </a>
              </dd>
            </div>
            <div className="py-4">
              <dt className="text-[11px] font-semibold tracking-label text-[#838387] uppercase">
                Phone
              </dt>
              <dd className="mt-1 font-mono text-sm text-[#cfcdc5]">+34 623 993 319</dd>
            </div>
            <div className="py-4">
              <dt className="text-[11px] font-semibold tracking-label text-[#838387] uppercase">
                Based in
              </dt>
              <dd className="mt-1 text-sm text-[#cfcdc5]">Barcelona, Spain</dd>
            </div>
            <div className="py-4">
              <dt className="text-[11px] font-semibold tracking-label text-[#838387] uppercase">
                Elsewhere
              </dt>
              <dd className="mt-2 flex flex-wrap gap-4 text-sm text-[#cfcdc5]">
                {[
                  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/sandravillalba/' },
                  { label: 'Instagram', url: 'https://www.instagram.com/sandrabamboo' },
                  { label: 'GitHub', url: 'https://github.com/bybamboo' },
                  { label: 'X', url: 'https://x.com/sandrabamboo' },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#bccf3f]"
                  >
                    <span>{s.label}</span>
                    <ArrowUpRight className="size-3" strokeWidth={1.25} />
                  </a>
                ))}
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
}
