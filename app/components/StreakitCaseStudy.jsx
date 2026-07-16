'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

const NAV_ITEMS = [
  { id: 'problem', label: 'Problem' },
  { id: 'research', label: 'Research' },
  { id: 'solution', label: 'Solution' },
  { id: 'build', label: 'Build' },
  { id: 'outcome', label: 'Outcome' },
]

function useSectionSpy(sectionIds) {
  const [active, setActive] = useState('hero')
  const refs = useRef({})

  useEffect(() => {
    const elements = sectionIds.map((id) => refs.current[id]).filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-30% 0px -45% 0px', threshold: [0, 0.2, 0.5] },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [sectionIds])

  return { active, refs }
}

function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -48px 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`${className} ${
        visible ? 'animate-dozy-reveal opacity-100' : 'opacity-0 translate-y-6'
      }`}
      style={{ animationDelay: `${delay}ms`, animationFillMode: 'both' }}
    >
      {children}
    </div>
  )
}

function Eyebrow({ children, light = false }) {
  return (
    <p
      className={
        light
          ? 'text-[11px] font-semibold uppercase tracking-[0.22em] text-orange-200/80'
          : 'inline-flex items-center text-[11px] font-semibold uppercase tracking-[0.18em] rounded-full border border-orange-100 bg-orange-50 px-3 py-1 text-orange-700/80'
      }
    >
      {children}
    </p>
  )
}

function StoryHeadline({ title, light = false }) {
  const lines = title.split(/(?<=\.)\s+/).filter(Boolean)

  return (
    <h2
      className={`font-display text-[1.75rem] font-semibold leading-[1.08] tracking-tight sm:text-4xl lg:text-[2.75rem] ${
        light ? 'text-white' : 'text-streakit-espresso'
      }`}
    >
      {lines.map((line) => (
        <span key={line} className="block">
          {line}
        </span>
      ))}
    </h2>
  )
}

function BodyText({ children, light = false, className = '' }) {
  return (
    <p
      className={`max-w-xl text-base leading-relaxed sm:text-lg ${
        light ? 'text-orange-50/75' : 'text-neutral-500'
      } ${className}`}
    >
      {children}
    </p>
  )
}

function SectionImage({ image, className = '' }) {
  if (!image?.src) return null

  return (
    <figure className={`streakit-card overflow-hidden p-2 sm:p-3 ${className}`}>
      <div className="overflow-hidden rounded-2xl bg-neutral-100/80 p-3 sm:p-4">
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width ?? 1600}
          height={image.height ?? 1000}
          className="mx-auto h-auto w-full max-h-[min(52vh,420px)] object-contain"
          sizes="(max-width: 768px) 100vw, 768px"
        />
      </div>
      {image.caption ? (
        <figcaption className="mt-2 px-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
          {image.caption}
        </figcaption>
      ) : null}
    </figure>
  )
}

function ImageGallery({ images }) {
  if (!images?.length) return null

  const count = images.length
  const gridClass =
    count === 1
      ? 'grid-cols-1'
      : count === 2
        ? 'grid-cols-1 sm:grid-cols-2'
        : count === 3
          ? 'grid-cols-1 sm:grid-cols-3'
          : 'grid-cols-2 lg:grid-cols-3'

  return (
    <div className={`grid gap-4 ${gridClass}`}>
      {images.map((image) => (
        <SectionImage key={image.src} image={image} />
      ))}
    </div>
  )
}

