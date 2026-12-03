import type { ReactNode } from "react"

import { Showcase } from "./showcase"
import { ThemeGallery } from "./theme-gallery"
import { TokenGrid } from "./token-grid"
import { Typography } from "./typography"

export default function ComponentsPage() {
  return (
    <div className="flex flex-col gap-12">
      <Section
        title="Components"
        description="shadcn/ui components from @cysys/ui, rendered with the active theme."
      >
        <Showcase />
      </Section>
      <Section
        title="Tokens"
        description="Semantic color tokens defined by the active theme."
      >
        <TokenGrid />
      </Section>
      <Section title="Typography">
        <Typography />
      </Section>
      <Section
        title="All themes"
        description={
          <>
            Each preview is scoped with its own{" "}
            <code className="font-mono text-xs">data-theme</code> attribute, so
            themes can coexist on one page.
          </>
        }
      >
        <ThemeGallery />
      </Section>
    </div>
  )
}

function Section({
  title,
  description,
  children,
}: {
  title: string
  description?: ReactNode
  children: ReactNode
}) {
  return (
    <section className="flex flex-col gap-4">
      <div>
        <h2 className="font-heading text-lg font-medium tracking-tight">
          {title}
        </h2>
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      {children}
    </section>
  )
}
