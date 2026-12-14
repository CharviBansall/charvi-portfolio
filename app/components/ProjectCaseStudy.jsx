import Image from 'next/image'
import Link from 'next/link'
import ModelViewer from './ModelViewer'
import { ReadingProgress, Reveal, SectionNav, ZoomImage } from './CaseStudyChrome'

const STATUS_STYLES = {
  emerald: 'bg-emerald-500/15 text-emerald-700',
  orange: 'bg-orange-500/15 text-orange-700',
  blue: 'bg-blue-500/15 text-blue-700',
}

function PageImage({ image, nested = false }) {
  const isFull = image.layout !== 'half'

  return (
    <figure className={nested ? 'min-w-0' : isFull ? 'col-span-full' : ''}>
      <ZoomImage
        src={image.src}
        alt={image.alt}
        caption={image.caption}
        frameClassName={
          nested ? 'bg-white' : 'rounded-2xl border border-neutral-200/80 bg-white'
        }
        className={
          nested
            ? 'mx-auto h-auto max-h-[min(52vh,420px)] w-full object-contain'
            : 'h-auto w-full'
        }
        sizes={
          nested || !isFull
            ? '(max-width: 768px) 50vw, 480px'
            : '(max-width: 1024px) 100vw, 900px'
        }
      />
      {!nested && image.caption ? (
        <figcaption className="mt-2 text-sm text-neutral-500">{image.caption}</figcaption>
      ) : null}
    </figure>
  )
}

function ImageGrid({ images, className = 'mt-8' }) {
  if (!images?.length) return null

  const isPaired =
    images.length === 2 && images.every((image) => image.layout === 'half')

  if (isPaired) {
    const caption = images.find((image) => image.caption)?.caption

    return (
      <figure className={className}>
        <div className="overflow-hidden rounded-2xl border border-neutral-200/80 bg-white">
          <div className="grid grid-cols-2 divide-x divide-neutral-200/80">
            {images.map((image) => (
              <PageImage key={image.src} image={image} nested />
            ))}
          </div>
        </div>
        {caption ? (
          <figcaption className="mt-2 text-sm text-neutral-500">{caption}</figcaption>
        ) : null}
      </figure>
    )
  }

  return (
    <div className={`${className} grid grid-cols-1 gap-5 sm:grid-cols-2`}>
      {images.map((image) => (
        <PageImage key={image.src} image={image} />
      ))}
    </div>
  )
}

function CodeBlock({ code }) {
  if (!code?.content) return null

  const body = (
    <pre className="overflow-x-auto p-4 sm:p-5">
      <code className="font-mono text-[11px] leading-relaxed text-neutral-100 sm:text-xs">
        {code.content}
      </code>
    </pre>
  )

  if (code.collapsed) {
    return (
      <details className="group mt-6 overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-900">
        <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-xs font-medium text-neutral-300 hover:text-white">
          <span>{code.filename ?? 'Code'}</span>
          <span className="text-neutral-500 group-open:hidden">Show code ↓</span>
          <span className="hidden text-neutral-500 group-open:inline">Hide code ↑</span>
        </summary>
        <div className="border-t border-neutral-700">{body}</div>
      </details>
    )
  }

  return (
    <div className="mt-6 overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-900">
      {code.filename ? (
        <div className="border-b border-neutral-700 px-4 py-2 text-xs font-medium text-neutral-400">
          {code.filename}
        </div>
      ) : null}
      {body}
    </div>
  )
}

function BulletList({ bullets }) {
  if (!bullets?.length) return null

  return (
    <ul className="mt-5 list-disc space-y-2 pl-5 text-base leading-relaxed text-neutral-700 marker:text-orange-400 sm:text-lg">
      {bullets.map((bullet, i) => (
        <li key={i}>{bullet}</li>
      ))}
    </ul>
  )
}

