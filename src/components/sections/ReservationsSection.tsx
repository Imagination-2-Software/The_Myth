"use client";

import { useRef, useState } from "react";
import { useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, Clock, MapPin, Phone, ArrowRight, ArrowLeft } from "lucide-react";
import { gsap, useGSAP, registerGsapPlugins } from "@/lib/gsap";
import {
  OCCASION_OPTIONS,
  TIME_SLOTS,
  getTodayKolkata,
  reservationSchema,
  type ReservationInput,
} from "@/lib/reservations/schema";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { MagneticButton } from "@/components/animations/MagneticButton";

interface ConfirmedReceipt {
  bookingReference: string;
  date: string;
  time: string;
  guests: number;
}

export function ReservationsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const stepPanelRef = useRef<HTMLDivElement>(null);

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [serverError, setServerError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<ConfirmedReceipt | null>(null);

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ReservationInput>({
    resolver: zodResolver(reservationSchema) as Resolver<ReservationInput>,
    defaultValues: {
      date: getTodayKolkata(),
      time: "20:00",
      guests: 2,
      occasion: "Casual dining",
      fullName: "",
      mobile: "",
      email: "",
      specialRequests: "",
    },
  });

  const watched = watch();

  useGSAP(
    () => {
      registerGsapPlugins();
      if (!sectionRef.current) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: labelRef.current,
            start: "top 85%",
            once: true,
          },
        });

        tl.from(labelRef.current, {
          opacity: 0,
          x: -20,
          duration: 0.6,
          ease: "power3.out",
        }).from(
          [line1Ref.current, line2Ref.current],
          {
            yPercent: 110,
            opacity: 0,
            stagger: 0.12,
            duration: 0.95,
            ease: "power4.out",
          },
          "-=0.35"
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const animateStepChange = (nextStep: 1 | 2 | 3) => {
    setServerError(null);
    if (!stepPanelRef.current) {
      setStep(nextStep);
      return;
    }
    gsap.fromTo(
      stepPanelRef.current,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.35, ease: "power3.out" }
    );
    setStep(nextStep);
  };

  const handleNextStep = async () => {
    if (step === 1) {
      const valid = await trigger(["date", "time", "guests", "occasion"]);
      if (valid) animateStepChange(2);
    } else if (step === 2) {
      const valid = await trigger([
        "fullName",
        "mobile",
        "email",
        "specialRequests",
      ]);
      if (valid) animateStepChange(3);
    }
  };

  const buildWhatsappUrl = (data: ReservationInput, refCode?: string) => {
    const lines = [
      "Hello The Myth Sky Lounge,",
      "",
      "I would like to request a table reservation.",
      "",
      ...(refCode ? [`Booking Ref: ${refCode}`] : []),
      `Guest Name: ${data.fullName}`,
      `Mobile: ${data.mobile}`,
      `Date: ${data.date}`,
      `Time: ${data.time}`,
      `Guests: ${data.guests}`,
      `Occasion: ${data.occasion}`,
      ...(data.specialRequests?.trim()
        ? [`Special Requests: ${data.specialRequests.trim()}`]
        : []),
      "",
      "Please confirm my reservation.",
      "Thank you!",
    ];

    return `https://wa.me/918948455656?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  const onSubmit = async (data: ReservationInput) => {
    setServerError(null);
    let bookingReference = "WHATSAPP-ENQUIRY";

    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        const json = await res.json();
        bookingReference = json.bookingReference || bookingReference;
      } else if (res.status !== 503) {
        const json = await res.json().catch(() => ({}));
        setServerError(
          json.error || "Unable to submit reservation request. Please try again."
        );
        return;
      }
    } catch {
      // Proceed to WhatsApp enquiry if backend is unreachable
    }

    const waUrl = buildWhatsappUrl(
      data,
      bookingReference !== "WHATSAPP-ENQUIRY" ? bookingReference : undefined
    );
    window.open(waUrl, "_blank", "noopener,noreferrer");

    setReceipt({
      bookingReference,
      date: data.date,
      time: data.time,
      guests: data.guests,
    });
  };

  const whatsappUrl = receipt ? buildWhatsappUrl(watched, receipt.bookingReference !== "WHATSAPP-ENQUIRY" ? receipt.bookingReference : undefined) : "#";

  return (
    <section
      id="reservations"
      ref={sectionRef}
      className="relative scroll-mt-20 overflow-x-clip border-t border-[var(--border-subtle)] bg-background py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-12 px-5 md:px-10 lg:grid-cols-12 lg:gap-16 lg:px-16">
        {/* Left: Editorial Intro + Authorized Venue Photo + Verified Info */}
        <div className="lg:col-span-5">
          <p
            ref={labelRef}
            className="text-xs font-medium uppercase tracking-[0.28em] text-primary"
          >
            RESERVATIONS
          </p>

          <h2 className="mt-5 font-serif text-[clamp(2.5rem,5vw,4.5rem)] font-normal leading-[1.06] tracking-[-0.02em] text-foreground">
            <span className="block overflow-hidden pb-1">
              <span ref={line1Ref} className="block will-change-transform">
                CLAIM YOUR
              </span>
            </span>
            <span className="block overflow-hidden pb-2">
              <span
                ref={line2Ref}
                className="block italic text-primary will-change-transform"
              >
                THRONE.
              </span>
            </span>
          </h2>

          <p className="mt-4 text-base text-[var(--foreground-secondary)]">
            Make the night yours.
          </p>

          <div className="mt-8 border border-[var(--border-subtle)] p-2">
            <ImageReveal
              src="/images/interior/myth-lounge-interior.jpg"
              alt="The Myth Sky Lounge seating and interior in Sigra, Varanasi"
              aspectClassName="aspect-[4/3]"
              sizes="(max-width: 1023px) 100vw, 40vw"
            />
          </div>

          <div className="mt-8 space-y-4 border-t border-[var(--border-subtle)] pt-6 text-sm text-[var(--foreground-secondary)]">
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={1.5} />
              <span>Daily, 3 PM – 12 AM</span>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={1.5} />
              <a
                href="tel:+918948455656"
                className="transition-colors hover:text-primary"
              >
                +91 8948455656
              </a>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={1.5} />
              <span>
                5th Floor, Sigra, opposite IP Mall, above Big Bazaar, Varanasi
              </span>
            </div>
          </div>
        </div>

        {/* Right: Multi-Step Reservation Form or Confirmation Receipt */}
        <div className="border border-[var(--border-subtle)] bg-surface p-6 md:p-10 lg:col-span-7">
          {receipt ? (
            <div className="py-6">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-primary text-primary">
                <Check className="h-5 w-5" strokeWidth={1.5} />
              </div>
              <h3 className="mt-6 font-serif text-3xl font-normal text-foreground">
                REQUEST RECEIVED.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--foreground-secondary)]">
                Your reservation request has been received. The Myth team will
                review availability.
              </p>

              <dl className="mt-8 grid grid-cols-2 gap-4 border-y border-[var(--border-subtle)] py-6 text-sm">
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.2em] text-[var(--foreground-muted)]">
                    Booking Reference
                  </dt>
                  <dd className="mt-1 font-serif text-lg text-primary">
                    {receipt.bookingReference}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.2em] text-[var(--foreground-muted)]">
                    Status
                  </dt>
                  <dd className="mt-1 text-foreground">Pending confirmation</dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.2em] text-[var(--foreground-muted)]">
                    Date &amp; Time
                  </dt>
                  <dd className="mt-1 text-foreground">
                    {receipt.date} at {receipt.time}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.2em] text-[var(--foreground-muted)]">
                    Guests
                  </dt>
                  <dd className="mt-1 text-foreground">{receipt.guests}</dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-primary px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-background transition-colors hover:bg-[var(--primary-hover)]"
                >
                  Enquire on WhatsApp
                </a>
                <a
                  href="tel:+918948455656"
                  className="inline-flex items-center gap-2 border border-[var(--border-strong)] px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  Call +91 8948455656
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} noValidate>
              {/* Progress Indicator */}
              <div className="mb-8">
                <div className="flex justify-between text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--foreground-muted)]">
                  <span className={step >= 1 ? "text-primary" : ""}>
                    01. Plan Visit
                  </span>
                  <span className={step >= 2 ? "text-primary" : ""}>
                    02. Guest Details
                  </span>
                  <span className={step >= 3 ? "text-primary" : ""}>
                    03. Review
                  </span>
                </div>
                <div className="mt-3 h-px w-full bg-[var(--border-subtle)]">
                  <div
                    className="h-full bg-primary transition-all duration-500"
                    style={{ width: `${(step / 3) * 100}%` }}
                  />
                </div>
              </div>

              <div ref={stepPanelRef}>
                {step === 1 && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="res-date"
                          className="block text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--foreground-secondary)]"
                        >
                          Date
                        </label>
                        <input
                          id="res-date"
                          type="date"
                          min={getTodayKolkata()}
                          {...register("date")}
                          className="mt-2 w-full border border-[var(--border-subtle)] bg-background px-4 py-3 text-sm text-foreground focus:border-primary focus:outline-none"
                        />
                        {errors.date && (
                          <p className="mt-1.5 text-xs text-red-400">
                            {errors.date.message}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="res-guests"
                          className="block text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--foreground-secondary)]"
                        >
                          Guests (1–12)
                        </label>
                        <input
                          id="res-guests"
                          type="number"
                          min={1}
                          max={12}
                          {...register("guests")}
                          className="mt-2 w-full border border-[var(--border-subtle)] bg-background px-4 py-3 text-sm text-foreground focus:border-primary focus:outline-none"
                        />
                        {errors.guests && (
                          <p className="mt-1.5 text-xs text-red-400">
                            {errors.guests.message}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <span className="block text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--foreground-secondary)]">
                        Preferred Time (3 PM – 12 AM)
                      </span>
                      <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-5">
                        {TIME_SLOTS.map((slot) => {
                          const selected = watched.time === slot;
                          return (
                            <button
                              key={slot}
                              type="button"
                              onClick={() =>
                                setValue("time", slot, { shouldValidate: true })
                              }
                              className={`border py-2.5 text-xs transition-colors ${
                                selected
                                  ? "border-primary bg-primary text-background font-medium"
                                  : "border-[var(--border-subtle)] bg-background text-foreground hover:border-primary/60"
                              }`}
                            >
                              {slot}
                            </button>
                          );
                        })}
                      </div>
                      {errors.time && (
                        <p className="mt-1.5 text-xs text-red-400">
                          {errors.time.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="res-occasion"
                        className="block text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--foreground-secondary)]"
                      >
                        Occasion
                      </label>
                      <select
                        id="res-occasion"
                        {...register("occasion")}
                        className="mt-2 w-full border border-[var(--border-subtle)] bg-background px-4 py-3 text-sm text-foreground focus:border-primary focus:outline-none"
                      >
                        {OCCASION_OPTIONS.map((occ) => (
                          <option key={occ} value={occ}>
                            {occ}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-6">
                    <div>
                      <label
                        htmlFor="res-name"
                        className="block text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--foreground-secondary)]"
                      >
                        Full Name
                      </label>
                      <input
                        id="res-name"
                        type="text"
                        {...register("fullName")}
                        placeholder="Your full name"
                        className="mt-2 w-full border border-[var(--border-subtle)] bg-background px-4 py-3 text-sm text-foreground placeholder:text-[var(--foreground-muted)] focus:border-primary focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs text-red-400">
                          {errors.fullName.message}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="res-mobile"
                          className="block text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--foreground-secondary)]"
                        >
                          Mobile Number
                        </label>
                        <input
                          id="res-mobile"
                          type="tel"
                          {...register("mobile")}
                          placeholder="+91 98XXXXXXXX"
                          className="mt-2 w-full border border-[var(--border-subtle)] bg-background px-4 py-3 text-sm text-foreground placeholder:text-[var(--foreground-muted)] focus:border-primary focus:outline-none"
                        />
                        {errors.mobile && (
                          <p className="mt-1.5 text-xs text-red-400">
                            {errors.mobile.message}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="res-email"
                          className="block text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--foreground-secondary)]"
                        >
                          Email (Optional)
                        </label>
                        <input
                          id="res-email"
                          type="email"
                          {...register("email")}
                          placeholder="you@example.com"
                          className="mt-2 w-full border border-[var(--border-subtle)] bg-background px-4 py-3 text-sm text-foreground placeholder:text-[var(--foreground-muted)] focus:border-primary focus:outline-none"
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs text-red-400">
                            {errors.email.message}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="res-requests"
                        className="block text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--foreground-secondary)]"
                      >
                        Special Requests (Optional, max 300 chars)
                      </label>
                      <textarea
                        id="res-requests"
                        rows={3}
                        maxLength={300}
                        {...register("specialRequests")}
                        className="mt-2 w-full border border-[var(--border-subtle)] bg-background px-4 py-3 text-sm text-foreground focus:border-primary focus:outline-none"
                      />
                    </div>

                    <p className="text-xs leading-relaxed text-[var(--foreground-muted)]">
                      Contact details are collected solely for reservation
                      management by The Myth Sky Lounge team.
                    </p>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-6">
                    <dl className="grid grid-cols-2 gap-4 border-b border-[var(--border-subtle)] pb-6 text-sm">
                      <div>
                        <dt className="text-[11px] uppercase tracking-[0.2em] text-[var(--foreground-muted)]">
                          Date &amp; Time
                        </dt>
                        <dd className="mt-1 text-foreground">
                          {watched.date} at {watched.time}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[11px] uppercase tracking-[0.2em] text-[var(--foreground-muted)]">
                          Guests &amp; Occasion
                        </dt>
                        <dd className="mt-1 text-foreground">
                          {watched.guests} — {watched.occasion}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[11px] uppercase tracking-[0.2em] text-[var(--foreground-muted)]">
                          Guest Name
                        </dt>
                        <dd className="mt-1 text-foreground">
                          {watched.fullName}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[11px] uppercase tracking-[0.2em] text-[var(--foreground-muted)]">
                          Mobile
                        </dt>
                        <dd className="mt-1 text-foreground">{watched.mobile}</dd>
                      </div>
                    </dl>

                    <p className="border-l-2 border-primary pl-4 text-xs leading-relaxed text-[var(--foreground-secondary)]">
                      This submits a reservation request. Your table is
                      confirmed only after approval by The Myth team.
                    </p>

                    {serverError && (
                      <p
                        role="alert"
                        className="border border-red-500/40 bg-red-950/30 p-3 text-xs text-red-300"
                      >
                        {serverError}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Navigation Buttons */}
              <div className="mt-8 flex items-center justify-between border-t border-[var(--border-subtle)] pt-6">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => animateStepChange((step - 1) as 1 | 2)}
                    className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[var(--foreground-secondary)] transition-colors hover:text-primary"
                  >
                    <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
                    <span>Back</span>
                  </button>
                ) : (
                  <span />
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="inline-flex items-center gap-2 bg-primary px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-background transition-colors hover:bg-[var(--primary-hover)]"
                  >
                    <span>Continue</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                ) : (
                  <MagneticButton>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center gap-2 bg-primary px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-background transition-colors hover:bg-[var(--primary-hover)] disabled:opacity-50"
                    >
                      {isSubmitting ? "Submitting..." : "REQUEST RESERVATION"}
                    </button>
                  </MagneticButton>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
