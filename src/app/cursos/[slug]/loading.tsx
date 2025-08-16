import { Skeleton } from '@/components/ui/Skeleton'

export default function CourseLoading() {
  return (
    <div className="min-h-screen">
      {/* Banner Loading */}
      <div className="relative bg-gradient-to-br from-blue-600 to-purple-600 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="flex gap-3">
                  <Skeleton className="h-6 w-20 bg-white/20" />
                  <Skeleton className="h-6 w-16 bg-white/20" />
                </div>
                <Skeleton className="h-12 w-full bg-white/20" />
                <Skeleton className="h-6 w-3/4 bg-white/20" />
              </div>
              <div className="lg:text-right">
                <Skeleton className="h-64 w-full bg-white/20 rounded-lg" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Course Info Loading */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="text-center">
                  <Skeleton className="w-16 h-16 rounded-full mx-auto mb-3" />
                  <Skeleton className="h-6 w-16 mx-auto mb-2" />
                  <Skeleton className="h-4 w-12 mx-auto" />
                </div>
              ))}
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <Skeleton className="h-6 w-40" />
                  <div className="space-y-3">
                    {Array.from({ length: 3 }).map((_, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <Skeleton className="w-4 h-4" />
                        <Skeleton className="h-4 flex-1" />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="space-y-4">
                  <Skeleton className="h-6 w-40" />
                  <div className="space-y-2">
                    {Array.from({ length: 4 }).map((_, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <Skeleton className="w-2 h-2 rounded-full" />
                        <Skeleton className="h-4 flex-1" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sections Loading */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          {Array.from({ length: 2 }).map((_, sectionIndex) => (
            <div key={sectionIndex} className="mb-16 last:mb-0">
              <div className="flex items-center gap-3 mb-8">
                <Skeleton className="w-12 h-12 rounded-lg" />
                <div className="space-y-2">
                  <Skeleton className="h-8 w-64" />
                  <Skeleton className="h-4 w-48" />
                </div>
              </div>

              <div className="space-y-4 mb-8">
                {Array.from({ length: 3 }).map((_, lineIndex) => (
                  <Skeleton key={lineIndex} className="h-4 w-full" />
                ))}
                <Skeleton className="h-4 w-3/4" />
              </div>

              <div className="bg-gray-50 rounded-xl p-6">
                <Skeleton className="h-6 w-48 mb-4" />
                <div className="space-y-3">
                  {Array.from({ length: 4 }).map((_, moduleIndex) => (
                    <div key={moduleIndex} className="flex items-center gap-3 bg-white p-4 rounded-lg">
                      <Skeleton className="w-8 h-8 rounded-lg" />
                      <Skeleton className="h-5 flex-1" />
                      <Skeleton className="w-16 h-4" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Loading */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Skeleton className="h-10 w-80 mx-auto mb-4" />
            <Skeleton className="h-6 w-96 mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg">
                <div className="flex items-start gap-4">
                  <Skeleton className="w-12 h-12 rounded-lg" />
                  <div className="flex-grow space-y-2">
                    <Skeleton className="h-6 w-32" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="flex items-start gap-3 bg-white p-4 rounded-lg">
                <Skeleton className="w-5 h-5 rounded" />
                <div className="flex-grow space-y-2">
                  <Skeleton className="h-5 w-40" />
                  <Skeleton className="h-4 w-full" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Payment Loading */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <Skeleton className="h-10 w-72 mx-auto mb-4" />
              <Skeleton className="h-6 w-96 mx-auto" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <Skeleton className="h-8 w-64 mb-6" />
                <div className="space-y-4 mb-6">
                  <div className="flex items-center gap-2">
                    <Skeleton className="h-6 w-32" />
                    <Skeleton className="h-6 w-16" />
                  </div>
                  <Skeleton className="h-12 w-48" />
                  <Skeleton className="h-4 w-40" />
                </div>
                <Skeleton className="h-14 w-full mb-4" />
                <div className="space-y-2">
                  {Array.from({ length: 3 }).map((_, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Skeleton className="w-2 h-2 rounded-full" />
                      <Skeleton className="h-4 flex-1" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <Skeleton className="h-8 w-48 mb-4" />
                  <Skeleton className="h-4 w-80 mb-6" />
                </div>
                
                {Array.from({ length: 2 }).map((_, index) => (
                  <div key={index} className="bg-gradient-to-r from-yellow-50 to-orange-50 border rounded-xl p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-grow space-y-3">
                        <div className="flex items-center gap-2">
                          <Skeleton className="w-5 h-5" />
                          <Skeleton className="h-6 w-20" />
                        </div>
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-9 w-32" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}