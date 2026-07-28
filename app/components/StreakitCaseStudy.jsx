'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

const NAV_ITEMS = [
  { id: 'problem', label: 'Problem' },
  { id: 'competitive', label: 'Landscape' },
  { id: 'research', label: 'Research' },
  { id: 'solution', label: 'Solution' },
  { id: 'build', label: 'Build' },
  { id: 'outcome', label: 'Outcome' },
]

function useSectionSpy(sectionIds) {
  const [active, setActive] = useState('intro')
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
      { rootMargin: '-30% 0px -50% 0px', threshold: [0, 0.2, 0.5] },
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
      { threshold: 0.06, rootMargin: '0px 0px -64px 0px' },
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

function Eyebrow({ children }) {
  return (
    <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.22em] text-neutral-500">
      {children}
    </p>
  )
}

function StoryHeadline({ title, className = '' }) {
  const lines = title.split(/(?<=\.)\s+/).filter(Boolean)
  return (
    <h2
      className={`font-display text-[1.65rem] font-semibold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[2.65rem] ${className}`}
    >
      {lines.map((line) => (
        <span key={line} className="block">
          {line}
        </span>
      ))}
    </h2>
  )
}

function BodyText({ children, muted = false, emphasis = false, className = '' }) {
  const tone = emphasis
    ? 'text-white'
    : muted
      ? 'text-neutral-500'
      : 'text-neutral-400'
  return (
    <p className={`text-base leading-[1.75] sm:text-[1.05rem] ${tone} ${className}`}>{children}</p>
  )
}

function SectionImage({ image, className = '', size = 'default' }) {
  if (!image?.src) return null

  const wrapperClass =
    size === 'hero'
      ? 'mx-auto max-w-sm sm:max-w-md'
      : size === 'wide'
        ? 'mx-auto max-w-md sm:max-w-lg'
        : size === 'gallery'
          ? ''
          : 'mx-auto max-w-sm'

  const imageClass =
    size === 'gallery'
      ? 'h-auto max-h-[200px] w-full object-contain sm:max-h-[240px]'
      : size === 'wide'
        ? 'h-auto max-h-[320px] w-full object-contain sm:max-h-[380px]'
        : 'h-auto max-h-[280px] w-full object-contain sm:max-h-[320px]'

  return (
    <figure className={className}>
      <div className={`overflow-hidden rounded-2xl bg-neutral-900 ${wrapperClass}`}>
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width ?? 1600}
          height={image.height ?? 1000}
          className={imageClass}
          sizes="(max-width: 768px) 80vw, 400px"
        />
      </div>
      {image.caption ? (
        <figcaption className="mt-3 text-center text-[11px] uppercase tracking-[0.18em] text-neutral-600">
          {image.caption}
        </figcaption>
      ) : null}
    </figure>
  )
}

function ImageGallery({ images, className = '' }) {
  if (!images?.length) return null
  const count = images.length
  const gridClass =
    count === 1
      ? 'grid-cols-1 max-w-xl mx-auto'
      : count === 2
        ? 'grid-cols-2 max-w-2xl mx-auto'
        : 'grid-cols-2 sm:grid-cols-3 max-w-3xl mx-auto'

  return (
    <div className={`grid gap-5 ${gridClass} ${className}`}>
      {images.map((image) => (
        <SectionImage key={image.src} image={image} size="gallery" />
      ))}
    </div>
  )
}

function HeroPhones({ images }) {
  if (!images?.length) return null
  return (
    <div className="flex items-end justify-center gap-6 sm:gap-10">
      {images.map((image) => (
        <figure key={image.src} className="w-[34%] max-w-[160px] sm:max-w-[180px]">
          <div className="overflow-hidden rounded-[2rem] bg-neutral-900 ring-1 ring-white/10">
            <Image
              src={image.src}
              alt={image.alt}
              width={390}
              height={844}
              className="h-auto w-full"
              sizes="220px"
              priority
            />
          </div>
          {image.caption ? (
            <figcaption className="mt-4 text-center text-[11px] uppercase tracking-[0.18em] text-neutral-600">
              {image.caption}
            </figcaption>
          ) : null}
        </figure>
      ))}
    </div>
  )
}

