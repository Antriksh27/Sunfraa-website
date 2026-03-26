export function SectionSkeleton() {
  return (
    <div className="py-24 animate-pulse">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="h-4 w-32 bg-charcoal-800 rounded mx-auto mb-4" />
          <div className="h-12 w-96 bg-charcoal-800 rounded mx-auto" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="h-64 bg-charcoal-800 rounded-2xl" />
          <div className="h-64 bg-charcoal-800 rounded-2xl" />
          <div className="h-64 bg-charcoal-800 rounded-2xl" />
        </div>
      </div>
    </div>
  )
}
