"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { invitation as data } from "../invitation-data";
import { Countdown } from "./Countdown";
import { Ring } from "./Ring";

type Phase = "sealed" | "opening" | "open";

const FLIGHT_DELAY = 480;
const FLIGHT_DURATION = 1500;
const HANDOFF = FLIGHT_DELAY + FLIGHT_DURATION;

const namesLatin = `${data.groom.en} & ${data.bride.en}`.toUpperCase();
const namesArabic = `${data.groom.ar} و ${data.bride.ar}`;

export function Invitation() {
  const [phase, setPhase] = useState<Phase>("sealed");
  const [ringArrived, setRingArrived] = useState(false);

  const sealRef = useRef<HTMLSpanElement>(null);
  const medallionRef = useRef<HTMLDivElement>(null);
  const flyerRef = useRef<HTMLDivElement>(null);
  const flightRef = useRef<Animation | null>(null);

  // Hold the page still behind the envelope, so the ring's flight is measured
  // against the same layout the guest lands on.
  useEffect(() => {
    if (phase === "sealed") {
      const previous = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = previous;
      };
    }
  }, [phase]);

  function open() {
    if (phase !== "sealed") return;

    const skipMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (skipMotion) {
      setPhase("open");
      setRingArrived(true);
      return;
    }

    setPhase("opening");

    requestAnimationFrame(() => {
      const seal = sealRef.current?.getBoundingClientRect();
      const target = medallionRef.current?.getBoundingClientRect();
      const flyer = flyerRef.current;
      if (!seal || !target || !flyer) return;

      const scale = target.width / seal.width;
      flyer.style.width = `${seal.width}px`;

      flightRef.current = flyer.animate(
        [
          {
            transform: `translate(${seal.left}px, ${seal.top}px) scale(1) rotate(0deg)`,
            opacity: 1,
          },
          {
            transform: `translate(${(seal.left + target.left) / 2}px, ${
              seal.top - Math.min(90, seal.top * 0.5)
            }px) scale(${scale * 0.7}) rotate(-14deg)`,
            opacity: 1,
            offset: 0.55,
          },
          {
            transform: `translate(${target.left}px, ${target.top}px) scale(${scale}) rotate(0deg)`,
            opacity: 1,
          },
        ],
        {
          delay: FLIGHT_DELAY,
          duration: FLIGHT_DURATION,
          easing: "cubic-bezier(0.5, 0, 0.2, 1)",
          fill: "both",
        },
      );
    });

    window.setTimeout(() => {
      // Hand the ring over to the medallion's own frame. The flight has
      // fill: both, which outranks inline styles, so it has to be cancelled
      // before the flying copy can be taken out of the page.
      flightRef.current?.cancel();
      setRingArrived(true);
      setPhase("open");
    }, HANDOFF);
  }

  return (
    <>
      <div
        className="stage"
        data-phase={phase === "sealed" ? "sealed" : "opening"}
      >
        <button
          type="button"
          className="envelope"
          data-phase={phase === "sealed" ? "sealed" : "opening"}
          onClick={open}
          aria-label={`${data.envelope.eyebrow} — ${data.envelope.hint}`}
        >
          <span className="envelope-body" />
          <span className="envelope-card" />
          <span className="envelope-pocket">
            <svg
              className="envelope-pocket-edge"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <polyline
                points="0,40 50,68 100,40"
                fill="none"
                stroke="rgba(230,209,154,0.45)"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </span>

          <span className="envelope-flap">
            <span className="envelope-flap-face" />
            <svg
              className="envelope-flap-edge"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <polyline
                points="0,34 50,100 100,34"
                fill="none"
                stroke="rgba(230,209,154,0.75)"
                strokeWidth="1.2"
                vectorEffect="non-scaling-stroke"
              />
              <polyline
                points="0,28 50,94 100,28"
                fill="none"
                stroke="rgba(230,209,154,0.3)"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </span>

          <span className="envelope-head">
            <span className="envelope-eyebrow">{data.envelope.eyebrow}</span>
            <span className="envelope-names">{namesLatin}</span>
          </span>

          <span className="envelope-seal" ref={sealRef}>
            <Ring id="seal" />
          </span>

          <span className="envelope-hint">{data.envelope.hint}</span>
        </button>
      </div>

      <div
        className="flying-ring"
        ref={flyerRef}
        data-done={ringArrived}
        aria-hidden="true"
      >
        <Ring id="flyer" />
      </div>

      <main className="invitation" data-visible={phase !== "sealed"}>
        <section className="section hero">
          <div className="medallion" ref={medallionRef}>
            <div className="medallion-photo">
              <Image
                src="/couple.jpg"
                alt={`${data.groom.ar} و ${data.bride.ar}`}
                width={640}
                height={640}
                priority
              />
            </div>
            <div
              className="medallion-ring"
              style={{ opacity: ringArrived ? 1 : 0 }}
            >
              <Ring id="frame" />
            </div>
          </div>

          <div>
            <h1 className="names">{namesLatin}</h1>
            <p className="names-ar">{namesArabic}</p>
          </div>

          <div className="rule">
            <span className="rule-mark" />
          </div>

          <p className="eyebrow">{data.date.en}</p>
        </section>

        <Reveal>
          <section className="section">
            <p className="verse">{data.verse}</p>
            <div className="rule mt-8">
              <span className="rule-mark" />
            </div>
            <div className="letter mt-8">
              {data.letter.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="section">
            <div className="portrait">
              <Image
                src="/couple.jpg"
                alt={`${data.groom.ar} و ${data.bride.ar}`}
                width={800}
                height={1067}
                sizes="(max-width: 480px) 84vw, 400px"
              />
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="section">
            <p className="eyebrow-ar">التفاصيل</p>
            <h2 className="section-title mt-2">The Details</h2>

            <dl className="details mt-10">
              <div className="detail">
                <dt className="detail-label">التاريخ</dt>
                <dd className="detail-value">
                  {data.date.ar}
                  <span className="detail-sub">{data.date.en}</span>
                </dd>
              </div>
              <div className="detail">
                <dt className="detail-label">الوقت</dt>
                <dd className="detail-value">
                  {data.time.ar}
                  <span className="detail-sub">{data.time.en}</span>
                </dd>
              </div>
              {/* <div className="detail">
                <dt className="detail-label">المكان</dt>
                <dd className="detail-value">
                  {data.venue.ar}
                  <span className="detail-sub">{data.venue.address}</span>
                </dd>
              </div> */}
            </dl>

            {data.mapUrl && (
              <a
                className="map-link"
                href={data.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                افتح الموقع على الخريطة
              </a>
            )}
          </section>
        </Reveal>

        <Reveal>
          <section className="section">
            <h2 className="section-title">Counting Down</h2>
            <p className="eyebrow mt-4">{data.date.en}</p>
            <div className="mt-10">
              <Countdown startsAt={data.startsAt} />
            </div>
          </section>
        </Reveal>

        <footer className="closing">
          <h2 className="section-title">{data.closing.script}</h2>
          <p className="closing-ar mt-4">{data.closing.ar}</p>
          <div className="mx-auto mt-10 w-16">
            <Ring id="mark" stone={false} />
          </div>
          <p className="monogram mt-4">{data.monogram}</p>
        </footer>
      </main>
    </>
  );
}

function Reveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="reveal" data-shown={shown} ref={ref}>
      {children}
    </div>
  );
}
