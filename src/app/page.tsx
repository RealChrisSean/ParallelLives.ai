"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [referralLink, setReferralLink] = useState("");
  const [copied, setCopied] = useState(false);
  const [source, setSource] = useState("direct");

  useEffect(() => {
    // Capture UTM source from URL
    const params = new URLSearchParams(window.location.search);
    const ref = params.get("ref");
    if (ref) setSource(ref);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;

    setStatus("loading");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source }),
      });

      const data = await res.json();

      if (data.success) {
        // Delay for anticipation
        await new Promise((r) => setTimeout(r, 300));
        setStatus("success");
        setReferralLink(`https://parallellives.ai?ref=${data.refId}`);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const copyLink = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center px-6 py-20 relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/20 via-transparent to-transparent pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-3xl mx-auto text-center relative z-10">
          {/* Logo / Brand */}
          <div className="fade-in mb-8">
            <h2 className="text-2xl font-bold text-white mb-2">ParallelLives.ai</h2>
            <span className="text-sm font-medium text-purple-400 tracking-widest uppercase">
              Coming Soon
            </span>
          </div>

          {/* Headline */}
          <h1 className="fade-in-delay-1 text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-6">
            <span className="text-white">Your future isn't linear.</span>
            <br />
            <span className="gradient-text">
              What if you could explore multiple lives—before living them?
            </span>
          </h1>

          {/* Subheadline */}
          <p className="fade-in-delay-2 text-lg sm:text-xl text-zinc-400 mb-10 max-w-xl mx-auto">
            Enter a decision. See how it plays out over years. Choose with clarity.
          </p>

          {/* Waitlist Form */}
          {status === "success" ? (
            <div className="fade-in bg-zinc-900/80 border border-zinc-800 rounded-2xl p-8 max-w-md mx-auto">
              <div className="text-4xl mb-4">✨</div>
              <h3 className="text-xl font-semibold text-white mb-2">You're in.</h3>
              <p className="text-zinc-400 mb-6">
                We'll let you know when your future is ready.
              </p>

              <div className="border-t border-zinc-800 pt-6">
                <p className="text-sm text-zinc-500 mb-3">
                  Want early access? Share with friends making a hard decision:
                </p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={referralLink}
                    readOnly
                    className="flex-1 px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-sm text-zinc-300 truncate"
                  />
                  <button
                    onClick={copyLink}
                    className="px-4 py-3 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-lg transition-colors"
                  >
                    {copied ? "Copied!" : "Copy"}
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="fade-in-delay-3 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-5 py-4 bg-zinc-900 border border-zinc-800 rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:border-purple-500 transition-colors"
                required
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="px-6 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold rounded-xl transition-all glow disabled:opacity-50"
              >
                {status === "loading" ? "Joining..." : "Join the Waitlist →"}
              </button>
            </form>
          )}

          {status === "error" && (
            <p className="text-red-400 text-sm mt-4">
              Something went wrong. Try again.
            </p>
          )}

          {/* Preview placeholder */}
          <div className="mt-16 fade-in-delay-3">
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-4 max-w-2xl mx-auto">
              <img
                src="/demonstrations.png"
                alt="Parallel Lives decision tree preview"
                className="rounded-lg w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* The Problem Section */}
      <section className="py-24 px-6 border-t border-zinc-900">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            People make life-altering decisions blind.
          </h2>
          <p className="text-xl text-zinc-400 leading-relaxed">
            They guess. They hope. They regret.
            <br />
            <span className="text-zinc-300">
              Parallel Lives shows what each road{" "}
              <em>might actually feel like.</em>
            </span>
          </p>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 px-6 bg-zinc-950">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-white text-center mb-16">
            How it works
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Enter a decision",
                desc: '"Should I take the startup job or stay at Google?"',
              },
              {
                step: "2",
                title: "See alternate futures",
                desc: "Watch both paths unfold over 1, 5, and 10 years.",
              },
              {
                step: "3",
                title: "Choose with clarity",
                desc: "See the tradeoffs. Feel the outcomes. Decide with confidence.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="text-center p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold">{item.step}</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-zinc-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-24 px-6 border-t border-zinc-900">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-zinc-500 text-sm uppercase tracking-widest mb-4">
            Built by
          </p>
          <h3 className="text-2xl font-bold text-white mb-2">Chris Sean</h3>
          <p className="text-zinc-400 mb-6">
            200K+ developers helped. Building in public.
          </p>
          <div className="flex justify-center gap-4">
            <a
              href="https://twitter.com/ChrisSean"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-white transition-colors"
            >
              Twitter/X
            </a>
            <span className="text-zinc-700">•</span>
            <a
              href="https://tiktok.com/@chrissean"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-white transition-colors"
            >
              TikTok
            </a>
            <span className="text-zinc-700">•</span>
            <a
              href="https://youtube.com/@ChrisSean"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-white transition-colors"
            >
              YouTube
            </a>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 px-6 bg-gradient-to-t from-purple-950/30 to-transparent">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Be first to test your life before you live it.
          </h2>
          <p className="text-zinc-400 mb-8">
            Join the waitlist. We'll notify you when it's ready.
          </p>

          {status !== "success" && (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-5 py-4 bg-zinc-900 border border-zinc-800 rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:border-purple-500 transition-colors"
                required
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="px-6 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold rounded-xl transition-all disabled:opacity-50"
              >
                {status === "loading" ? "Joining..." : "Join →"}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-zinc-900">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-500">
          <p>© 2025 Parallel Lives. All rights reserved.</p>
          <p>
            Built by{" "}
            <a
              href="https://twitter.com/ChrisSean"
              className="text-zinc-400 hover:text-white transition-colors"
            >
              @ChrisSean
            </a>
          </p>
        </div>
      </footer>
    </main>
  );
}