function DataTable({ table, className = 'mt-8' }) {
  if (!table?.rows?.length) return null

  if (table.columns.length === 2) {
    return (
      <dl
        className={`${className} divide-y divide-neutral-200/70 overflow-hidden rounded-2xl border border-neutral-200/80 bg-white`}
      >
        {table.rows.map(([term, value]) => (
          <div key={term} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 px-5 py-3">
            <dt className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              {term}
            </dt>
            <dd className="text-sm text-neutral-800">{value}</dd>
          </div>
        ))}
      </dl>
    )
  }

  return (
    <div className={`${className} overflow-x-auto rounded-2xl border border-neutral-200 bg-white`}>
      <table className="w-full text-left text-sm">
        <thead className="bg-neutral-50 text-xs uppercase tracking-wider text-neutral-500">
          <tr>
            {table.columns.map((column) => (
              <th key={column} className="px-4 py-3 font-medium">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-neutral-100 text-neutral-700">
          {table.rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td
                  key={j}
                  className={`px-4 py-2.5 align-top ${j === 0 ? 'font-medium text-neutral-900' : ''}`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function SectionLinks({ links }) {
  if (!links?.length) return null

  return (
    <div className="mt-5 flex flex-wrap gap-3">
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-800 transition-colors hover:border-neutral-400 hover:bg-neutral-50"
        >
          {link.label}
          <span aria-hidden>↗</span>
        </a>
      ))}
    </div>
  )
}

function SectionBody({ section }) {
  const text = (
    <>
      <div className="space-y-4">
        {(section.paragraphs ?? []).map((paragraph, i) => (
          <p key={i} className="text-base leading-relaxed text-neutral-700 sm:text-lg">
            {paragraph}
          </p>
        ))}
      </div>
      <BulletList bullets={section.bullets} />
      <SectionLinks links={section.links} />
    </>
  )

  const split = section.layout === 'split'
  const mediaGap = split ? 'mt-8 lg:mt-0' : 'mt-8'

  const media = (
    <>
      {section.model ? (
        <ModelViewer
          src={section.model.src}
          alt={section.model.alt}
          caption={section.model.caption}
          orbit={section.model.orbit}
          height={section.model.height}
          explodable={Boolean(section.model.explodable)}
          className={mediaGap}
        />
      ) : null}
      <DataTable table={section.table} className={section.model ? 'mt-8' : mediaGap} />
      <ImageGrid
        images={section.images}
        className={section.model || section.table ? 'mt-8' : mediaGap}
      />
      <CodeBlock code={section.code} />
    </>
  )

  if (split) {
    return (
      <div className="mt-6 lg:grid lg:grid-cols-2 lg:items-start lg:gap-10">
        <div>{text}</div>
        <div>{media}</div>
      </div>
    )
  }

  return (
    <div className="mt-6">
      <div className="max-w-2xl">{text}</div>
      {media}
    </div>
  )
}

export default function ProjectCaseStudy({ project, page }) {
  const gallery = page.gallery?.filter(Boolean) ?? []
  const sections = page.sections.map((section, i) => ({
    ...section,
    id: section.id ?? `section-${i + 1}`,
  }))
  const navItems = sections.map((section) => ({
    id: section.id,
    label: section.nav ?? section.title,
    chapter: section.chapter,
  }))
  const showNav = navItems.length >= 4
  const stats = page.stats ?? []

  const heroMedia = page.heroModel ? (
    <ModelViewer
      src={page.heroModel.src}
      alt={page.heroModel.alt ?? project.title}
      caption={page.heroModel.caption}
      height="min(62vh, 520px)"
      className=""
    />
  ) : page.heroImage ? (
    <figure>
      <div className="overflow-hidden rounded-3xl bg-neutral-100">
        <Image
          src={page.heroImage}
          alt={page.heroImageAlt ?? project.title}
          width={1600}
          height={1200}
          className="h-auto max-h-[70vh] w-full object-cover"
          sizes="(max-width: 1024px) 100vw, 560px"
          priority
        />
      </div>
      {page.heroImageCaption ? (
        <figcaption className="mt-2 text-sm text-neutral-500">{page.heroImageCaption}</figcaption>
      ) : null}
    </figure>
  ) : null

  return (
    <div className="min-h-screen bg-[#f5f4f0]">
      <ReadingProgress />
      <header className="sticky top-0 z-40 border-b border-neutral-200/60 bg-[#f5f4f0]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium text-neutral-600 transition-colors hover:bg-white hover:text-neutral-900"
          >
            <span aria-hidden>←</span>
            Home
          </Link>
          <span className="hidden truncate text-sm font-medium text-neutral-500 sm:block">
            {project.title}
          </span>
          {!project.hideStatus ? (
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                STATUS_STYLES[project.statusColor]
              }`}
            >
              {project.status}
            </span>
          ) : (
            <span />
          )}
        </div>
        {showNav ? (
          <div className="lg:hidden">
            <SectionNav items={navItems} variant="pills" />
          </div>
        ) : null}
      </header>

      <div className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        {/* Hero: pitch and key numbers beside the main visual */}
        <div
          className={`grid items-center gap-10 pb-14 pt-10 sm:pt-14 lg:gap-14 lg:pb-20 ${
            heroMedia ? 'lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]' : ''
          }`}
        >
          <div className="animate-slide-up">
            <p className="text-xs font-medium uppercase tracking-widest text-orange-500/90">
              {project.discipline ?? 'Project'}
            </p>
            <h1 className="mt-3 font-display text-5xl font-semibold tracking-tight text-neutral-900 sm:text-6xl">
              {project.title}
            </h1>
            <p className="mt-4 text-xl leading-snug text-neutral-700 sm:text-2xl">
              {project.tagline}
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-neutral-600">
              {page.heroSummary ?? project.description}
            </p>

            {stats.length ? (
              <dl className="mt-8 grid max-w-xl grid-cols-2 gap-3">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-neutral-200/80 bg-white/70 px-4 py-3"
                  >
                    <dd className="font-display text-xl font-semibold sm:text-2xl tracking-tight text-neutral-900">
                      {stat.value}
                      {stat.unit ? (
                        <span className="ml-1 text-sm font-medium text-neutral-500">
                          {stat.unit}
                        </span>
                      ) : null}
                    </dd>
                    <dt className="mt-0.5 text-xs text-neutral-500">{stat.label}</dt>
                  </div>
                ))}
              </dl>
            ) : null}

            <div className="mt-6 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="chip bg-[#fff8f0] text-neutral-700">
                  {t}
                </span>
              ))}
            </div>
          </div>
          {heroMedia ? <div className="animate-fade-in min-w-0">{heroMedia}</div> : null}
        </div>

        <div
          className={
            showNav
              ? 'border-t border-neutral-200/80 pt-12 lg:grid lg:grid-cols-[190px_minmax(0,1fr)] lg:gap-14'
              : 'border-t border-neutral-200/80 pt-12'
          }
        >
          {showNav ? (
            <aside className="hidden lg:block">
              <div className="sticky top-24">
                <SectionNav items={navItems} />
              </div>
            </aside>
          ) : null}

          <article className={showNav ? 'min-w-0' : 'mx-auto max-w-4xl'}>
            <div className="space-y-20 sm:space-y-24">
              {sections.map((section, i) => (
                <Reveal as="section" key={section.id} id={section.id} className="scroll-mt-28">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-orange-500">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {section.chapter ? (
                      <span className="text-xs font-semibold uppercase tracking-widest text-neutral-400">
                        {section.chapter}
                      </span>
                    ) : null}
                  </div>
                  <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">
                    {section.title}
                  </h2>
                  <SectionBody section={section} />
                </Reveal>
              ))}
            </div>

            {gallery.length > 0 ? (
              <section className="mt-20 border-t border-neutral-200/80 pt-16">
                <h2 className="font-display text-2xl font-semibold tracking-tight text-neutral-900">
                  Gallery
                </h2>
                <ImageGrid images={gallery} />
              </section>
            ) : null}

            <footer className="mt-20 border-t border-neutral-200/80 pt-10">
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
              >
                ← Back to portfolio
              </Link>
            </footer>
          </article>
        </div>
      </div>
    </div>
  )
}
