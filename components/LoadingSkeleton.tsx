export default function LoadingSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="border-4 border-black bg-white shadow-[6px_6px_0px_#000] animate-pulse"
        >
          {/* Image skeleton */}
          <div className="h-52 bg-gray-200 border-b-4 border-black" />

          {/* Content skeleton */}
          <div className="p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <div className="h-6 bg-gray-200 rounded w-3/5" />
              <div className="h-6 bg-gray-200 rounded w-16" />
            </div>
            <div className="space-y-2">
              <div className="h-3 bg-gray-200 rounded w-full" />
              <div className="h-3 bg-gray-200 rounded w-4/5" />
              <div className="h-3 bg-gray-200 rounded w-2/3" />
            </div>
            <div className="pt-3 border-t-2 border-dashed border-gray-200">
              <div className="h-3 bg-gray-200 rounded w-1/4" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
