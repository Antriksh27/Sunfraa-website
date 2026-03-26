import { SectionWrapper, SectionHeading } from '@/components/ui'

export default function AboutPage() {
  return (
    <div className="pt-20">
      <SectionWrapper>
        <SectionHeading 
          label="OUR STORY" 
          title="About Sunfraa Renewables" 
          subtitle="Everything you need to know about our mission, values, and team."
          align="center"
        />
      </SectionWrapper>
    </div>
  )
}
