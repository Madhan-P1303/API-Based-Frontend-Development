import { Star, Trash2, Tag, Building2, Package, ShoppingCart } from 'lucide-react';

export default function ProductCard({ product, onDelete }) {
    const { _id, productName, price, rating, discount, company, category, availability } = product;
    const discountedPrice = price - (price * discount) / 100;

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all group">
            <div className="relative h-48 bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center">
                <ShoppingCart className="h-20 w-20 text-primary-200 group-hover:scale-110 transition-transform duration-300" />
                <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${availability === 'In Stock' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                        }`}>
                        {availability}
                    </span>
                </div>
                {discount > 0 && (
                    <div className="absolute top-4 left-4">
                        <span className="bg-rose-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                            <Tag className="h-3 w-3" />
                            {discount}% OFF
                        </span>
                    </div>
                )}
            </div>

            <div className="p-5 space-y-4">
                <div>
                    <div className="flex justify-between items-start gap-2">
                        <h3 className="text-lg font-bold text-gray-900 line-clamp-1">{productName}</h3>
                        <div className="flex items-center gap-1 bg-amber-50 text-amber-700 px-2 py-0.5 rounded text-sm font-bold">
                            <Star className="h-3.5 w-3.5 fill-current" />
                            {rating}
                        </div>
                    </div>
                    <p className="text-gray-500 text-sm mt-1 flex items-center gap-1">
                        <Building2 className="h-3.5 w-3.5" />
                        {company}
                    </p>
                </div>

                <div className="flex items-center gap-2">
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs font-medium uppercase">
                        {category}
                    </span>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-gray-50">
                    <div>
                        <div className="text-2xl font-black text-primary-900">${discountedPrice.toFixed(2)}</div>
                        {discount > 0 && (
                            <div className="text-sm text-gray-400 line-through">${price.toFixed(2)}</div>
                        )}
                    </div>

                    <button
                        onClick={() => onDelete(_id)}
                        className="p-2.5 text-red-500 hover:bg-red-50 rounded-xl transition-colors border border-transparent hover:border-red-100"
                        title="Delete Product"
                    >
                        <Trash2 className="h-5 w-5" />
                    </button>
                </div>
            </div>
        </div>
    );
}
