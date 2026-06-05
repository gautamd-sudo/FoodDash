import 'reflect-metadata';
import mongoose from 'mongoose';
import * as bcrypt from 'bcrypt';
import { UserSchema } from './modules/users/schemas/user.schema';
import { RestaurantSchema } from './modules/restaurants/schemas/restaurant.schema';
import { MenuCategorySchema } from './modules/menus/schemas/menu-category.schema';
import { MenuItemSchema } from './modules/menus/schemas/menu.schema';
import { Role, UserStatus } from '@fooddash/types/src/user';

// Constants
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/fooddash';
const NUM_RESTAURANTS = 20;
const NUM_CATEGORIES = 100; // 5 per restaurant
const NUM_MENU_ITEMS = 500; // 25 per restaurant, 5 per category
const NUM_CUSTOMERS = 50;
const NUM_DRIVERS = 20;

// Setup Mongoose Models
const User = mongoose.model('UserDocument', UserSchema);
const Restaurant = mongoose.model('RestaurantDocument', RestaurantSchema);
const MenuCategory = mongoose.model('MenuCategoryDocument', MenuCategorySchema);
const MenuItem = mongoose.model('MenuItemDocument', MenuItemSchema);

const CUISINES = ['Burgers', 'Pizza', 'Sushi', 'Asian', 'Salads', 'Desserts', 'Tacos', 'Coffee', 'Indian', 'Vegan'];
const CATEGORY_NAMES = ['Appetizers', 'Mains', 'Desserts', 'Drinks', 'Sides'];

async function seed() {
  console.log(`Connecting to MongoDB at ${MONGODB_URI}...`);
  await mongoose.connect(MONGODB_URI);
  console.log('Connected!');

  console.log('Clearing existing collections...');
  await User.deleteMany({});
  await Restaurant.deleteMany({});
  await MenuCategory.deleteMany({});
  await MenuItem.deleteMany({});
  console.log('Collections cleared.');

  const passwordHash = await bcrypt.hash('password123', 10);

  // Generate Admin
  await User.create({
    name: 'Admin User',
    email: 'admin@fooddash.com',
    passwordHash,
    phone: '555-0000',
    role: Role.ADMIN,
    status: UserStatus.ACTIVE,
    isEmailVerified: true,
  });

  // Generate Customers
  console.log(`Generating ${NUM_CUSTOMERS} customers...`);
  const customers = [];
  for (let i = 1; i <= NUM_CUSTOMERS; i++) {
    customers.push({
      name: `Customer ${i}`,
      email: `customer${i}@example.com`,
      passwordHash,
      phone: `555-10${i.toString().padStart(2, '0')}`,
      role: Role.CUSTOMER,
      status: UserStatus.ACTIVE,
      isEmailVerified: true,
    });
  }
  await User.insertMany(customers);

  // Generate Drivers
  console.log(`Generating ${NUM_DRIVERS} drivers...`);
  const drivers = [];
  for (let i = 1; i <= NUM_DRIVERS; i++) {
    drivers.push({
      name: `Driver ${i}`,
      email: `driver${i}@example.com`,
      passwordHash,
      phone: `555-20${i.toString().padStart(2, '0')}`,
      role: Role.DRIVER,
      status: UserStatus.ACTIVE,
      isEmailVerified: true,
    });
  }
  await User.insertMany(drivers);

  // Generate Restaurant Owners & Restaurants
  console.log(`Generating ${NUM_RESTAURANTS} restaurants...`);
  const restaurantsToInsert = [];
  for (let i = 1; i <= NUM_RESTAURANTS; i++) {
    const owner = await User.create({
      name: `Owner ${i}`,
      email: `owner${i}@restaurant.com`,
      passwordHash,
      phone: `555-30${i.toString().padStart(2, '0')}`,
      role: Role.RESTAURANT_OWNER,
      status: UserStatus.ACTIVE,
      isEmailVerified: true,
    });

    const cuisine = CUISINES[i % CUISINES.length];
    restaurantsToInsert.push({
      name: `Restaurant ${i} (${cuisine})`,
      imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500',
      rating: 4.0 + Math.random(),
      tags: [cuisine, 'Delivery'],
      etaMinutes: [20, 45],
      deliveryFee: 299 + (i % 3) * 100,
      commissionRate: 15,
      address: `${100 + i} Main St, City`,
      isOpen: true,
      ownerId: owner._id,
      managers: [owner._id],
      approvalStatus: 'APPROVED',
      cuisineTypes: [cuisine],
    });
  }
  const createdRestaurants = await Restaurant.insertMany(restaurantsToInsert);

  // Generate Categories & Items
  console.log(`Generating ${NUM_CATEGORIES} categories and ${NUM_MENU_ITEMS} items...`);
  const categoriesToInsert = [];
  for (const restaurant of createdRestaurants) {
    for (let c = 0; c < 5; c++) {
      categoriesToInsert.push({
        restaurantId: restaurant._id,
        name: CATEGORY_NAMES[c],
        description: `Delicious ${CATEGORY_NAMES[c]}`,
        sortOrder: c,
        isActive: true,
      });
    }
  }
  const createdCategories = await MenuCategory.insertMany(categoriesToInsert);

  const itemsToInsert = [];
  let itemCounter = 1;
  for (const category of createdCategories) {
    for (let i = 0; i < 5; i++) {
      itemsToInsert.push({
        restaurantId: category.restaurantId,
        name: `Menu Item ${itemCounter}`,
        description: `This is a highly detailed description for Menu Item ${itemCounter}.`,
        price: 500 + Math.floor(Math.random() * 2000), // Prices between $5.00 and $25.00
        imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500',
        category: category._id,
        isAvailable: true,
        preparationTimeMinutes: 15,
        variants: [
          {
            name: 'Size',
            isRequired: true,
            minSelections: 1,
            maxSelections: 1,
            options: [
              { name: 'Regular', price: 0, isAvailable: true },
              { name: 'Large', price: 200, isAvailable: true },
            ]
          }
        ],
        addons: [],
      });
      itemCounter++;
    }
  }

  // Insert items in chunks to avoid memory limits if necessary (though 500 is small)
  await MenuItem.insertMany(itemsToInsert);

  console.log('--- SEED COMPLETE ---');
  console.log(`Customers: ${NUM_CUSTOMERS}`);
  console.log(`Drivers: ${NUM_DRIVERS}`);
  console.log(`Restaurants: ${NUM_RESTAURANTS}`);
  console.log(`Categories: ${NUM_CATEGORIES}`);
  console.log(`Menu Items: ${NUM_MENU_ITEMS}`);
  
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seeding failed:', err);
  process.exit(1);
});
