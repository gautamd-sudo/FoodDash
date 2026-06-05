import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/fooddash';
const NUM_RESTAURANTS = 20;
const NUM_CATEGORIES = 100;
const NUM_MENU_ITEMS = 500;
const NUM_CUSTOMERS = 50;
const NUM_DRIVERS = 20;

const CUISINES = ['Burgers', 'Pizza', 'Sushi', 'Asian', 'Salads', 'Desserts', 'Tacos', 'Coffee', 'Indian', 'Vegan'];
const CATEGORY_NAMES = ['Appetizers', 'Mains', 'Desserts', 'Drinks', 'Sides'];

// Very simple raw mongoose schemas just to get the data inserted cleanly with ObjectIds
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  passwordHash: String,
  phone: String,
  role: String,
  status: String,
  isEmailVerified: Boolean,
}, { timestamps: true });

const restaurantSchema = new mongoose.Schema({
  name: String,
  imageUrl: String,
  rating: Number,
  tags: [String],
  etaMinutes: [Number],
  deliveryFee: Number,
  commissionRate: Number,
  address: String,
  isOpen: Boolean,
  ownerId: mongoose.Schema.Types.ObjectId,
  managers: [mongoose.Schema.Types.ObjectId],
  approvalStatus: String,
  cuisineTypes: [String],
}, { timestamps: true });

const menuCategorySchema = new mongoose.Schema({
  restaurantId: mongoose.Schema.Types.ObjectId,
  name: String,
  description: String,
  sortOrder: Number,
  isActive: Boolean,
}, { timestamps: true });

const menuItemSchema = new mongoose.Schema({
  restaurantId: mongoose.Schema.Types.ObjectId,
  name: String,
  description: String,
  price: Number,
  imageUrl: String,
  category: mongoose.Schema.Types.ObjectId,
  isAvailable: Boolean,
  preparationTimeMinutes: Number,
  variants: Array,
  addons: Array,
}, { timestamps: true });

const User = mongoose.model('UserDocument', userSchema);
const Restaurant = mongoose.model('RestaurantDocument', restaurantSchema);
const MenuCategory = mongoose.model('MenuCategoryDocument', menuCategorySchema);
const MenuItem = mongoose.model('MenuItemDocument', menuItemSchema);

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

  await User.create({
    name: 'Admin User',
    email: 'admin@fooddash.com',
    passwordHash,
    phone: '555-0000',
    role: 'ADMIN',
    status: 'ACTIVE',
    isEmailVerified: true,
  });

  console.log(`Generating ${NUM_CUSTOMERS} customers...`);
  const customers = [];
  for (let i = 1; i <= NUM_CUSTOMERS; i++) {
    customers.push({
      name: `Customer ${i}`,
      email: `customer${i}@example.com`,
      passwordHash,
      phone: `555-10${i.toString().padStart(2, '0')}`,
      role: 'CUSTOMER',
      status: 'ACTIVE',
      isEmailVerified: true,
    });
  }
  await User.insertMany(customers);

  console.log(`Generating ${NUM_DRIVERS} drivers...`);
  const drivers = [];
  for (let i = 1; i <= NUM_DRIVERS; i++) {
    drivers.push({
      name: `Driver ${i}`,
      email: `driver${i}@example.com`,
      passwordHash,
      phone: `555-20${i.toString().padStart(2, '0')}`,
      role: 'DRIVER',
      status: 'ACTIVE',
      isEmailVerified: true,
    });
  }
  await User.insertMany(drivers);

  console.log(`Generating ${NUM_RESTAURANTS} restaurants...`);
  const restaurantsToInsert = [];
  for (let i = 1; i <= NUM_RESTAURANTS; i++) {
    const owner = await User.create({
      name: `Owner ${i}`,
      email: `owner${i}@restaurant.com`,
      passwordHash,
      phone: `555-30${i.toString().padStart(2, '0')}`,
      role: 'RESTAURANT_OWNER',
      status: 'ACTIVE',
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
        price: 500 + Math.floor(Math.random() * 2000),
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
