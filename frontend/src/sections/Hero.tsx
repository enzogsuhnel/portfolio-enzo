import { Container } from '@/components/ui/Container'
import { Paragraph } from '@/components/ui/Paragraph'
import { AnimatedText } from '@/components/motion/AnimatedText'
import { AnimatedSection } from '@/components/motion/AnimatedSection'

export function Hero() {
  return (
    <AnimatedSection className="pt-32 md:pt-48">
      <Container className="space-y-10">
        <AnimatedText
          as="h1"
          text="Frontend developer building clean and thoughtful interfaces."
          className="text-4xl md:text-6xl font-bold tracking-tight leading-tight"
        />

        <Paragraph className="text-lg md:text-xl">
          Fullstack Developer focado em <strong>Next.js</strong> e <strong>Nest.js</strong>.
        </Paragraph>
      </Container>
    </AnimatedSection>
  )
}
