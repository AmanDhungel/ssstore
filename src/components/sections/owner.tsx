import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { Quote, User } from "lucide-react";

const OWNER_IMAGE_REL_PATH = "owner.jpeg";

function hasOwnerPhoto() {
  try {
    return fs.existsSync(
      path.join(process.cwd(), "public", OWNER_IMAGE_REL_PATH),
    );
  } catch {
    return false;
  }
}

export function Owner() {
  const hasPhoto = hasOwnerPhoto();

  return (
    <section
      id="owner"
      className="relative overflow-hidden bg-ink-950 py-20 sm:py-28">
      <div
        className="pointer-events-none absolute inset-0 bg-grid opacity-30"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 size-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-600/15 blur-[130px]"
        aria-hidden
      />

      <div className="container-brand relative grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
        <div className="mx-auto w-full max-w-xs lg:mx-0">
          <div className="relative aspect-4/5 overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-2xl shadow-black/40">
            {hasPhoto ? (
              <Image
                src={`/${OWNER_IMAGE_REL_PATH}`}
                alt="Owner of SS Store and Suppliers"
                fill
                sizes="(min-width: 1024px) 320px, 80vw"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-brand-800 via-ink-900 to-ink-950 p-6 text-center">
                <span className="flex size-20 items-center justify-center rounded-full bg-white/10 text-brand-200">
                  <User className="size-10" />
                </span>
                <p className="text-xs text-white/40">
                  Add your photo at
                  <br />
                  <code className="text-white/60">
                    public/{OWNER_IMAGE_REL_PATH}
                  </code>
                </p>
              </div>
            )}
          </div>
          <div className="mx-auto mt-4 w-fit rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-center text-xs font-medium text-white/70 backdrop-blur">
            Director , SS Store and Suppliers
          </div>
        </div>

        <div>
          <Quote className="size-10 text-brand-400/70" />
          <p className="mt-5 text-balance font-heading text-2xl leading-snug font-medium text-white sm:text-3xl">
            &ldquo;When someone trusts us to secure their home or business, we
            don&rsquo;t take that lightly. Every camera we install, we treat as
            if it were protecting our own family &mdash; genuine equipment,
            honest pricing, and support that&rsquo;s always just a phone call
            away.&rdquo;
          </p>
          <div className="mt-7 flex items-center gap-3">
            <div className="h-px w-10 bg-brand-400/60" />
            <div>
              <p className="font-heading text-base font-semibold text-white">
                Saurav Dhungel
              </p>
              <p className="text-sm text-white/50">
                Director, SS Store and Suppliers &mdash; Bardibas, Mahottari
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
