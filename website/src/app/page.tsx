"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { FOUNDATION_OFFER_URL, FOUNDATION_PRICE_LABEL } from "@/lib/academy-links";

const BRAND = {
  teal: "#0097B2",
  gold: "#DB910F",
  slate: "#0f172a", // slate-950
};

// Day Card Component with Pop-up Expansion
function DayCard({ day, title, gradient, imageSrc, children }: { day: number; title: string; gradient: string; imageSrc?: string; children?: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full text-left rounded-lg p-4 transition-all ${
          isOpen ? 'bg-gradient-to-r ' + gradient : 'bg-slate-800/60 hover:bg-slate-800'
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`h-10 w-10 rounded-lg flex items-center justify-center text-white text-base font-bold bg-gradient-to-br ${gradient}`}>
              {day}
            </div>
            <span className="text-lg font-semibold text-white">
              Day {day}: {title}
            </span>
          </div>
          <svg
            className={`h-5 w-5 text-white transition-transform ${isOpen ? 'rotate-180' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>

      {/* Expanded Content */}
      {isOpen && (
        <div className={`mt-2 rounded-lg p-4 bg-gradient-to-br ${gradient} text-white text-sm animate-in slide-in-from-top-2`}>
          {/* Image */}
          {imageSrc && (
            <div className="mb-4 rounded-lg overflow-hidden">
              <Image
                src={imageSrc}
                alt={`Day ${day}: ${title}`}
                width={400}
                height={225}
                className="w-full h-auto rounded-lg"
              />
            </div>
          )}

          {/* Custom content or default */}
          {children || (
            <>
              <p className="font-semibold mb-3">What you'll discover:</p>
              <ul className="space-y-1 text-sm opacity-95">
                <li>• Transformational video lesson</li>
                <li>• Practical workbook exercises</li>
                <li>• Faith-based healing tools</li>
              </ul>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950">
      {/* Hero Section - Dark Premium */}
      <section className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0097B2]/10 via-transparent to-[#DB910F]/10" />
        <div className="relative mx-auto max-w-7xl px-6 py-16 md:py-20">
          <div className="text-center max-w-4xl mx-auto">
            {/* Pill Badge */}
            <div className="inline-flex items-center rounded-full border border-slate-700 bg-slate-900/60 backdrop-blur-sm px-4 py-2 text-xs font-semibold text-slate-300 mb-6">
              <span
                className="mr-2 inline-block h-2 w-2 rounded-full"
                style={{ background: BRAND.teal }}
              />
              Faith-Based Trauma Recovery
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
              Transforming Pain Into Power
            </h1>
            <p className="mt-6 text-xl md:text-2xl text-slate-300 leading-relaxed">
              Faith-based healing programs for trauma recovery, emotional freedom, and spiritual breakthrough.
            </p>

            {/* Stats moved up under breakthrough */}
            <div className="mt-6 flex flex-wrap justify-center gap-6 text-sm text-slate-400">
              <div className="flex items-center gap-2">
                <span className="text-2xl" style={{ color: BRAND.teal }}>✓</span>
                <span>Guided Workbooks</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl" style={{ color: BRAND.teal }}>✓</span>
                <span>Faith-Based Recovery</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl" style={{ color: BRAND.teal }}>✓</span>
                <span>Trauma-Informed Care</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Grid - Dark Cards */}
      <section className="mx-auto max-w-7xl px-6 py-20 bg-slate-950">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">
            Our Healing Programs
          </h2>
          <p className="mt-4 text-lg text-slate-400 max-w-2xl mx-auto">
            Choose the program that meets you where you are in your healing journey.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2">
          {/* Foundation Course */}
          <div className="flex flex-col space-y-6">
            {/* Start 5-Day Foundation Course Button */}
            <Link
              href={FOUNDATION_OFFER_URL}
              className="block"
            >
              <div className="overflow-hidden rounded-xl shadow-xl hover:shadow-2xl transition-all transform hover:scale-[1.02]">
                <div className="h-20 md:h-24 px-12 md:px-16 flex items-center justify-center text-xl md:text-2xl font-bold text-slate-950"
                  style={{
                    backgroundImage: `linear-gradient(90deg, ${BRAND.teal}, ${BRAND.gold}, ${BRAND.teal})`,
                  }}
                >
                  Start 5-Day Foundation Course
                </div>
              </div>
            </Link>

            <div className="flex flex-col flex-1 group relative rounded-2xl border-2 border-[#0097B2]/30 bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-sm p-8 shadow-lg hover:shadow-2xl hover:border-[#0097B2] transition-all">
              <div className="absolute top-4 right-4">
                <span className="inline-flex items-center rounded-full bg-[#DB910F] px-3 py-1 text-xs font-bold text-white">
                  FEATURED
                </span>
              </div>

              <h3 className="text-2xl font-bold text-white group-hover:text-[#0097B2] transition-colors">
                'Rewire Your Mind' in 5 Days or less
              </h3>

              {/* Break Free From Section */}
              <div className="mt-4">
                <p className="text-xl font-semibold text-[#0097B2]">Break free from:</p>
                <ul className="mt-2 space-y-1 text-lg text-slate-300">
                  <li>• Grief, Anxiety, Depression</li>
                  <li>• Feeling-Stuck, Lack of Focus</li>
                  <li>• Business Loss, Financial Crises</li>
                </ul>
              </div>

              {/* 5 Day Cards */}
              <div className="mt-6 space-y-2 flex-1">
                <DayCard day={1} title="Understanding — The Unseen Battle" gradient="from-[#0097B2] to-[#10B981]" imageSrc="/images/foundation-days/day1.png">
                  <div>
                    <h4 className="font-bold text-base mb-2">Day 1: Understanding — The Unseen Battle that Controls Your Mind</h4>
                    <p className="text-sm italic mb-3 opacity-90">Theme: Awareness & Acknowledgement</p>
                    <ul className="space-y-1.5 text-sm opacity-95">
                      <li>• What is trauma and why it lingers</li>
                      <li>• Trauma-Informed Care (TIC)</li>
                      <li>• Understanding links between trauma, unseen battles and spiritual strongholds</li>
                      <li>• Day 1 workbook assignment</li>
                    </ul>
                  </div>
                </DayCard>
                <DayCard day={2} title="Rewiring Your Mind" gradient="from-[#DB910F] to-[#0097B2]" imageSrc="/images/foundation-days/day2.jpg">
                  <div>
                    <h4 className="font-bold text-base mb-2">Day 2: Rewiring Your Mind — Breaking Mental Strongholds</h4>
                    <p className="text-sm italic mb-3 opacity-90">Theme: Renewal & Transformation</p>
                    <p className="font-semibold mb-3 text-sm">What you'll discover:</p>
                    <ul className="space-y-1.5 text-sm opacity-95">
                      <li>• How negative thought patterns form and persist</li>
                      <li>• The science of neuroplasticity and mind renewal</li>
                      <li>• Biblical principles for renewing your mind (Romans 12:2)</li>
                      <li>• Practical exercises to rewire limiting beliefs</li>
                      <li>• Day 2 workbook assignment</li>
                    </ul>
                  </div>
                </DayCard>
                <DayCard day={3} title="Breaking Free" gradient="from-[#0097B2] to-[#10B981]" imageSrc="https://ugc.same-assets.com/_mj2XbIk5ljKkNu0aV2dsp68pgpDMbdc.png">
                  <div>
                    <h4 className="font-bold text-base mb-2">Day 3: Breaking Free — From Emotional Bondage to Freedom</h4>
                    <p className="text-sm italic mb-3 opacity-90">Theme: Liberation & Release</p>
                    <p className="font-semibold mb-3 text-sm">What you'll discover:</p>
                    <ul className="space-y-1.5 text-sm opacity-95">
                      <li>• Identifying emotional triggers and bondage patterns</li>
                      <li>• Breaking free from shame, guilt, and condemnation</li>
                      <li>• The power of forgiveness (self and others)</li>
                      <li>• Releasing past trauma through faith-based healing</li>
                      <li>• Day 3 workbook assignment</li>
                    </ul>
                  </div>
                </DayCard>
                <DayCard day={4} title="Emotional & Financial Recovery" gradient="from-[#DB910F] to-[#0097B2]" imageSrc="/images/foundation-days/day4.jpg">
                  <div>
                    <h4 className="font-bold text-base mb-2">Day 4: Emotional & Financial Recovery — Restoration & Breakthrough</h4>
                    <p className="text-sm italic mb-3 opacity-90">Theme: Restoration & Rebuilding</p>
                    <p className="font-semibold mb-3 text-sm">What you'll discover:</p>
                    <ul className="space-y-1.5 text-sm opacity-95">
                      <li>• The connection between emotional trauma and financial loss</li>
                      <li>• Breaking poverty mindset and scarcity thinking</li>
                      <li>• Biblical principles for financial restoration</li>
                      <li>• Healing emotional wounds that block abundance</li>
                      <li>• Day 4 workbook assignment</li>
                    </ul>
                  </div>
                </DayCard>
                <DayCard day={5} title="Reclaiming Purpose & Peace" gradient="from-[#0097B2] to-[#10B981]" imageSrc="/images/foundation-days/day5.jpg">
                  <div>
                    <h4 className="font-bold text-base mb-2">Day 5: Reclaiming Purpose & Peace — Walking in Your Destiny</h4>
                    <p className="text-sm italic mb-3 opacity-90">Theme: Purpose & Kingdom Alignment</p>
                    <p className="font-semibold mb-3 text-sm">What you'll discover:</p>
                    <ul className="space-y-1.5 text-sm opacity-95">
                      <li>• Rediscovering your God-given purpose and calling</li>
                      <li>• Moving from survival mode to purposeful living</li>
                      <li>• Creating a sustainable peace in daily life</li>
                      <li>• Building a faith-based action plan for breakthrough</li>
                      <li>• Day 5 workbook assignment and next steps</li>
                    </ul>
                  </div>
                </DayCard>
              </div>

              {/* Bottom button - aligned */}
              <div className="mt-6">
                <Link
                  href={FOUNDATION_OFFER_URL}
                  className="block"
                >
                  <div className="overflow-hidden rounded-xl shadow-xl hover:shadow-2xl transition-all transform hover:scale-[1.02]">
                    <div className="h-20 md:h-24 px-12 md:px-16 flex items-center justify-center text-xl md:text-2xl font-bold text-slate-950"
                      style={{
                        backgroundImage: `linear-gradient(90deg, ${BRAND.teal}, ${BRAND.gold}, ${BRAND.teal})`,
                      }}
                    >
                      Start 5-Day Foundation Course — {FOUNDATION_PRICE_LABEL}
                    </div>
                  </div>
                </Link>
              </div>

              <div className="mt-6 flex items-center justify-between">
                <span className="text-2xl font-bold text-[#0097B2]">{FOUNDATION_PRICE_LABEL}</span>
                <Link
                href={FOUNDATION_OFFER_URL}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-bold text-white transition-all hover:shadow-lg"
                style={{
                background: `linear-gradient(135deg, ${BRAND.teal}, ${BRAND.gold})`
                }}
                >
                  Enroll Now
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>

          {/* Root-Cause Recovery */}
          <div className="flex flex-col space-y-6">
            {/* Explore Root-Cause Recovery Button */}
            <Link
              href="/minicourses"
              className="block"
            >
              <div className="overflow-hidden rounded-xl shadow-xl hover:shadow-2xl transition-all transform hover:scale-[1.02]">
                <div className="h-20 md:h-24 px-12 md:px-16 flex items-center justify-center text-xl md:text-2xl font-bold text-slate-950"
                  style={{
                    backgroundImage: `linear-gradient(90deg, ${BRAND.teal}, ${BRAND.gold}, ${BRAND.teal})`,
                  }}
                >
                  Explore Root-Cause Recovery
                </div>
              </div>
            </Link>

            <div className="flex flex-col flex-1 group relative rounded-2xl border-2 border-slate-700 bg-slate-900/90 backdrop-blur-sm p-8 shadow-lg hover:shadow-2xl hover:border-[#DB910F] transition-all">
              <div className="h-12 w-12 rounded-xl bg-[#DB910F] flex items-center justify-center text-white text-xl font-bold mb-4">
                18
              </div>
              <h3 className="text-2xl font-bold text-white group-hover:text-[#DB910F] transition-colors">
                What Is Your Inner Voice Telling You?
              </h3>
              <p className="mt-3 text-slate-300 leading-relaxed text-lg">
                Recognize the struggle. Explore what lies beneath it through faith-based teachings and practical workbooks.
              </p>
              <div className="mt-6 grid grid-cols-2 auto-rows-fr gap-3 flex-1">
                <Link href="/minicourses" className="flex min-h-[76px] items-center justify-center rounded-xl border border-[#0097B2] bg-slate-800/70 px-3 py-4 text-center text-sm sm:text-base font-semibold text-[#DB910F] hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0097B2] transition-colors">“I Can't Forgive Myself”</Link>
                <Link href="/minicourses" className="flex min-h-[76px] items-center justify-center rounded-xl border border-[#0097B2] bg-slate-800/70 px-3 py-4 text-center text-sm sm:text-base font-semibold text-[#DB910F] hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0097B2] transition-colors">“What If It Happens Again?”</Link>
                <Link href="/minicourses" className="flex min-h-[76px] items-center justify-center rounded-xl border border-[#0097B2] bg-slate-800/70 px-3 py-4 text-center text-sm sm:text-base font-semibold text-[#DB910F] hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0097B2] transition-colors">“Why Does This Keep Happening to Me?”</Link>
                <Link href="/minicourses" className="flex min-h-[76px] items-center justify-center rounded-xl border border-[#0097B2] bg-slate-800/70 px-3 py-4 text-center text-sm sm:text-base font-semibold text-[#DB910F] hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0097B2] transition-colors">“Why Can't I Let Go?”</Link>
                <Link href="/minicourses" className="flex min-h-[76px] items-center justify-center rounded-xl border border-[#0097B2] bg-slate-800/70 px-3 py-4 text-center text-sm sm:text-base font-semibold text-[#DB910F] hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0097B2] transition-colors">“I Can't See a Way Forward”</Link>
                <Link href="/minicourses" className="flex min-h-[76px] items-center justify-center rounded-xl border border-[#0097B2] bg-slate-800/70 px-3 py-4 text-center text-sm sm:text-base font-semibold text-[#DB910F] hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0097B2] transition-colors">“What Is My Purpose Now?”</Link>
                <Link href="/minicourses" className="flex min-h-[76px] items-center justify-center rounded-xl border border-[#0097B2] bg-slate-800/70 px-3 py-4 text-center text-sm sm:text-base font-semibold text-[#DB910F] hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0097B2] transition-colors">“I'm Tired of Being Strong”</Link>
                <Link href="/minicourses" className="flex min-h-[76px] items-center justify-center rounded-xl border border-[#0097B2] bg-slate-800/70 px-3 py-4 text-center text-sm sm:text-base font-semibold text-[#DB910F] hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0097B2] transition-colors">“I Can't Get Past What They Did to Me”</Link>
                <Link href="/minicourses" className="flex min-h-[76px] items-center justify-center rounded-xl border border-[#0097B2] bg-slate-800/70 px-3 py-4 text-center text-sm sm:text-base font-semibold text-[#DB910F] hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0097B2] transition-colors">“I'm Angry With Myself”</Link>
                <Link href="/minicourses" className="flex min-h-[76px] items-center justify-center rounded-xl border border-[#0097B2] bg-slate-800/70 px-3 py-4 text-center text-sm sm:text-base font-semibold text-[#DB910F] hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0097B2] transition-colors">“Everything Feels Like Too Much”</Link>
                <Link href="/minicourses" className="flex min-h-[76px] items-center justify-center rounded-xl border border-[#0097B2] bg-slate-800/70 px-3 py-4 text-center text-sm sm:text-base font-semibold text-[#DB910F] hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0097B2] transition-colors">“My Past Still Controls My Present”</Link>
                <Link href="/minicourses" className="flex min-h-[76px] items-center justify-center rounded-xl border border-[#0097B2] bg-slate-800/70 px-3 py-4 text-center text-sm sm:text-base font-semibold text-[#DB910F] hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0097B2] transition-colors">“Why Do I Feel Guilty Saying No?”</Link>
                <Link href="/minicourses" className="flex min-h-[76px] items-center justify-center rounded-xl border border-[#0097B2] bg-slate-800/70 px-3 py-4 text-center text-sm sm:text-base font-semibold text-[#DB910F] hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0097B2] transition-colors">“How Do I Start All Over Again?”</Link>
                <Link href="/minicourses" className="flex min-h-[76px] items-center justify-center rounded-xl border border-[#0097B2] bg-slate-800/70 px-3 py-4 text-center text-sm sm:text-base font-semibold text-[#DB910F] hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0097B2] transition-colors">“How Can I Forgive After What Happened?”</Link>
                <Link href="/minicourses" className="flex min-h-[76px] items-center justify-center rounded-xl border border-[#0097B2] bg-slate-800/70 px-3 py-4 text-center text-sm sm:text-base font-semibold text-[#DB910F] hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0097B2] transition-colors">“I Don't Know Who I Am Anymore”</Link>
                <Link href="/minicourses" className="flex min-h-[76px] items-center justify-center rounded-xl border border-[#0097B2] bg-slate-800/70 px-3 py-4 text-center text-sm sm:text-base font-semibold text-[#DB910F] hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0097B2] transition-colors">“How Do I Live Without Them?”</Link>
                <Link href="/minicourses" className="flex min-h-[76px] items-center justify-center rounded-xl border border-[#0097B2] bg-slate-800/70 px-3 py-4 text-center text-sm sm:text-base font-semibold text-[#DB910F] hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0097B2] transition-colors">“Even the Simplest Things Feel Difficult”</Link>
                <Link href="/minicourses" className="flex min-h-[76px] items-center justify-center rounded-xl border border-[#0097B2] bg-slate-800/70 px-3 py-4 text-center text-sm sm:text-base font-semibold text-[#DB910F] hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0097B2] transition-colors">“My Mind Never Seems to Rest”</Link>
              </div>

              {/* Bottom section - aligned */}
              <div className="mt-6 flex items-center justify-between">
                <span className="text-2xl font-bold text-[#DB910F]">$49 each</span>
                <Link
                  href="/minicourses"
                  className="inline-flex items-center gap-2 text-[#DB910F] font-semibold hover:gap-3 transition-all"
                >
                  Browse Library
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
              <p className="mt-6 text-center text-lg font-bold text-white leading-relaxed">
                18 faith-based mini-courses exploring trauma, pain and emotional distress, with practical workbooks.
              </p>
              <div className="mt-6 flex justify-center">
                <Link
                  href="/minicourses"
                  className="block"
                >
                  <div className="overflow-hidden rounded-xl shadow-xl hover:shadow-2xl transition-all transform hover:scale-[1.02]">
                    <div className="h-20 md:h-24 px-12 md:px-16 flex items-center justify-center text-xl md:text-2xl font-bold text-slate-950 whitespace-nowrap"
                      style={{
                        backgroundImage: `linear-gradient(90deg, ${BRAND.teal}, ${BRAND.gold}, ${BRAND.teal})`,
                      }}
                    >
                      Explore Root-Cause Recovery
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </div>

          {/* Recovery Series */}
          <div className="group relative rounded-2xl border-2 border-slate-700 bg-slate-900/90 backdrop-blur-sm p-8 shadow-lg hover:shadow-2xl hover:border-[#0097B2] transition-all">
            <div className="h-12 w-12 rounded-xl flex items-center justify-center text-white text-xl font-bold mb-4"
              style={{
                backgroundImage: `linear-gradient(135deg, ${BRAND.teal}, #10B981)`,
              }}
            >
              15+
            </div>
            <h3 className="text-2xl font-bold text-white group-hover:text-[#0097B2] transition-colors">
              Recovery Series
            </h3>
            <p className="mt-3 text-slate-300 leading-relaxed">
              Deep-dive courses on specific recovery topics: anxiety, depression, grief, boundaries, identity, forgiveness, and more.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-slate-400">
              <li className="flex items-start gap-2">
                <span className="text-[#0097B2] font-bold">✓</span>
                <span>Comprehensive topic coverage</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#0097B2] font-bold">✓</span>
                <span>Biblical foundations</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#0097B2] font-bold">✓</span>
                <span>Long-term transformation tools</span>
              </li>
            </ul>
            <div className="mt-6">
              <Link
                href="/courses/transformational-course"
                className="inline-flex items-center gap-2 text-[#0097B2] font-semibold hover:gap-3 transition-all"
              >
                View All Courses
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Mastermind */}
          <div className="group relative rounded-2xl border-2 border-slate-700 bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-sm p-8 shadow-lg hover:shadow-2xl hover:border-[#DB910F] transition-all">
            <div className="h-12 w-12 rounded-xl flex items-center justify-center text-white text-xl font-bold mb-4"
              style={{
                backgroundImage: `linear-gradient(135deg, ${BRAND.gold}, ${BRAND.teal})`,
              }}
            >
              ★
            </div>
            <h3 className="text-2xl font-bold text-white group-hover:text-[#DB910F] transition-colors">
              Mastermind Group
            </h3>
            <p className="mt-3 text-slate-300 leading-relaxed">
              Join a community of high-achieving believers committed to breakthrough, accountability, and kingdom-driven success.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-slate-400">
              <li className="flex items-start gap-2">
                <span className="text-[#DB910F] font-bold">✓</span>
                <span>Live group coaching sessions</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#DB910F] font-bold">✓</span>
                <span>Peer accountability & support</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#DB910F] font-bold">✓</span>
                <span>Exclusive resources & training</span>
              </li>
            </ul>
            <div className="mt-6">
              <span className="text-sm text-slate-500 italic">Application required</span>
            </div>
          </div>
        </div>
      </section>

      {/* Discover Root Cause Section - PRESERVED FOR MINI-COURSES PAGE */}
      {/* This section content will be moved to /minicourses page hero
      <section className="bg-slate-900 border-y border-slate-800 py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">
            What Is Your Inner Voice Telling You?
          </h2>
          <p className="mt-4 text-xl text-slate-300">
            18 faith-based mini-courses exploring trauma, pain and emotional distress, with practical workbooks.
          </p>
          <div className="mt-10 flex justify-center">
            <Link
              href="/minicourses"
              className="group relative"
            >
              <div className="overflow-hidden rounded-xl border-2 border-slate-700 bg-slate-900/60 backdrop-blur-sm shadow-lg hover:shadow-2xl hover:border-slate-600 transition-all">
                <div className="h-20 md:h-24 px-12 md:px-16 flex items-center justify-center text-xl md:text-2xl font-bold text-white">
                  Explore Root-Cause Recovery
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>
      */}

      {/* What to Expect (replaces unverified testimonials pending editorial approval) */}
      <section className="bg-slate-900 border-y border-slate-800 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white">
              What to Expect
            </h2>
            <p className="mt-4 text-lg text-slate-400">
              Practical, faith-based teaching you can work through at your own pace.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-700 bg-slate-800/60 backdrop-blur-sm p-6 shadow-lg">
              <h3 className="text-lg font-bold text-[#0097B2]">Guided, day-by-day lessons</h3>
              <p className="mt-3 text-slate-300 leading-relaxed">
                The 5-Day Foundation Course takes one theme each day, with a workbook assignment for every day so you can apply the teaching to your own story.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-700 bg-slate-800/60 backdrop-blur-sm p-6 shadow-lg">
              <h3 className="text-lg font-bold text-[#0097B2]">Focused root-cause mini-courses</h3>
              <p className="mt-3 text-slate-300 leading-relaxed">
                Each Emotional Recovery mini-course is a short lesson on one specific struggle, paired with a practical workbook.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-700 bg-slate-800/60 backdrop-blur-sm p-6 shadow-lg">
              <h3 className="text-lg font-bold text-[#0097B2]">Faith-centered education</h3>
              <p className="mt-3 text-slate-300 leading-relaxed">
                Scripture and prayer are woven through every lesson. Our programs are educational and faith-based, not therapy, medical care or crisis services.
              </p>
            </div>
          </div>
          <p className="mt-8 text-center text-sm text-slate-500">
            Please read our{" "}
            <Link href="/disclosures/universal-legal-disclosures" className="text-[#0097B2] underline hover:no-underline">
              disclosures
            </Link>{" "}
            before enrolling.
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border-t border-slate-800 text-white py-20">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold">
            Ready to Begin Your Healing Journey?
          </h2>

          <p className="mt-6 text-lg text-slate-300">
            Begin transforming your pain into power, one step at a time.
          </p>

          {/* Two Enrollment Buttons Side-by-Side */}
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href={FOUNDATION_OFFER_URL}
              className="inline-flex items-center justify-center rounded-xl px-8 py-4 text-lg font-bold text-slate-950 shadow-xl hover:shadow-2xl transition-all transform hover:scale-105"
              style={{
                backgroundImage: `linear-gradient(90deg, ${BRAND.teal}, ${BRAND.gold}, ${BRAND.teal})`,
              }}
            >
              Foundation Course — {FOUNDATION_PRICE_LABEL}
            </Link>
            <Link
              href="/minicourses"
              className="inline-flex items-center justify-center rounded-xl px-8 py-4 text-lg font-bold text-slate-950 shadow-xl hover:shadow-2xl transition-all transform hover:scale-105"
              style={{
                backgroundImage: `linear-gradient(90deg, ${BRAND.teal}, ${BRAND.gold}, ${BRAND.teal})`,
              }}
            >
              Browse Mini-Courses — $49
            </Link>
          </div>

          {/* Login Button Below */}
          <div className="mt-6 flex justify-center">
            <Link
              href="/login"
              className="inline-flex items-center justify-center rounded-xl border-2 border-slate-700 bg-slate-900/60 backdrop-blur-sm px-8 py-4 text-lg font-bold text-white hover:bg-slate-800/60 transition-all"
            >
              <div className="flex flex-col items-center leading-tight">
                <span>Log In</span>
                <span className="text-sm">My Courses</span>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
