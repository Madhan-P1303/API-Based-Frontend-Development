import { useState } from 'react';
import { PlusCircle, X, Loader2, DollarSign, Tag, Star, Package, Settings, Briefcase } from 'lucide-react';
import { productService } from '../services/api';

export default function ProductForm({ onSuccess, onCancel }) {
    const [formData, setFormData] = useState({
        productName: '',
        price: '',
        rating: '',
        discount: '',
        availability: 'In Stock',
        category: '',
        company: '',
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const payload = {
            ...formData,
            price: parseFloat(formData.price),
            rating: parseFloat(formData.rating),
            discount: parseFloat(formData.discount),
        };

        try {
            console.log('Sending product payload:', payload);
            await productService.addProduct(payload);
            onSuccess();
        } catch (err) {
            const errorData = err.response?.data;
            const status = err.response?.status;

            let errorMsg = 'Failed to add product.';

            if (errorData) {
                errorMsg = errorData.message ||
                    (Array.isArray(errorData.errors) ? errorData.errors[0].msg : null) ||
                    errorData.error ||
                    JSON.stringify(errorData);
            } else if (err.message === 'Network Error') {
                errorMsg = 'Network Error: Cannot reach the backend server.';
            }

            setError(`${errorMsg} ${status ? `(Status: ${status})` : ''}`);
            console.error('Add product detailed error:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                    <PlusCircle className="h-5 w-5 text-primary-600" />
                    Add New Product
                </h2>
                {onCancel && (
                    <button onClick={onCancel} className="text-gray-400 hover:text-gray-600 transition-colors">
                        <X className="h-6 w-6" />
                    </button>
                )}
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
                {error && (
                    <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm border border-red-100">
                        {error}
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                            <Package className="h-4 w-4 text-gray-400" />
                            Product Name
                        </label>
                        <input
                            name="productName"
                            type="text"
                            required
                            placeholder="e.g. Smart Watch"
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                            value={formData.productName}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="space-y-1">
                        <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                            <DollarSign className="h-4 w-4 text-gray-400" />
                            Price ($)
                        </label>
                        <input
                            name="price"
                            type="number"
                            step="0.01"
                            required
                            placeholder="0.00"
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                            value={formData.price}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="space-y-1">
                        <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                            <Star className="h-4 w-4 text-gray-400" />
                            Rating (0-5)
                        </label>
                        <input
                            name="rating"
                            type="number"
                            step="0.1"
                            min="0"
                            max="5"
                            required
                            placeholder="4.5"
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                            value={formData.rating}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="space-y-1">
                        <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                            <Tag className="h-4 w-4 text-gray-400" />
                            Discount (%)
                        </label>
                        <input
                            name="discount"
                            type="number"
                            required
                            placeholder="0"
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                            value={formData.discount}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="space-y-1">
                        <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                            <Settings className="h-4 w-4 text-gray-400" />
                            Category
                        </label>
                        <input
                            name="category"
                            type="text"
                            required
                            placeholder="e.g. Electronics"
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                            value={formData.category}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="space-y-1">
                        <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                            <Briefcase className="h-4 w-4 text-gray-400" />
                            Company
                        </label>
                        <input
                            name="company"
                            type="text"
                            required
                            placeholder="e.g. TechCorp"
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                            value={formData.company}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="space-y-1 col-span-1 md:col-span-2">
                        <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                            <Package className="h-4 w-4 text-gray-400" />
                            Availability
                        </label>
                        <select
                            name="availability"
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all appearance-none bg-white"
                            value={formData.availability}
                            onChange={handleChange}
                        >
                            <option value="In Stock">In Stock</option>
                            <option value="Out of Stock">Out of Stock</option>
                        </select>
                    </div>
                </div>

                <div className="pt-4 flex gap-3">
                    <button
                        type="submit"
                        disabled={loading}
                        className="flex-1 bg-primary-600 text-white py-2.5 rounded-lg font-semibold hover:bg-primary-700 focus:ring-4 focus:ring-primary-100 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                        {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Add Product'}
                    </button>
                    {onCancel && (
                        <button
                            type="button"
                            onClick={onCancel}
                            className="flex-1 bg-white text-gray-700 border border-gray-300 py-2.5 rounded-lg font-semibold hover:bg-gray-50 transition-all"
                        >
                            Cancel
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
}
