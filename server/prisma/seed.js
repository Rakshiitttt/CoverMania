import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
    // Create Admin
    const hashedPassword = await bcrypt.hash('admin123', 10);
    const admin = await prisma.user.upsert({
        where: { email: 'admin@covermania.com' },
        update: {},
        create: {
            email: 'admin@covermania.com',
            password: hashedPassword,
            name: 'Admin User'
        }
    });

    console.log('✅ Admin user created:', admin.email);

    // Create Categories
    const categories = [
        { name: 'Floral', slug: 'floral' },
        { name: 'Abstract', slug: 'abstract' },
        { name: 'Minimal', slug: 'minimal' },
        { name: 'Radical', slug: 'radical' }
    ];

    for (const cat of categories) {
        await prisma.category.upsert({
            where: { slug: cat.slug },
            update: {},
            create: cat
        });
    }

    console.log('✅ Categories seeded');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
