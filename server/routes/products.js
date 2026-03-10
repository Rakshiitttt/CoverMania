import express from 'express';
import { PrismaClient } from '@prisma/client';

const router = express.Router();
const prisma = new PrismaClient();

// Get all products
router.get('/', async (req, res) => {
    try {
        const { search, category, status } = req.query;
        const products = await prisma.product.findMany({
            where: {
                AND: [
                    search ? { name: { contains: search } } : {},
                    category ? { category: { slug: category } } : {},
                    status ? { status } : {}
                ]
            },
            include: {
                category: true,
                images: true,
                variations: true
            },
            orderBy: { createdAt: 'desc' }
        });
        res.json(products);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Create product
router.post('/', async (req, res) => {
    try {
        const {
            name, slug, description, shortDescription, sku,
            regularPrice, salePrice, stockQuantity, categoryId,
            featuredImage, images, variations, metaTitle, metaDescription
        } = req.body;

        const product = await prisma.product.create({
            data: {
                name, slug, description, shortDescription, sku,
                regularPrice: parseFloat(regularPrice),
                salePrice: salePrice ? parseFloat(salePrice) : null,
                stockQuantity: parseInt(stockQuantity),
                categoryId,
                featuredImage,
                metaTitle,
                metaDescription,
                images: {
                    create: images?.map(url => ({ url })) || []
                },
                variations: {
                    create: variations?.map(v => ({
                        modelName: v.modelName,
                        color: v.color,
                        material: v.material,
                        caseType: v.caseType,
                        stockQuantity: parseInt(v.stockQuantity || 0)
                    })) || []
                }
            },
            include: {
                images: true,
                variations: true
            }
        });

        res.status(201).json(product);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Update product
router.put('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const {
            name, slug, description, shortDescription, sku,
            regularPrice, salePrice, stockQuantity, categoryId,
            featuredImage, images, variations, metaTitle, metaDescription, status
        } = req.body;

        // Delete old variations/images and recreate for simplicity in this prototype
        await prisma.productImage.deleteMany({ where: { productId: id } });
        await prisma.productVariation.deleteMany({ where: { productId: id } });

        const product = await prisma.product.update({
            where: { id },
            data: {
                name, slug, description, shortDescription, sku,
                regularPrice: parseFloat(regularPrice),
                salePrice: salePrice ? parseFloat(salePrice) : null,
                stockQuantity: parseInt(stockQuantity),
                categoryId,
                featuredImage,
                metaTitle,
                metaDescription,
                status,
                images: {
                    create: images?.map(url => ({ url })) || []
                },
                variations: {
                    create: variations?.map(v => ({
                        modelName: v.modelName,
                        color: v.color,
                        material: v.material,
                        caseType: v.caseType,
                        stockQuantity: parseInt(v.stockQuantity || 0)
                    })) || []
                }
            }
        });

        res.json(product);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Delete product
router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await prisma.product.delete({ where: { id } });
        res.json({ message: 'Product deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

export default router;
