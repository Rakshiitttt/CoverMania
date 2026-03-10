import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Save, X, Plus, Trash2, Image as ImageIcon } from 'lucide-react';
import api from '../api/axios';

const MOBILE_MODELS = [
    "iPhone 15 Pro", "iPhone 15", "iPhone 14 Pro", "iPhone 13",
    "Samsung S24 Ultra", "Samsung S23", "Pixel 8 Pro", "OnePlus 12"
];

const ProductForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEdit = Boolean(id);

    const [formData, setFormData] = useState({
        name: '',
        slug: '',
        description: '',
        shortDescription: '',
        sku: '',
        regularPrice: '',
        salePrice: '',
        stockQuantity: '0',
        categoryId: '',
        featuredImage: '',
        metaTitle: '',
        metaDescription: '',
        status: 'PUBLISHED'
    });

    const [variations, setVariations] = useState([]);
    const [images, setImages] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                if (isEdit) {
                    const res = await api.get(`/products`);
                    const all = res.data;
                    const found = all.find(p => p.id === id);
                    if (found) {
                        setFormData(found);
                        setVariations(found.variations || []);
                        setImages(found.images?.map(img => img.url) || []);
                    }
                }
            } catch (err) {
                console.error(err);
            }
        };
        fetchData();
    }, [id, isEdit]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));

        if (name === 'name' && !isEdit) {
            setFormData(prev => ({ ...prev, slug: value.toLowerCase().replace(/ /g, '-') }));
        }
    };

    const addVariation = () => {
        setVariations([...variations, {
            modelName: MOBILE_MODELS[0],
            color: '',
            material: '',
            caseType: 'Hard',
            stockQuantity: 0
        }]);
    };

    const removeVariation = (index) => {
        setVariations(variations.filter((_, i) => i !== index));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const payload = { ...formData, variations, images };
            if (isEdit) {
                await api.put(`/products/${id}`, payload);
            } else {
                await api.post('/products', payload);
            }
            navigate('/admin/products');
        } catch (err) {
            alert('Error saving product');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-10 max-w-5xl">
            <header className="flex justify-between items-center border-b-4 border-black pb-8">
                <div>
                    <h1 className="text-4xl font-black uppercase tracking-tighter">
                        {isEdit ? 'EDIT PRODUCT' : 'NEW DROP'}
                    </h1>
                    <p className="text-black/50 font-bold">Configure the next banger.</p>
                </div>
                <div className="flex gap-4">
                    <button
                        type="button"
                        onClick={() => navigate('/admin/products')}
                        className="px-6 py-3 font-black uppercase neo-border bg-white"
                    >
                        CANCEL
                    </button>
                    <button
                        type="submit"
                        className="px-8 py-3 font-black uppercase neo-border bg-brand-teal text-white shadow-[4px_4px_0_black]"
                    >
                        <Save className="inline mr-2" size={20} />
                        SAVE PRODUCT
                    </button>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                <div className="lg:col-span-2 space-y-8">
                    <section className="bg-white p-8 neo-border shadow-[8px_8px_0_black]">
                        <h2 className="text-xl font-black mb-6 uppercase italic">General Info</h2>
                        <div className="grid grid-cols-1 gap-6">
                            <div className="space-y-2">
                                <label className="block text-xs font-black uppercase">Product Name</label>
                                <input name="name" value={formData.name} onChange={handleChange} required className="w-full neo-border p-4 font-bold outline-none" />
                            </div>
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="block text-xs font-black uppercase">Slug</label>
                                    <input name="slug" value={formData.slug} onChange={handleChange} className="w-full neo-border p-4 font-bold bg-gray-50 text-black/50" readOnly />
                                </div>
                                <div className="space-y-2">
                                    <label className="block text-xs font-black uppercase">SKU</label>
                                    <input name="sku" value={formData.sku} onChange={handleChange} required className="w-full neo-border p-4 font-bold" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="block text-xs font-black uppercase">Description</label>
                                <textarea name="description" value={formData.description} onChange={handleChange} rows="4" className="w-full neo-border p-4 font-bold outline-none" />
                            </div>
                        </div>
                    </section>

                    <section className="bg-white p-8 neo-border shadow-[8px_8px_0_black]">
                        <h2 className="text-xl font-black mb-6 uppercase italic">Variations (Compatibility & Types)</h2>
                        <div className="space-y-4">
                            {variations.map((v, i) => (
                                <div key={i} className="grid grid-cols-2 md:grid-cols-5 gap-3 bg-black/5 p-4 neo-border items-end">
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-black uppercase">Model</label>
                                        <select
                                            value={v.modelName}
                                            onChange={(e) => {
                                                const v2 = [...variations];
                                                v2[i].modelName = e.target.value;
                                                setVariations(v2);
                                            }}
                                            className="w-full neo-border p-2 font-black text-xs"
                                        >
                                            {MOBILE_MODELS.map(m => <option key={m}>{m}</option>)}
                                        </select>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-black uppercase">Color</label>
                                        <input value={v.color || ''} onChange={(e) => { const v2 = [...variations]; v2[i].color = e.target.value; setVariations(v2); }} className="w-full neo-border p-2 font-black text-xs" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-black uppercase">Material</label>
                                        <input value={v.material || ''} onChange={(e) => { const v2 = [...variations]; v2[i].material = e.target.value; setVariations(v2); }} className="w-full neo-border p-2 font-black text-xs" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-black uppercase">Type</label>
                                        <select value={v.caseType || 'Hard'} onChange={(e) => { const v2 = [...variations]; v2[i].caseType = e.target.value; setVariations(v2); }} className="w-full neo-border p-2 font-black text-xs">
                                            <option>Hard</option><option>Silicone</option><option>Matte</option><option>Transparent</option>
                                        </select>
                                    </div>
                                    <div className="flex gap-2 items-end">
                                        <div className="space-y-1 flex-1">
                                            <label className="text-[10px] font-black uppercase">Qty</label>
                                            <input type="number" value={v.stockQuantity} onChange={(e) => { const v2 = [...variations]; v2[i].stockQuantity = e.target.value; setVariations(v2); }} className="w-full neo-border p-2 font-black text-xs" />
                                        </div>
                                        <button type="button" onClick={() => removeVariation(i)} className="text-red-500 mb-2">
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                            <button type="button" onClick={addVariation} className="w-full py-4 border-2 border-dashed border-black/20 hover:border-black font-black uppercase text-xs transition-all">
                                + ADD VARIATION
                            </button>
                        </div>
                    </section>
                </div>

                <div className="space-y-8">
                    <section className="bg-white p-8 neo-border shadow-[8px_8px_0_#F2618A]">
                        <h2 className="text-xl font-black mb-6 uppercase italic">Pricing</h2>
                        <div className="space-y-4">
                            <input type="number" name="regularPrice" placeholder="Reg. Price" value={formData.regularPrice} onChange={handleChange} required className="w-full neo-border p-4 font-black" />
                            <input type="number" name="salePrice" placeholder="Sale Price (Optional)" value={formData.salePrice} onChange={handleChange} className="w-full neo-border p-4 font-black text-brand-pink" />
                        </div>
                    </section>

                    <section className="bg-white p-8 neo-border shadow-[8px_8px_0_#39C8CE]">
                        <h2 className="text-xl font-black mb-6 uppercase italic">Thumbnail</h2>
                        <div className="space-y-4">
                            <div className="aspect-square neo-border bg-[#F5F5F5] flex items-center justify-center overflow-hidden">
                                {formData.featuredImage ? <img src={formData.featuredImage} alt="" className="w-full h-full object-cover" /> : <ImageIcon size={40} className="text-black/10" />}
                            </div>
                            <input placeholder="Image URL" name="featuredImage" value={formData.featuredImage} onChange={handleChange} className="w-full neo-border p-3 text-xs font-bold" />
                        </div>
                    </section>

                    <section className="bg-brand-black text-white p-8 neo-border shadow-[8px_8px_0_#FFC80A]">
                        <h2 className="text-xl font-black mb-6 uppercase italic">Publish</h2>
                        <select name="status" value={formData.status} onChange={handleChange} className="w-full bg-white text-black neo-border p-4 font-black">
                            <option value="DRAFT">DRAFT</option>
                            <option value="PUBLISHED">PUBLISHED</option>
                        </select>
                    </section>
                </div>
            </div>
        </form>
    );
};

export default ProductForm;
