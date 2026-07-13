function Loader() {
  return (
    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {[...Array(8)].map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-3xl border border-gray-200 bg-white p-4 shadow-sm"
        >
          <div className="h-56 w-full animate-pulse rounded-2xl bg-gray-200"></div>

          <div className="mt-5 h-5 w-3/4 animate-pulse rounded bg-gray-200"></div>

          <div className="mt-3 h-4 w-full animate-pulse rounded bg-gray-200"></div>

          <div className="mt-2 h-4 w-2/3 animate-pulse rounded bg-gray-200"></div>

          <div className="mt-6 flex items-center justify-between">
            <div className="h-6 w-20 animate-pulse rounded bg-gray-200"></div>

            <div className="h-10 w-24 animate-pulse rounded-xl bg-gray-200"></div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Loader;
