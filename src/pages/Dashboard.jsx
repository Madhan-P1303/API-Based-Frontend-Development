import { useState, useEffect } from 'react';
import { productService } from '../services/api';
import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard';
import ProductForm from '../components/ProductForm';
import { LayoutGrid, List, Search, Filter, Loader2, PackageX, Plus } from 'lucide-react';

export default function Dashboard() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [showAddForm, setShowAddForm] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const response = await productService.getProducts();
            // Handle nested data structure
            const productsData = Array.isArray(response.data) ? response.data : (response.data?.data || []);
            setProducts(Array.isArray(productsData) ? productsData : []);
            setError('');
        } catch (err) {
            console.error('Dashboard: fetchProducts error', err);
            setError('Failed to fetch products. Please try again later.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            try {
                await productService.deleteProduct(id);
                setProducts(products.filter((p) => p._id !== id));
            } catch {
                alert('Failed to delete product');
            }
        }
    };

    const categories = ['All', ...new Set(products.map((p) => p.category))];

    const filteredProducts = products.filter((p) => {
        const matchesSearch = p.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.company.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-[#f8fafc]">
            <Navbar />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                    <div>
                        <h1 className="text-3xl font-extrabold text-gray-900 border-b-4 border-primary-500 w-fit pb-1">
                            Your Inventory
                        </h1>
                        <p className="text-gray-500 mt-2">Manage and track all your products in one place.</p>
                    </div>

                    <button
                        onClick={() => setShowAddForm(true)}
                        className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-xl font-bold transition-all transform hover:scale-105 shadow-lg shadow-primary-200"
                    >
                        <Plus className="h-5 w-5" />
                        Add New Product
                    </button>
                </div>

                <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4 mb-8">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search products by name or company..."
                            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all bg-gray-50/50"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="flex items-center gap-3">
                        <Filter className="h-5 w-5 text-gray-400" />
                        <select
                            className="px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all bg-gray-50/50 min-w-[150px] appearance-none"
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                        >
                            {categories.map((cat) => (
                                <option key={cat} value={cat}>
                                    {cat === 'All' ? 'All Categories' : cat}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                {showAddForm && (
                    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                        <div className="w-full max-w-2xl transform transition-all animate-in zoom-in-95 duration-200">
                            <ProductForm
                                onSuccess={() => {
                                    setShowAddForm(false);
                                    fetchProducts();
                                }}
                                onCancel={() => setShowAddForm(false)}
                            />
                        </div>
                    </div>
                )}

                {loading ? (
                    <div className="flex flex-col items-center justify-center py-20 gap-4">
                        <Loader2 className="h-12 w-12 animate-spin text-primary-600" />
                        <p className="text-gray-500 font-medium">Loading your catalog...</p>
                    </div>
                ) : error ? (
                    <div className="bg-red-50 border border-red-100 text-red-600 p-6 rounded-2xl text-center">
                        <p className="font-bold text-lg mb-2">Error</p>
                        <p>{error}</p>
                        <button
                            onClick={fetchProducts}
                            className="mt-4 px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                        >
                            Try Again
                        </button>
                    </div>
                ) : filteredProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredProducts.map((product) => (
                            <ProductCard
                                key={product._id}
                                product={product}
                                onDelete={handleDelete}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="bg-white py-20 rounded-3xl border-2 border-dashed border-gray-200 flex flex-col items-center gap-4">
                        <div className="bg-gray-50 p-6 rounded-full">
                            <PackageX className="h-16 w-16 text-gray-300" />
                        </div>
                        <div className="text-center">
                            <h3 className="text-xl font-bold text-gray-900">No products found</h3>
                            <p className="text-gray-500 mt-1">
                                {searchTerm || selectedCategory !== 'All'
                                    ? "We couldn&apos;t find anything matching your filters."
                                    : "Start by adding your first product to the inventory."}
                            </p>
                        </div>
                        {(searchTerm || selectedCategory !== 'All') ? (
                            <button
                                onClick={() => {
                                    setSearchTerm('');
                                    setSelectedCategory('All');
                                }}
                                className="text-primary-600 font-semibold hover:underline"
                            >
                                Clear all filters
                            </button>
                        ) : (
                            <button
                                onClick={() => setShowAddForm(true)}
                                className="mt-2 bg-gray-900 text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-gray-800 transition-colors"
                            >
                                Get Started
                            </button>
                        )}
                    </div>
                )}
            </main>
        </div>
    );
}
