function ProductCard({ product }) {
  return (
    <div className="group overflow-hidden rounded-3xl bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl border border-gray-100">
      {/* Image */}
      <div className="relative overflow-hidden">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="h-60 w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Discount Badge */}
        <span className="absolute left-4 top-4 rounded-full bg-red-500 px-3 py-1 text-xs font-semibold text-white shadow">
          -{Math.round(product.discountPercentage)}%
        </span>

        {/* Rating Badge */}
        <span className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-sm font-semibold text-yellow-500 shadow">
          ⭐ {product.rating}
        </span>
      </div>

      {/* Content */}
      <div className="p-5">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-indigo-500">
          {product.brand}
        </p>

        <h2 className="line-clamp-2 text-lg font-bold text-gray-900">
          {product.title}
        </h2>

        <p className="mt-2 line-clamp-2 text-sm text-gray-500">
          {product.description}
        </p>

        <div className="mt-5 flex items-center justify-between">
          <div>
            <p className="text-2xl font-bold text-indigo-600">
              ₹{product.price}
            </p>

            <p className="text-sm text-green-600">In Stock ({product.stock})</p>
          </div>

          <button className="rounded-xl bg-indigo-600 px-5 py-2 font-medium text-white transition hover:bg-indigo-700 active:scale-95">
            View
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
