import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Plus, Edit, Trash2, Filter } from 'lucide-react';
import api from '../api/axios';

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);

    const fetchProducts = async () => {
        try {
            const res = await api.get(`/products?search=${search}`);
            setProducts(res.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, [search]);

    const handleDelete = async (id) => {
        if (window.confirm('Delete this product?')) {
            try {
                await api.delete(`/products/${id}`);
                fetchProducts();
            } catch (err) {
                alert('Error deleting product');
            }
        }
    };

    return (
        <div className="space-y-10">
            <header className="flex justify-between items-center">
                <div>
                    <h1 className="text-4xl font-black uppercase tracking-tighter">Products</h1>
                    <p className="text-black/50 font-bold">Manage your store's inventory.</p>
                </div>
                <Link to="/admin/products/new" className="bg-brand-black text-white px-8 py-4 font-black flex items-center gap-2 neo-border shadow-[4px_4px_0_#39C8CE] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
                    <Plus size={20} /> ADD PRODUCT
                </Link>
            </header>

            {/* Filter Bar */}
            <div className="flex gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-black/30" size={20} />
                    <input
                        type="text"
                        placeholder="Search by name, SKU..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full bg-white neo-border px-12 py-4 font-bold outline-none focus:shadow-[4px_4px_0_#F2618A] transition-all"
                    />
                </div>
                <button className="bg-white neo-border px-6 py-4 flex items-center gap-2 font-black uppercase text-sm">
                    <Filter size={20} /> FILTERS
                </button>
            </div>

            {/* Product Table */}
            <div className="bg-white neo-border-thick neo-shadow-xl overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-brand-black text-white uppercase text-xs tracking-widest font-black">
                        <tr>
                            <th className="px-6 py-4">Product</th>
                            <th className="px-6 py-4">SKU</th>
                            <th className="px-6 py-4">Category</th>
                            <th className="px-6 py-4">Price</th>
                            <th className="px-6 py-4">Stock</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-black/10">
                        {products.map((product) => (
                            <tr key={product.id} className="hover:bg-brand-yellow/5 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-[#F5F5F5] neo-border overflow-hidden">
                                            {product.featuredImage && <img src={product.featuredImage} alt="" className="w-full h-full object-cover" />}
                                        </div>
                                        <span className="font-black uppercase text-sm">{product.name}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 font-bold text-sm text-black/50">{product.sku}</td>
                                <td className="px-6 py-4 font-bold text-sm uppercase">{product.category?.name || 'Uncategorized'}</td>
                                <td className="px-6 py-4">
                                    <div className="flex flex-col">
                                        <span className={`font-black ${product.salePrice ? 'text-xs line-through opacity-30' : ''}`}>
                                            ${product.regularPrice}
                                        </span>
                                        {product.salePrice && <span className="font-black text-brand-pink">${product.salePrice}</span>}
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`font-black ${product.stockQuantity < 5 ? 'text-red-500' : ''}`}>
                                        {product.stockQuantity}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`inline-block px-3 py-1 neo-border text-[10px] font-black uppercase ${product.status === 'PUBLISHED' ? 'bg-green-100 text-green-800' : 'bg-brand-yellow text-black'
                                        }`}>
                                        {product.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex justify-center gap-2">
                                        <Link
                                            to={`/admin/products/${product.id}`}
                                            className="p-2 neo-border bg-white hover:bg-brand-teal hover:text-white transition-all shadow-[2px_2px_0_black]"
                                        >
                                            <Edit size={16} />
                                        </Link>
                                        <button
                                            onClick={() => handleDelete(product.id)}
                                            className="p-2 neo-border bg-white hover:bg-red-500 hover:text-white transition-all shadow-[2px_2px_0_black]"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {products.length === 0 && !loading && (
                    <div className="p-20 text-center font-black text-black/20 uppercase tracking-widest italic">
                        No products found
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductList;
