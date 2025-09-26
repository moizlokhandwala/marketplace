import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seed...')

  // Create categories
  const electronics = await prisma.category.upsert({
    where: { slug: 'electronics' },
    update: {},
    create: {
      name: 'Electronics',
      slug: 'electronics',
      description: 'Electronic devices and gadgets',
      image: '/images/categories/electronics.jpg',
    },
  })

  const fashion = await prisma.category.upsert({
    where: { slug: 'fashion' },
    update: {},
    create: {
      name: 'Fashion',
      slug: 'fashion',
      description: 'Clothing and accessories',
      image: '/images/categories/fashion.jpg',
    },
  })

  const home = await prisma.category.upsert({
    where: { slug: 'home-garden' },
    update: {},
    create: {
      name: 'Home & Garden',
      slug: 'home-garden',
      description: 'Home improvement and garden supplies',
      image: '/images/categories/home.jpg',
    },
  })

  const sports = await prisma.category.upsert({
    where: { slug: 'sports' },
    update: {},
    create: {
      name: 'Sports & Outdoors',
      slug: 'sports',
      description: 'Sports equipment and outdoor gear',
      image: '/images/categories/sports.jpg',
    },
  })

  // Create brands
  const soundTech = await prisma.brand.upsert({
    where: { slug: 'soundtech' },
    update: {},
    create: {
      name: 'SoundTech',
      slug: 'soundtech',
      description: 'Premium audio equipment',
    },
  })

  const watchTech = await prisma.brand.upsert({
    where: { slug: 'watchtech' },
    update: {},
    create: {
      name: 'WatchTech',
      slug: 'watchtech',
      description: 'Smart watches and wearables',
    },
  })

  const brewMaster = await prisma.brand.upsert({
    where: { slug: 'brewmaster' },
    update: {},
    create: {
      name: 'BrewMaster',
      slug: 'brewmaster',
      description: 'Coffee and brewing equipment',
    },
  })

  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 12)
  
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@marketplace.com' },
    update: {},
    create: {
      email: 'admin@marketplace.com',
      username: 'admin',
      firstName: 'Admin',
      lastName: 'User',
      password: hashedPassword,
      role: 'ADMIN',
      emailVerified: new Date(),
    },
  })

  // Create seller user
  const sellerPassword = await bcrypt.hash('seller123', 12)
  
  const sellerUser = await prisma.user.upsert({
    where: { email: 'seller@marketplace.com' },
    update: {},
    create: {
      email: 'seller@marketplace.com',
      username: 'seller',
      firstName: 'John',
      lastName: 'Seller',
      password: sellerPassword,
      role: 'SELLER',
      emailVerified: new Date(),
    },
  })

  // Create seller profile
  await prisma.sellerProfile.upsert({
    where: { userId: sellerUser.id },
    update: {},
    create: {
      userId: sellerUser.id,
      businessName: 'Tech Store',
      description: 'Premium electronics and gadgets',
      isVerified: true,
      verifiedAt: new Date(),
    },
  })

  // Create sample products
  const products = [
    {
      name: 'Wireless Bluetooth Headphones',
      slug: 'wireless-bluetooth-headphones',
      description: 'Premium wireless headphones with noise cancellation and 30-hour battery life.',
      shortDescription: 'Premium wireless headphones with noise cancellation.',
      price: 299.99,
      originalPrice: 399.99,
      stock: 50,
      categoryId: electronics.id,
      brandId: soundTech.id,
      sellerId: sellerUser.id,
      isFeatured: true,
      images: [
        '/images/products/headphones-1.jpg',
        '/images/products/headphones-2.jpg',
        '/images/products/headphones-3.jpg',
      ],
    },
    {
      name: 'Smart Fitness Watch',
      slug: 'smart-fitness-watch',
      description: 'Advanced fitness tracking with heart rate monitor, GPS, and 7-day battery life.',
      shortDescription: 'Advanced fitness tracking with heart rate monitor.',
      price: 249.99,
      stock: 30,
      categoryId: electronics.id,
      brandId: watchTech.id,
      sellerId: sellerUser.id,
      isFeatured: true,
      images: [
        '/images/products/watch-1.jpg',
        '/images/products/watch-2.jpg',
      ],
    },
    {
      name: 'Professional Coffee Machine',
      slug: 'professional-coffee-machine',
      description: 'Barista-quality espresso machine with built-in grinder and milk frother.',
      shortDescription: 'Barista-quality espresso machine with built-in grinder.',
      price: 899.99,
      originalPrice: 1199.99,
      stock: 15,
      categoryId: home.id,
      brandId: brewMaster.id,
      sellerId: sellerUser.id,
      images: [
        '/images/products/coffee-machine-1.jpg',
        '/images/products/coffee-machine-2.jpg',
      ],
    },
  ]

  for (const productData of products) {
    const { images, ...productInfo } = productData
    
    const product = await prisma.product.upsert({
      where: { slug: productInfo.slug },
      update: {},
      create: {
        ...productInfo,
        price: productInfo.price,
        originalPrice: productInfo.originalPrice || null,
      },
    })

    // Add product images
    for (let i = 0; i < images.length; i++) {
      await prisma.productImage.upsert({
        where: { 
          id: `${product.id}-image-${i}` 
        },
        update: {},
        create: {
          id: `${product.id}-image-${i}`,
          url: images[i],
          alt: `${product.name} - Image ${i + 1}`,
          position: i,
          productId: product.id,
        },
      })
    }
  }

  console.log('✅ Database seeded successfully!')
  console.log('👤 Admin user: admin@marketplace.com / admin123')
  console.log('🏪 Seller user: seller@marketplace.com / seller123')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
