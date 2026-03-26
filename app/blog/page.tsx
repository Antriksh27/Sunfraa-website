import { SectionWrapper, SectionHeading } from '@/components/ui'

export default function BlogPage() {
  return (
    <div className="pt-20">
      <SectionWrapper>
        <SectionHeading 
          label="INSIGHTS" 
          title="Our Blog" 
          subtitle="Stay updated with the latest news, trends, and tips in solar energy."
          align="center"
        />
      </SectionWrapper>
    </div>
  )
}