function DeviceStrip({ images, light = false, className = '' }) {
  if (!images?.length) return null

  const frameClass = light
    ? 'border-white/15 bg-black/20 shadow-black/30'
    : 'border-neutral-200/80 bg-neutral-900 shadow-neutral-200/50'

  return (
    <div
      className={`flex flex-wrap items-end justify-center gap-3 sm:gap-4 lg:gap-5 ${className}`}
    >
      {images.map((image) => (
        <figure
          key={image.src}
          className="group w-[28%] min-w-[96px] max-w-[200px] flex-1"
        >
          <div
            className={`overflow-hidden rounded-[1.75rem] border shadow-lg transition-transform duration-300 group-hover:scale-[1.03] ${frameClass}`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              width={390}
              height={844}
              className="h-auto w-full"
              sizes="(max-width: 640px) 28vw, 200px"
            />
          </div>
          {image.caption ? (
            <figcaption
              className={`mt-2 text-center text-[10px] font-semibold uppercase tracking-[0.16em] ${
                light ? 'text-orange-200/60' : 'text-neutral-400'
              }`}
            >
              {image.caption}
            </figcaption>
          ) : null}
        </figure>
      ))}
    </div>
  )
}

function InsightsCard({ insights }) {
  if (!insights?.items?.length) return null

  return (
    <div className="streakit-card p-6 sm:p-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-streakit-accent">
        {insights.label}
      </p>
      <ol className="mt-5 space-y-3">
        {insights.items.map((item, i) => (
          <li
            key={item}
            className="flex gap-3 text-sm leading-relaxed text-neutral-600 sm:text-base"
          >
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange-50 text-xs font-bold text-streakit-accent">
              {i + 1}
            </span>
            {item}
          </li>
        ))}
      </ol>
    </div>
  )
}

function BulletListCard({ list }) {
  if (!list?.items?.length) return null

  return (
    <div className="streakit-card p-6 sm:p-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-streakit-accent">
        {list.label}
      </p>
      <ul className="mt-4 space-y-2.5">
        {list.items.map((item) => (
          <li
            key={item}
            className="flex items-start gap-3 text-sm leading-relaxed text-neutral-600 sm:text-base"
          >
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-streakit-accent" aria-hidden />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

function StepCard({ step, index }) {
  return (
    <div className="streakit-card p-6 sm:p-8">
      <div className="flex items-start gap-4">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-streakit-espresso text-sm font-bold text-white">
          {index + 1}
        </span>
        <div>
          <h3 className="font-display text-lg font-semibold text-streakit-espresso sm:text-xl">
            {step.title}
          </h3>
          <BodyText className="mt-2 !max-w-none">{step.body}</BodyText>
        </div>
      </div>
    </div>
  )
}

function FlowCard({ flow }) {
  if (!flow?.items?.length) return null

  return (
    <div className="streakit-card bg-gradient-to-br from-streakit-espresso to-streakit-coffee p-6 text-white sm:p-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-orange-200/70">
        {flow.label}
      </p>
      <ol className="mt-5 space-y-3">
        {flow.items.map((item, i) => (
          <li key={item} className="flex gap-3 text-sm leading-relaxed sm:text-base">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/15 text-xs font-bold text-white">
              {i + 1}
            </span>
            <span className="text-orange-50/90">{item}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

function StreakitNav({ active, onNavigate }) {
  return (
    <nav className="sticky top-4 z-50 mb-10 flex flex-wrap items-center gap-2 sm:gap-3">
      <Link
        href="/"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-xs font-bold text-white shadow-sm transition-transform duration-200 hover:scale-105"
        aria-label="Back to home"
      >
        C
      </Link>
      <div className="flex flex-1 flex-wrap items-center gap-1 rounded-full border border-neutral-200/60 bg-white/85 px-2 py-1.5 shadow-sm backdrop-blur-md">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            className={`nav-pill text-xs sm:text-sm ${
              active === item.id
                ? 'bg-streakit-espresso text-white shadow-sm'
                : 'text-neutral-500 hover:bg-orange-50 hover:text-streakit-espresso'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
      <span className="inline-flex shrink-0 rounded-full border border-orange-100 bg-orange-50 px-4 py-2 text-xs font-semibold text-streakit-accent">
        Case study
      </span>
    </nav>
  )
}

function SectionShell({ id, refs, children, className = 'mb-20 scroll-mt-28 sm:mb-28' }) {
  return (
    <section
      id={id}
      ref={(el) => {
        refs.current[id] = el
      }}
      className={className}
    >
      {children}
    </section>
  )
}

export default function StreakitCaseStudy({ project, page }) {
  const sectionIds = useMemo(() => ['hero', ...NAV_ITEMS.map((n) => n.id)], [])
  const { active, refs } = useSectionSpy(sectionIds)

  const byId = Object.fromEntries(page.sections.map((s) => [s.id, s]))
  const problem = byId.problem
  const research = byId.research
  const solution = byId.solution
  const build = byId.build
  const outcome = byId.outcome

  const scrollTo = (id) => {
    refs.current[id]?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <main className="min-h-screen w-full bg-[#faf7f2] px-4 pb-20 sm:px-6 lg:px-10 xl:px-14 2xl:px-16">
      <StreakitNav active={active} onNavigate={scrollTo} />

      <section
        id="hero"
        ref={(el) => {
          refs.current.hero = el
        }}
        className="mb-12 sm:mb-16"
      >
        <Reveal>
          <div className="streakit-gradient relative overflow-hidden rounded-3xl px-6 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-orange-400/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-amber-300/10 blur-3xl" />

            <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
              <div>
                <Eyebrow light>{project.cardLabel ?? 'Case study · Product'}</Eyebrow>
                <h1 className="mt-5 font-display text-3xl font-semibold leading-[1.06] tracking-tight text-white sm:text-4xl lg:text-[3.25rem]">
                  {page.heroTitle}
                </h1>
                <BodyText light className="mt-5">
                  {page.heroSubtitle}
                </BodyText>
                {page.meta ? (
                  <dl className="mt-8 flex flex-wrap gap-3">
                    {[
                      { label: 'Role', value: page.meta.role },
                      { label: 'Timeline', value: page.meta.timeline },
                      { label: 'Tools', value: page.meta.tools ?? page.meta.focus },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-sm"
                      >
                        <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-orange-200/70">
                          {item.label}
                        </dt>
                        <dd className="mt-1 text-sm font-medium text-white/90">{item.value}</dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
              </div>

              {page.heroImages?.length ? (
                <DeviceStrip images={page.heroImages} light />
              ) : page.heroImage ? (
                <figure>
                  <div className="overflow-hidden rounded-2xl border border-white/15 bg-black/20 shadow-2xl shadow-black/30">
                    <Image
                      src={page.heroImage}
                      alt={page.heroImageAlt ?? project.title}
                      width={1600}
                      height={1200}
                      className="h-auto w-full"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      priority
                    />
                  </div>
                  {page.heroImageCaption ? (
                    <figcaption className="mt-2 text-center text-[10px] font-semibold uppercase tracking-[0.16em] text-orange-200/60">
                      {page.heroImageCaption}
                    </figcaption>
                  ) : null}
                </figure>
              ) : null}
            </div>
          </div>
        </Reveal>
      </section>

      {page.designShowcase ? (
        <Reveal className="mb-20 sm:mb-28">
          <Eyebrow>{page.designShowcase.eyebrow}</Eyebrow>
          <StoryHeadline title={page.designShowcase.title ?? ''} />
          <div className="mt-8">
            <ImageGallery images={page.designShowcase.images} />
          </div>
        </Reveal>
      ) : null}

      {page.overview ? (
        <Reveal className="mb-20 sm:mb-28">
          <div className="streakit-card p-6 sm:p-10">
            <Eyebrow>Overview</Eyebrow>
            <p className="mt-4 font-display text-xl font-semibold leading-snug text-streakit-espresso sm:text-2xl">
              {page.overview.question}
            </p>
            <div className="mt-5 space-y-4">
              {page.overview.paragraphs.map((p) => (
                <BodyText key={p.slice(0, 32)} className="!max-w-none">
                  {p}
                </BodyText>
              ))}
            </div>
          </div>
        </Reveal>
      ) : null}

      <SectionShell id="problem" refs={refs}>
        <Reveal>
          <Eyebrow>{problem?.eyebrow}</Eyebrow>
          <StoryHeadline title={problem?.title ?? ''} />
        </Reveal>
        <Reveal className="mt-6 sm:mt-8" delay={80}>
          <div className="space-y-4">
            {problem?.paragraphs?.map((p) => (
              <BodyText key={p.slice(0, 32)} className="!max-w-none">
                {p}
              </BodyText>
            ))}
          </div>
        </Reveal>
        {problem?.lists?.length ? (
          <Reveal className="mt-8 grid gap-4 sm:grid-cols-2" delay={120}>
            {problem.lists.map((list) => (
              <BulletListCard key={list.label} list={list} />
            ))}
          </Reveal>
        ) : null}
        {problem?.images?.length ? (
          <Reveal className="mt-8" delay={160}>
            <ImageGallery images={problem.images} />
          </Reveal>
        ) : null}
      </SectionShell>

      <SectionShell id="research" refs={refs}>
        <Reveal>
          <Eyebrow>{research?.eyebrow}</Eyebrow>
          <StoryHeadline title={research?.title ?? ''} />
          {research?.stat ? (
            <p className="mt-4 inline-flex rounded-full border border-orange-200 bg-orange-50 px-4 py-1.5 text-sm font-semibold text-streakit-accent">
              {research.stat}
            </p>
          ) : null}
        </Reveal>
        <div className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:gap-8">
          <Reveal delay={80}>
            <div className="space-y-4">
              {research?.paragraphs?.map((p) => (
                <BodyText key={p.slice(0, 32)} className="!max-w-none">
                  {p}
                </BodyText>
              ))}
              {research?.topics?.length ? (
                <div className="streakit-card p-5 sm:p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-400">
                    What I asked about
                  </p>
                  <ul className="mt-3 space-y-2">
                    {research.topics.map((topic) => (
                      <li
                        key={topic}
                        className="flex items-center gap-2 text-sm text-neutral-600 sm:text-base"
                      >
                        <span className="h-1 w-1 rounded-full bg-streakit-accent" aria-hidden />
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </Reveal>
          <Reveal delay={120}>
            <InsightsCard insights={research?.insights} />
          </Reveal>
        </div>
        {research?.images?.length ? (
          <Reveal className="mt-8" delay={160}>
            <ImageGallery images={research.images} />
          </Reveal>
        ) : null}
      </SectionShell>

      <SectionShell id="solution" refs={refs}>
        <Reveal>
          <Eyebrow>{solution?.eyebrow}</Eyebrow>
          <StoryHeadline title={solution?.title ?? ''} />
        </Reveal>
        {solution?.steps?.length ? (
          <Reveal className="mt-8 grid gap-4 lg:grid-cols-3" delay={80}>
            {solution.steps.map((step, i) => (
              <StepCard key={step.title} step={step} index={i} />
            ))}
          </Reveal>
        ) : null}
        {solution?.flow ? (
          <Reveal className="mt-6" delay={120}>
            <FlowCard flow={solution.flow} />
          </Reveal>
        ) : null}
      </SectionShell>

      <SectionShell id="build" refs={refs}>
        <Reveal>
          <Eyebrow>{build?.eyebrow}</Eyebrow>
          <StoryHeadline title={build?.title ?? ''} />
          <div className="mt-5 space-y-4 sm:mt-6">
            {build?.paragraphs?.map((p) => (
              <BodyText key={p.slice(0, 32)} className="!max-w-none">
                {p}
              </BodyText>
            ))}
          </div>
        </Reveal>
        {build?.images?.length ? (
          <Reveal className="mt-8" delay={80}>
            <ImageGallery images={build.images} />
          </Reveal>
        ) : null}
      </SectionShell>

      <SectionShell id="outcome" refs={refs} className="scroll-mt-28">
        <Reveal>
          <div className="streakit-card overflow-hidden">
            <div className="streakit-gradient px-6 py-10 sm:px-10 sm:py-12">
              <Eyebrow light>{outcome?.eyebrow}</Eyebrow>
              <StoryHeadline title={outcome?.title ?? ''} light />
            </div>
            <div className="p-6 sm:p-10">
              {outcome?.paragraphs?.length ? (
                <div className="space-y-4">
                  {outcome.paragraphs.map((p) => (
                    <BodyText key={p.slice(0, 32)} className="!max-w-none">
                      {p}
                    </BodyText>
                  ))}
                </div>
              ) : null}
              {outcome?.outcomes ? (
                <div className="mt-8">
                  <InsightsCard insights={outcome.outcomes} />
                </div>
              ) : null}
              {outcome?.principle ? (
                <blockquote className="mt-8 border-l-4 border-streakit-accent pl-5">
                  <p className="font-display text-lg font-semibold italic leading-snug text-streakit-espresso sm:text-xl">
                    &ldquo;{outcome.principle}&rdquo;
                  </p>
                </blockquote>
              ) : null}
              <div className="mt-10 flex flex-wrap gap-3">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 rounded-full bg-streakit-espresso px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-streakit-coffee hover:shadow-md"
                >
                  ← Back to portfolio
                </Link>
              </div>
              <div className="mt-8 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="chip border border-orange-100 bg-orange-50 text-streakit-coffee"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </SectionShell>

      <footer className="mt-12 text-center">
        <p className="text-xs text-neutral-400">
          built with care & caffeine · © {new Date().getFullYear()} Charvi
        </p>
      </footer>
    </main>
  )
}
