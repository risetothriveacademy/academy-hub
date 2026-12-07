"use client";

import React, { useState, useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";

const MINI_COURSES = [
  {
    order: 1,
    slug: "shame-guilt",
    stripe_product_id: "prod_TSOXfjMDZolCjf",
    stripe_name: "Introductory – Recovery: Shame & Guilt",
    title: "Stuck in Shame & Guilt",
    hook: "I Can't Forgive Myself",
    description: `“It's all my fault. I should have known better.” Shame and guilt can shape the way we see ourselves long after an experience has ended. Explore the emotional and spiritual dimensions of self-condemnation, recognize destructive internal narratives and reflect on God's truth about your identity in Christ. The guided workbook supports personal reflection and practical steps toward self-compassion and responsibility without condemnation.`
  },
  {
    order: 2,
    slug: "fear",
    stripe_product_id: "prod_TSOLXn2nBDbZQP",
    stripe_name: "Introductory – Recovery: Fear",
    title: "Breaking the Cycle of Fear",
    hook: "What If It Happens Again?",
    description: `“What if I fail again?” Past adversity can leave us anticipating danger even when circumstances change. Explore how fear, learned responses and spiritual beliefs may influence decisions and recognize the Inner Voice™ of discouragement. Through biblical reflection and guided workbook exercises, consider ways to respond to fear without letting it govern every decision.`
  },
  {
    order: 3,
    slug: "hidden-pattern",
    stripe_product_id: "prod_TSMpZT57p9oDAq",
    stripe_name: "Introductory – Recovery: Subconscious Drivers & Patterns",
    title: "The Hidden Pattern Holding You Back",
    hook: "Why Does This Keep Happening to Me?",
    description: `“Here we go again.” Recurring reactions and decisions can reveal patterns we have not yet recognized. Explore the experiences and beliefs that may contribute to these cycles, examine them in light of biblical truth and use the workbook to identify practical alternatives.`
  },
  {
    order: 4,
    slug: "move-on",
    stripe_product_id: "prod_TSMmWH9yzOYL73",
    stripe_name: "Introductory – Recovery: Past Emotional Attachments",
    title: "Why You Can't Move On",
    hook: "Why Can't I Let Go?",
    description: `“Part of me is still holding on.” Past relationships and seasons can continue to influence our emotions and choices. Explore emotional attachments, unresolved pain and the difficulty of moving forward. Guided reflection and biblical teaching encourage you to consider what releasing the past might mean at your own pace.`
  },
  {
    order: 5,
    slug: "hopelessness",
    stripe_product_id: "prod_TSMFWg6XFMg9eE",
    stripe_name: "Introductory – Recovery: Hopelessness & Despair",
    title: "Fighting Hopelessness",
    hook: "I Can't See a Way Forward",
    description: `“Nothing seems to change.” Repeated disappointments and adversity can make hope difficult to imagine. Explore the emotional and spiritual dimensions of hopelessness, recognize discouraging thoughts and reflect on biblical messages of hope. The workbook encourages manageable next steps and seeking support when needed.`
  },
  {
    order: 6,
    slug: "purpose",
    stripe_product_id: "prod_TSMCerVH0BXsZ3",
    stripe_name: "Introductory – Recovery: Purpose & Calling",
    title: "Feeling Lost in Your Purpose",
    hook: "What Is My Purpose Now?",
    description: `“What am I supposed to do now?” Loss and adversity can disrupt our sense of direction and calling. Explore how identity, past experiences and discouraging beliefs may influence your understanding of purpose. Biblical reflection and workbook exercises help you consider meaningful next steps in God's story.`
  },
  {
    order: 7,
    slug: "exhausted",
    stripe_product_id: "prod_TSM6FuEC0lytHa",
    stripe_name: "Introductory – Recovery: Emotional Burnout",
    title: "Exhausted but Still Broken",
    hook: "I'm Tired of Being Strong",
    description: `“I have nothing left to give.” Sustained pressure and recurring emotional struggles can leave us depleted. Explore factors that may drain emotional and spiritual strength, recognize expectations that keep you striving and reflect on rest, limits and support through faith-based teachings and guided workbook exercises.`
  },
  {
    order: 8,
    slug: "resentment",
    stripe_product_id: "prod_TSLzM8bFDDKr65",
    stripe_name: "Introductory – Recovery: Fear of Rejection & People-Pleasing",
    title: "Resentment Ruining Your Peace",
    hook: "I Can't Get Past What They Did to Me",
    description: `“How could they do this to me?” Resentment can reflect pain or injustice that has not been fully acknowledged. Explore how these experiences may continue to affect your peace and relationships. Biblical reflection and workbook exercises invite you to consider releasing resentment without denying harm or abandoning healthy boundaries.`
  },
  {
    order: 9,
    slug: "anger",
    stripe_product_id: "prod_TSLtNDxCh1xPrx",
    stripe_name: "Introductory – Recovery: Anger & Resentment",
    title: "When Anger Turns Inward",
    hook: "I'm Angry With Myself",
    description: `“I should have done something differently.” Anger can sometimes turn into harsh self-criticism. Explore experiences and emotions that may contribute to inward anger, including things left unsaid or ungrieved. Guided reflection and biblical teaching encourage healthier ways to acknowledge anger and establish boundaries.`
  },
  {
    order: 10,
    slug: "trauma",
    stripe_product_id: "prod_TSLqD4IgqeE9qm",
    stripe_name: "Introductory – Recovery: Trauma Healing",
    title: "Overwhelmed by Trauma",
    hook: "Everything Feels Like Too Much",
    description: `“I don't know where to begin.” Trauma can affect thoughts, emotions and physical responses. Explore these connections through a faith-based educational perspective, recognize the Unseen Battle™ and use guided workbook reflection to consider manageable steps toward clarity and support.`
  },
  {
    order: 11,
    slug: "past",
    stripe_product_id: "prod_TSLogcuruN2fnZ",
    stripe_name: "Introductory – Recovery: Rejection & Abandonment",
    title: "Stuck in Your Past",
    hook: "My Past Still Controls My Present",
    description: `“Why do I keep replaying what happened?” Experiences of rejection or abandonment may influence present relationships, beliefs and decisions. Explore recurring memories, regrets and internal narratives through biblical reflection and workbook exercises, considering how to move forward without denying your past.`
  },
  {
    order: 12,
    slug: "boundaries",
    stripe_product_id: "prod_TSLjC8OEvYczgR",
    stripe_name: "Introductory – Recovery: Healthy Boundaries",
    title: "Struggling to Set Boundaries",
    hook: "Why Do I Feel Guilty Saying No?",
    description: `“What will they think of me?” Fear of disappointing others can make healthy boundaries difficult. Explore beliefs and experiences that may contribute to this struggle, reflect on God-given limits and practice considering respectful ways to say no through the guided workbook.`
  },
  {
    order: 13,
    slug: "financial-despair",
    stripe_product_id: "prod_TSLfseLSAWx7wC",
    stripe_name: "Introductory – Recovery: Financial Recovery",
    title: "Financial Despair",
    hook: "How Do I Start All Over Again?",
    description: `“What if I lose everything again?” Financial setbacks can affect confidence, identity, relationships and decision-making. Explore the emotional and spiritual dimensions of financial distress, including scarcity beliefs and fear of renewed loss. Biblical reflection and workbook exercises encourage thoughtful steps forward alongside appropriate practical financial support.`
  },
  {
    order: 14,
    slug: "forgiveness",
    stripe_product_id: "prod_TSLaH2YvBa12HK",
    stripe_name: "Introductory – Recovery: Unforgiveness & Bitterness",
    title: "When Forgiveness Feels Impossible",
    hook: "How Can I Forgive After What Happened?",
    description: `“Forgiving feels impossible.” When harm has occurred, forgiveness can raise difficult emotional and spiritual questions. Explore forgiveness through a biblical perspective and reflect on releasing others into God's hands without denying pain, excusing harm or requiring reconciliation. The workbook supports reflection at your own pace.`
  },
  {
    order: 15,
    slug: "identity",
    stripe_product_id: "prod_TSLSFJjIbtJ2ZU",
    stripe_name: "Introductory – Recovery: Identity & Self-Worth",
    title: "Losing Your Identity & Self-Worth",
    hook: "I Don't Know Who I Am Anymore",
    description: `“I don't recognize myself anymore.” Loss and adversity can shake the roles and beliefs that once defined us. Explore how these experiences may affect identity and self-worth, recognize discouraging internal narratives and reflect on who you are in Christ through guided workbook exercises.`
  },
  {
    order: 16,
    slug: "grief",
    stripe_product_id: "prod_TSLM7m8TYevDco",
    stripe_name: "Introductory – Recovery: Grief & Loss",
    title: "Carrying the Weight of Grief",
    hook: "How Do I Live Without Them?",
    description: `“Life will never be the same.” Grief can change our daily lives, relationships and sense of meaning. Explore the emotional and spiritual experience of loss, make room for mourning and reflect on God's presence amid pain. The workbook offers space for personal reflection without imposing a timetable for grief.`
  },
  {
    order: 17,
    slug: "depression",
    stripe_product_id: "prod_TSLEywmKicQnGz",
    stripe_name: "Introductory – Recovery: Depression",
    title: "Trapped in Depression",
    hook: "Even the Simplest Things Feel Difficult",
    description: `“I don't have the energy.” Depression can affect motivation, concentration and everyday functioning. Explore these experiences through faith-based education, reflect on discouraging thoughts and consider small, manageable steps with the guided workbook. This course complements, rather than replaces, professional mental health care.`
  },
  {
    order: 18,
    slug: "anxiety",
    stripe_product_id: "prod_TSL8wAz7zBSFaL",
    stripe_name: "Introductory – Recovery: Anxiety",
    title: "Why Anxiety Won't Let Go",
    hook: "My Mind Never Seems to Rest",
    description: `“What if something goes wrong?” Anxiety can involve persistent worry, physical tension and anticipation of danger. Explore how past experiences and beliefs may contribute to these responses, reflect on biblical messages of peace and use the workbook to consider supportive practical steps alongside appropriate professional care.`
  },
];

// Course Card Component
function CourseCard({
  course,
  isRecommended = false,
  cardRef
}: {
  course: typeof MINI_COURSES[0];
  isRecommended?: boolean;
  cardRef?: React.RefObject<HTMLDivElement>;
}) {
  const [isExpanded, setIsExpanded] = useState(isRecommended);
  const [isProcessing, setIsProcessing] = useState(false);

  // Auto-expand recommended course
  useEffect(() => {
    if (isRecommended) {
      setIsExpanded(true);
      // Scroll to recommended course after a short delay
      setTimeout(() => {
        cardRef?.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 300);
    }
  }, [isRecommended, cardRef]);

  const handleEnrollClick = async () => {
    setIsProcessing(true);

    try {
      const response = await fetch('/api/create-checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          stripe_product_id: course.stripe_product_id,
          course_title: course.title,
        }),
      });

      const data = await response.json();

      if (data.url) {
        window.location.href = data.url;
      } else {
        alert('Failed to create checkout session. Please try again.');
        setIsProcessing(false);
      }
    } catch (error) {
      console.error('Checkout error:', error);
      alert('An error occurred. Please try again.');
      setIsProcessing(false);
    }
  };

  return (
    <div
      ref={cardRef}
      id={`course-${course.slug}`}
      className={`scroll-mt-28 group relative rounded-2xl border-2 bg-slate-900/90 backdrop-blur-sm p-6 shadow-lg transition-all hover:shadow-2xl ${
        isRecommended
          ? 'border-[#DB910F] ring-2 ring-[#DB910F]/50 shadow-2xl'
          : 'border-slate-700 hover:border-[#DB910F]'
      }`}
    >
      {isRecommended && (
        <div className="absolute -top-3 left-6 px-4 py-1 bg-gradient-to-r from-[#DB910F] to-[#0097B2] rounded-full shadow-lg">
          <span className="text-xs font-bold text-white">⭐ Recommended for you</span>
        </div>
      )}

      <div className="absolute top-4 right-4">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#DB910F] to-[#0097B2] text-sm font-bold text-white">
          {course.order}
        </span>
      </div>

      <div className="pr-12 mb-4">
        <p className="text-xs font-semibold tracking-wide text-[#DB910F] mb-2">THE INNER VOICE™</p>
        <h3 className="text-xl font-bold text-white mb-2">“{course.hook}”</h3>
        <p className="text-base font-semibold text-[#DB910F]">{course.title}</p>
      </div>

      {isExpanded && (
        <div className="mb-4 rounded-lg bg-slate-800/60 p-4 border border-slate-700 animate-in slide-in-from-top-2">
          <p className="text-sm text-slate-300 leading-relaxed">
            {course.description}
          </p>
        </div>
      )}

      <div className="space-y-3">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full flex items-center justify-center gap-2 text-sm font-semibold text-[#0097B2] hover:text-[#00c5e5] transition-colors py-2 px-4 rounded-lg border border-[#0097B2]/30 hover:border-[#0097B2] hover:bg-[#0097B2]/10"
        >
          {isExpanded ? "Show Less" : "Learn More"}
          <svg
            className={`h-4 w-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        <button
          onClick={handleEnrollClick}
          disabled={isProcessing}
          className="w-full overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <div className="h-12 px-6 flex items-center justify-center text-sm font-bold text-white bg-[#DB910F] hover:bg-[#c4810d]">
            {isProcessing ? 'Processing...' : 'Enroll Now — $49 USD'}
          </div>
        </button>

        <p className="mt-1 text-xs text-center" style={{ color: "#4db8c9" }}>
          Guided workbook is available inside the course portal after purchase.
        </p>
      </div>
    </div>
  );
}

export default function MinicoursesClient() {
  const searchParams = useSearchParams();
  const recommendedSlug = searchParams.get('course');

  const cardRefs = useRef<{ [key: string]: React.RefObject<HTMLDivElement> }>(
    MINI_COURSES.reduce((acc, course) => {
      acc[course.slug] = React.createRef<HTMLDivElement>();
      return acc;
    }, {} as { [key: string]: React.RefObject<HTMLDivElement> })
  );

  return (
    <main className="min-h-screen bg-slate-950">
      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white border-b border-slate-800">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0097B2]/10 via-transparent to-[#DB910F]/10" />
        <div className="relative mx-auto max-w-7xl px-6 py-16 md:py-24">
          <div className="max-w-5xl mx-auto">
            <div className="inline-flex items-center rounded-full border border-slate-700 bg-slate-900/60 backdrop-blur-sm px-4 py-2 text-xs font-semibold text-slate-300 mb-6">
              <div className="h-8 w-8 rounded-lg bg-[#DB910F] flex items-center justify-center text-white text-sm font-bold mr-3">
                18
              </div>
              Root-Cause Recovery Courses
            </div>

            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
              What Is Your Inner Voice Telling You?
            </h1>

            <p className="text-xl md:text-2xl text-slate-300 leading-relaxed mb-8">
              Recognize the struggle. Explore what lies beneath it. Begin your faith-based recovery journey with guided teachings and practical workbooks.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-3 auto-rows-fr gap-3 mb-8">
              {MINI_COURSES.map((course) => (
                <a key={course.slug} href={`#course-${course.slug}`} className="flex min-h-[76px] items-center justify-center rounded-xl border border-[#0097B2] bg-[#080e18] px-3 py-4 text-center text-base sm:text-xl font-bold text-[#DB910F] hover:bg-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0097B2] transition-colors">
                  “{course.hook}”
                </a>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-slate-800 pt-6">
              <span className="text-3xl font-bold text-[#DB910F]">$49 each</span>
              <span className="text-lg text-slate-400">
                18 faith-based mini-courses with practical workbooks
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">
            Browse All Courses
          </h2>
          <p className="mt-4 text-lg text-slate-400">
            Click "Learn More" to explore the struggle and what the course teaches.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {MINI_COURSES.map((course) => (
            <CourseCard
              key={course.slug}
              course={course}
              isRecommended={course.slug === recommendedSlug}
              cardRef={cardRefs.current[course.slug]}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