function MetaSidebar({ meta }) {
  if (!meta) return null
  return (
    <dl>
      {meta.role ? (
        <div className="border-t border-white/10 py-6 first:border-t-0 first:pt-0">
          <dt className="text-[11px] uppercase tracking-[0.2em] text-neutral-500">My role</dt>
          <dd className="mt-2 text-sm text-white">{meta.role}</dd>
        </div>
      ) : null}
      {meta.whatIDid?.length ? (
        <div className="border-t border-white/10 py-6">
          <dt className="text-[11px] uppercase tracking-[0.2em] text-neutral-500">What I did</dt>
          <dd className="mt-2 space-y-1 text-sm text-white">
            {meta.whatIDid.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </dd>
        </div>
      ) : null}
      {meta.timeline ? (
        <div className="border-t border-white/10 py-6">
          <dt className="text-[11px] uppercase tracking-[0.2em] text-neutral-500">Timeline</dt>
          <dd className="mt-2 text-sm text-white">{meta.timeline}</dd>
        </div>
      ) : null}
    </dl>
  )
}

function ResearchFindings({ findings }) {
  if (!findings?.items?.length) return null
  return (
    <div>
      <p className="mb-8 border-t border-white/10 pt-8 text-[11px] uppercase tracking-[0.2em] text-neutral-500">
        {findings.label}
      </p>
      <div className="space-y-8">
        {findings.items.map((item) => (
          <div key={item.title} className="border-t border-white/10 pt-8 first:border-t-0 first:pt-0">
            <h4 className="font-display text-lg font-semibold text-white sm:text-xl">{item.title}</h4>
            <BodyText className="mt-3">{item.body}</BodyText>
          </div>
        ))}
      </div>
    </div>
  )
}

function PersonaBlock({ persona }) {
  return (
    <div>
      <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">{persona.name}</h3>
      <BodyText className="mt-3">{persona.summary}</BodyText>
      <div className="mt-8 border-t border-white/10 pt-6">
        <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-500">Pain point</p>
        <BodyText className="mt-3">{persona.painPoint}</BodyText>
      </div>
      <div className="mt-8 border-t border-white/10 pt-6">
        <p className="text-[11px] uppercase tracking-[0.2em] text-streakit-accent">Needs</p>
        <p className="mt-3 text-base leading-relaxed text-streakit-accent sm:text-[1.05rem]">
          {persona.needs}
        </p>
      </div>
    </div>
  )
}

function ComparisonList({ comparison }) {
  if (!comparison?.rows?.length) return null
  return (
    <div className="mt-12 border-t border-white/10 pt-10">
      <p className="mb-8 text-[11px] uppercase tracking-[0.2em] text-neutral-500">{comparison.label}</p>
      <div className="space-y-0">
        {comparison.rows.map((row) => (
          <div
            key={row.aspect}
            className="grid gap-4 border-t border-white/10 py-8 sm:grid-cols-[140px_1fr_1fr] sm:gap-8"
          >
            <p className="text-sm font-medium text-neutral-500">{row.aspect}</p>
            <div>
              <p className="mb-2 text-[11px] uppercase tracking-[0.16em] text-neutral-600">Snackpass</p>
              <BodyText muted>{row.snackpass}</BodyText>
            </div>
            <div>
              <p className="mb-2 text-[11px] uppercase tracking-[0.16em] text-streakit-accent">StreakIT</p>
              <BodyText className="text-neutral-300">{row.streakit}</BodyText>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function FlowList({ flow }) {
  if (!flow?.items?.length) return null
  return (
    <div className="mt-12 border-t border-white/10 pt-10">
      <p className="mb-8 text-[11px] uppercase tracking-[0.2em] text-neutral-500">{flow.label}</p>
      <ol className="space-y-4">
        {flow.items.map((item, i) => (
          <li key={item} className="flex gap-4 text-neutral-400">
            <span className="w-6 shrink-0 text-sm text-neutral-600">{i + 1}.</span>
            <span className="text-base leading-relaxed">{item}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

function StepList({ steps }) {
  if (!steps?.length) return null
  return (
    <div className="mt-12 space-y-10 border-t border-white/10 pt-10">
      {steps.map((step, i) => (
        <div key={step.title} className="grid gap-4 sm:grid-cols-[2rem_1fr]">
          <span className="text-sm text-neutral-600">{i + 1}</span>
          <div>
            <h3 className="font-display text-lg font-semibold text-white sm:text-xl">{step.title}</h3>
            <BodyText className="mt-3">{step.body}</BodyText>
          </div>
        </div>
      ))}
    </div>
  )
}

function IterationBlock({ iteration }) {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-500">{iteration.label}</p>
        <h3 className="mt-4 font-display text-xl font-semibold text-white sm:text-2xl">{iteration.title}</h3>
        <BodyText className="mt-4">{iteration.body}</BodyText>
      </div>
      {iteration.image?.src ? (
        <div className="mx-auto max-w-[200px] overflow-hidden rounded-[2rem] bg-neutral-900 ring-1 ring-white/10">
          <Image
            src={iteration.image.src}
            alt={iteration.image.alt}
            width={390}
            height={844}
            className="h-auto w-full"
            sizes="240px"
          />
        </div>
      ) : null}
    </div>
  )
}

function ValidationStats({ validation }) {
  if (!validation?.stats?.length) return null
  return (
    <div className="mt-16 border-t border-white/10 pt-16">
      <Eyebrow>{validation.eyebrow}</Eyebrow>
      <StoryHeadline title={validation.title} />
      {validation.intro ? <BodyText className="mt-6 max-w-2xl">{validation.intro}</BodyText> : null}
      <div className="mt-12 grid gap-12 sm:grid-cols-3">
        {validation.stats.map((stat) => (
          <div key={stat.label}>
            <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-500">{stat.label}</p>
            <p className="mt-3 font-display text-3xl font-semibold text-streakit-accent">{stat.value}</p>
            <BodyText className="mt-3">{stat.detail}</BodyText>
          </div>
        ))}
      </div>
    </div>
  )
}

function InsightBlock({ items, label }) {
  if (!items?.length) return null
  return (
    <div>
      <p className="mb-8 text-[11px] uppercase tracking-[0.2em] text-neutral-500">{label}</p>
      <div className="space-y-10">
        {items.map((item) => (
          <div key={item.title}>
            <h4 className="font-display text-lg font-semibold text-streakit-accent">{item.title}</h4>
            <BodyText className="mt-3">{item.body}</BodyText>
          </div>
        ))}
      </div>
    </div>
  )
}

function StreakitNav({ active, onNavigate }) {
  return (
    <nav className="sticky top-6 z-50 mb-16 flex justify-center">
      <div className="flex items-center gap-1 rounded-full border border-white/10 bg-neutral-900/80 px-2 py-2 backdrop-blur-md">
        <Link
          href="/"
          className="rounded-full px-3 py-1.5 text-xs font-medium text-neutral-500 transition-colors hover:text-white"
          aria-label="Back to home"
        >
          ← Home
        </Link>
        <span className="mx-1 h-4 w-px bg-white/10" aria-hidden />
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
              active === item.id ? 'bg-white/10 text-white' : 'text-neutral-500 hover:text-neutral-300'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </nav>
  )
}

function SectionShell({ id, refs, children, className = 'mb-32 scroll-mt-28 sm:mb-40' }) {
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
  const sectionIds = useMemo(() => ['intro', ...NAV_ITEMS.map((n) => n.id)], [])
  const { active, refs } = useSectionSpy(sectionIds)

  const byId = Object.fromEntries(page.sections.map((s) => [s.id, s]))
  const problem = byId.problem
  const competitive = byId.competitive
  const research = byId.research
  const solution = byId.solution
  const build = byId.build
  const outcome = byId.outcome

  const scrollTo = (id) => {
    refs.current[id]?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <main className="min-h-screen w-full bg-[#111111] px-5 pb-24 text-neutral-400 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <StreakitNav active={active} onNavigate={scrollTo} />

        {/* Intro */}
        <section
          id="intro"
          ref={(el) => {
            refs.current.intro = el
          }}
          className="mb-32 sm:mb-40"
        >
          <Reveal>
            <p className="mb-6 text-[11px] uppercase tracking-[0.22em] text-neutral-600">
              {project.cardLabel ?? 'Case study · Product'}
            </p>
            <div className="grid gap-16 lg:grid-cols-[1.5fr_0.75fr] lg:gap-20">
              <div>
                <p className="font-display text-xl font-semibold leading-snug text-white sm:text-2xl lg:text-[1.85rem] lg:leading-snug">
                  {page.intro?.hook ?? page.heroSubtitle}
                </p>
                {page.intro?.paragraphs ? (
                  <div className="mt-8 space-y-6">
                    {page.intro.paragraphs.map((p) => (
                      <BodyText key={p.slice(0, 32)}>{p}</BodyText>
                    ))}
                  </div>
                ) : null}
              </div>
              <MetaSidebar meta={page.meta} />
            </div>
          </Reveal>

          {page.heroImages?.length ? (
            <Reveal className="mt-20 sm:mt-28">
              <HeroPhones images={page.heroImages} />
            </Reveal>
          ) : null}

          {page.introImage ? (
            <Reveal className="mt-20 sm:mt-28">
              <SectionImage image={page.introImage} size="wide" />
            </Reveal>
          ) : null}
        </section>

        {page.hmw ? (
          <Reveal className="mb-32 sm:mb-40">
            <StoryHeadline title={page.hmw} />
          </Reveal>
        ) : null}

        <SectionShell id="problem" refs={refs}>
          <Reveal>
            <Eyebrow>{problem?.eyebrow}</Eyebrow>
            <StoryHeadline title={problem?.title ?? ''} />
          </Reveal>
          {problem?.columns?.length ? (
            <Reveal className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-16" delay={80}>
              {problem.columns.map((col) => (
                <div key={col.text ?? col.emphasis} className="space-y-6">
                  {col.text ? <BodyText>{col.text}</BodyText> : null}
                  {col.muted ? <BodyText muted>{col.muted}</BodyText> : null}
                  {col.emphasis ? <BodyText emphasis>{col.emphasis}</BodyText> : null}
                </div>
              ))}
            </Reveal>
          ) : null}
          {problem?.images?.length ? (
            <Reveal className="mt-16 sm:mt-20" delay={120}>
              <ImageGallery images={problem.images} />
            </Reveal>
          ) : null}
        </SectionShell>

        {competitive ? (
          <SectionShell id="competitive" refs={refs}>
            <Reveal>
              <Eyebrow>{competitive.eyebrow}</Eyebrow>
              <StoryHeadline title={competitive.title ?? ''} />
            </Reveal>
            <Reveal className="mt-10 space-y-6" delay={80}>
              {competitive.paragraphs?.map((p) => (
                <BodyText key={p.slice(0, 32)} className="max-w-3xl">
                  {p}
                </BodyText>
              ))}
            </Reveal>
            {competitive.comparison ? (
              <Reveal delay={120}>
                <ComparisonList comparison={competitive.comparison} />
              </Reveal>
            ) : null}
            {competitive.insight ? (
              <Reveal className="mt-16 border-t border-white/10 pt-10" delay={160}>
                <BodyText emphasis className="max-w-3xl text-lg leading-relaxed">
                  {competitive.insight}
                </BodyText>
              </Reveal>
            ) : null}
            {competitive.images?.length ? (
              <Reveal className="mt-16 sm:mt-20" delay={200}>
                <ImageGallery images={competitive.images} />
              </Reveal>
            ) : null}
          </SectionShell>
        ) : null}

        <SectionShell id="research" refs={refs}>
          <Reveal>
            <Eyebrow>{research?.eyebrow}</Eyebrow>
            <StoryHeadline title={research?.title ?? ''} />
          </Reveal>
          <div className="mt-12 grid items-start gap-16 lg:grid-cols-2 lg:gap-20">
            <Reveal delay={80}>
              <div className="space-y-6">
                {research?.paragraphs?.map((p) => (
                  <BodyText key={p.slice(0, 32)}>{p}</BodyText>
                ))}
              </div>
            </Reveal>
            <Reveal delay={120}>
              <ResearchFindings findings={research?.findings} />
            </Reveal>
          </div>
          {research?.personas ? (
            <Reveal className="mt-24 sm:mt-32" delay={160}>
              <Eyebrow>{research.personas.eyebrow}</Eyebrow>
              <StoryHeadline title={research.personas.title} />
              <BodyText className="mt-8 max-w-2xl">{research.personas.intro}</BodyText>
              <div className="mt-16 grid gap-16 lg:grid-cols-2 lg:gap-20">
                {research.personas.items.map((persona) => (
                  <PersonaBlock key={persona.name} persona={persona} />
                ))}
              </div>
            </Reveal>
          ) : null}
        </SectionShell>

        <SectionShell id="solution" refs={refs}>
          <Reveal>
            <Eyebrow>{solution?.eyebrow}</Eyebrow>
            <StoryHeadline title={solution?.title ?? ''} />
            {solution?.paragraphs?.length ? (
              <div className="mt-8 max-w-3xl space-y-6">
                {solution.paragraphs.map((p) => (
                  <BodyText key={p.slice(0, 32)}>{p}</BodyText>
                ))}
              </div>
            ) : null}
          </Reveal>
          {solution?.steps?.length ? (
            <Reveal delay={80}>
              <StepList steps={solution.steps} />
            </Reveal>
          ) : null}
          {solution?.flow ? (
            <Reveal delay={120}>
              <FlowList flow={solution.flow} />
            </Reveal>
          ) : null}
        </SectionShell>

        <SectionShell id="build" refs={refs}>
          <Reveal>
            <Eyebrow>{build?.eyebrow}</Eyebrow>
            <StoryHeadline title={build?.title ?? ''} />
            <div className="mt-8 max-w-3xl space-y-6">
              {build?.paragraphs?.map((p) => (
                <BodyText key={p.slice(0, 32)}>{p}</BodyText>
              ))}
            </div>
          </Reveal>
          {build?.iterations?.length ? (
            <Reveal className="mt-16 grid gap-20 lg:grid-cols-2 lg:gap-24" delay={80}>
              {build.iterations.map((iteration) => (
                <IterationBlock key={iteration.label} iteration={iteration} />
              ))}
            </Reveal>
          ) : null}
          {build?.images?.length ? (
            <Reveal className="mt-20 sm:mt-28" delay={120}>
              <ImageGallery images={build.images} />
            </Reveal>
          ) : null}
        </SectionShell>

        {page.finalDesign ? (
          <Reveal className="mb-32 sm:mb-40">
            <Eyebrow>{page.finalDesign.eyebrow}</Eyebrow>
            <StoryHeadline title={page.finalDesign.title ?? ''} />
            <div className="mt-12">
              <ImageGallery images={page.finalDesign.images} />
            </div>
          </Reveal>
        ) : null}

        <SectionShell id="outcome" refs={refs} className="scroll-mt-28 pb-8">
          <Reveal>
            <Eyebrow>{outcome?.eyebrow}</Eyebrow>
            <StoryHeadline title={outcome?.title ?? ''} />
            {outcome?.paragraphs?.length ? (
              <div className="mt-8 max-w-3xl space-y-6">
                {outcome.paragraphs.map((p) => (
                  <BodyText key={p.slice(0, 32)}>{p}</BodyText>
                ))}
              </div>
            ) : null}
            {outcome?.validation ? <ValidationStats validation={outcome.validation} /> : null}
            {outcome?.nextSteps || outcome?.reflections ? (
              <div className="mt-16 grid gap-16 border-t border-white/10 pt-16 lg:grid-cols-2 lg:gap-20">
                {outcome?.nextSteps ? (
                  <InsightBlock items={outcome.nextSteps.items} label={outcome.nextSteps.label} />
                ) : null}
                {outcome?.reflections ? (
                  <InsightBlock items={outcome.reflections.items} label={outcome.reflections.label} />
                ) : null}
              </div>
            ) : null}
            <div className="mt-20 border-t border-white/10 pt-10">
              <Link
                href="/"
                className="text-sm text-neutral-500 transition-colors hover:text-white"
              >
                ← Back to portfolio
              </Link>
            </div>
          </Reveal>
        </SectionShell>

        <footer className="border-t border-white/10 pt-10 text-center">
          <p className="text-xs text-neutral-600">
            built with care & caffeine · © {new Date().getFullYear()} Charvi
          </p>
        </footer>
      </div>
    </main>
  )
}
