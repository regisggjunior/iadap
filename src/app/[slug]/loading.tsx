export default function Loading() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Skeleton */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <div className="h-10 bg-gray-200 rounded animate-pulse mb-4 w-1/2"></div>
            <div className="h-6 bg-gray-200 rounded animate-pulse w-24"></div>
          </div>
        </div>
      </div>

      {/* Content Skeleton */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-sm border p-8">
            <div className="space-y-4">
              <div className="h-6 bg-gray-200 rounded animate-pulse"></div>
              <div className="h-6 bg-gray-200 rounded animate-pulse w-5/6"></div>
              <div className="h-6 bg-gray-200 rounded animate-pulse w-4/6"></div>
              <div className="h-6 bg-gray-200 rounded animate-pulse w-3/6"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}