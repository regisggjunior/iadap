import CourseCard from './CourseCard'

interface CourseGridData {
  id: string
  slug: string
  title: string
  courseType: string
  workloadHours: number
  bannerCard?: string | null
  priceInfo: unknown
  features: unknown[]
}

interface CourseGridProps {
  courses: CourseGridData[]
  title?: string
  className?: string
}

export default function CourseGrid({ courses, title, className = '' }: CourseGridProps) {
  if (courses.length === 0) {
    return (
      <div className={`text-center py-12 ${className}`}>
        <p className="text-gray-500">Nenhum curso encontrado nesta categoria.</p>
      </div>
    )
  }

  return (
    <div className={className}>
      {title && (
        <h2 className="text-2xl font-bold text-gray-900 mb-6">{title}</h2>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <CourseCard
            key={course.id}
            id={course.id}
            slug={course.slug}
            title={course.title}
            courseType={course.courseType}
            workloadHours={course.workloadHours}
            bannerCard={course.bannerCard}
            priceInfo={course.priceInfo}
            features={course.features}
          />
        ))}
      </div>
    </div>
  )
}