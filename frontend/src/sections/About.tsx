import { AnimatedSection } from '@/components/motion/AnimatedSection'
import { AnimatedText } from '@/components/motion/AnimatedText'
import { Heading } from '@/components/ui/heading/Heading'

export function About() {
  return (
<>
    <AnimatedText
    as="h1"
    text="Frontend Developer focused on clean interfaces."
    className="text-4xl md:text-6xl font-medium tracking-tight text-neutral-100"
    />
    <AnimatedSection className="space-y-6">
      <Heading as="h2" size="h2">
        Sobre
      </Heading>

      <p className="text-neutral-400 leading-relaxed max-w-prose">
        Sou desenvolvedor frontend focado em criar interfaces simples,
        performáticas e com atenção aos detalhes.
      </p>
    </AnimatedSection>
</>
  )
}