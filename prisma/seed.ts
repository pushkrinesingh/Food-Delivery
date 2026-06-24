import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Clearing database...");
  await prisma.review.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.menuItem.deleteMany();
  await prisma.restaurant.deleteMany();
  await prisma.user.deleteMany();

  console.log("Database cleared. Starting seed...");

  // 1. Bella Italia (Italian)
  await prisma.restaurant.create({
    data: {
      name: "Bella Italia",
      slug: "bella-italia",
      address: "12 Corso Roma, Food District",
      rating: 4.8,
      cuisine: "Italian",
      coverImage: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&auto=format&fit=crop&q=80",
      deliveryTime: 25,
      isPremium: true,
      menuItems: {
        create: [
          {
            name: "Margherita Pizza",
            description: "Classic pizza with fresh mozzarella, basil, and tomato sauce.",
            price: 349,
            category: "Mains",
            isVeg: true,
            imageUrl: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&auto=format&fit=crop&q=80",
          },
          {
            name: "Truffle Mushroom Risotto",
            description: "Creamy arborio rice with wild mushrooms and truffle oil.",
            price: 499,
            category: "Mains",
            isVeg: true,
            imageUrl: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=500&auto=format&fit=crop&q=80",
          },
          {
            name: "Spaghetti Carbonara",
            description: "Traditional carbonara with crispy bacon, egg yolk, and pecorino cheese.",
            price: 429,
            category: "Mains",
            isVeg: false,
            imageUrl: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=500&auto=format&fit=crop&q=80",
          },
          {
            name: "Bruschetta Al Pomodoro",
            description: "Toasted bread topped with fresh diced tomatoes, garlic, and basil.",
            price: 199,
            category: "Starters",
            isVeg: true,
            imageUrl: "https://images.unsplash.com/photo-1572656631137-7935297eff55?w=500&auto=format&fit=crop&q=80",
          },
          {
            name: "Classic Tiramisu",
            description: "Layers of espresso-soaked ladyfingers and creamy mascarpone.",
            price: 249,
            category: "Desserts",
            isVeg: true,
            imageUrl: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&auto=format&fit=crop&q=80",
          },
          {
            name: "San Pellegrino Sparkling Water",
            description: "Refreshing Italian sparkling mineral water.",
            price: 120,
            category: "Beverages",
            isVeg: true,
            imageUrl: "https://images.unsplash.com/photo-1608885898957-a599fb1b468b?w=500&auto=format&fit=crop&q=80",
          },
        ],
      },
    },
  });

  // 2. Spice Junction (Indian)
  await prisma.restaurant.create({
    data: {
      name: "Spice Junction",
      slug: "spice-junction",
      address: "45 Royal Arch Arcade, Gourmet Street",
      rating: 4.7,
      cuisine: "Indian",
      coverImage: "https://images.unsplash.com/photo-1585938338392-50a59970d8ee?w=800&auto=format&fit=crop&q=80",
      deliveryTime: 30,
      isPremium: true,
      menuItems: {
        create: [
          {
            name: "Butter Chicken Masala",
            description: "Tender chicken pieces cooked in a rich, creamy tomato and butter sauce.",
            price: 389,
            category: "Mains",
            isVeg: false,
            imageUrl: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500&auto=format&fit=crop&q=80",
          },
          {
            name: "Paneer Tikka Masala",
            description: "Grilled paneer cubes cooked in a spiced onion-tomato gravy.",
            price: 329,
            category: "Mains",
            isVeg: true,
            imageUrl: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500&auto=format&fit=crop&q=80",
          },
          {
            name: "Garlic Naan",
            description: "Traditional leavened flatbread topped with minced garlic and butter.",
            price: 60,
            category: "Mains",
            isVeg: true,
            imageUrl: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?w=500&auto=format&fit=crop&q=80",
          },
          {
            name: "Samosa Chaat",
            description: "Crisp samosas crushed and topped with chickpeas, yogurt, chutneys, and spices.",
            price: 129,
            category: "Starters",
            isVeg: true,
            imageUrl: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?w=500&auto=format&fit=crop&q=80",
          },
          {
            name: "Gulab Jamun Duo",
            description: "Warm milk-solid dumplings soaked in a cardamom-infused sugar syrup.",
            price: 149,
            category: "Desserts",
            isVeg: true,
            imageUrl: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500&auto=format&fit=crop&q=80",
          },
          {
            name: "Mango Lassi",
            description: "A sweet, creamy blend of fresh mango pulp and rich yogurt.",
            price: 110,
            category: "Beverages",
            isVeg: true,
            imageUrl: "https://images.unsplash.com/photo-1534353436294-0dbd4bdac845?w=500&auto=format&fit=crop&q=80",
          },
        ],
      },
    },
  });

  // 3. Golden Dragon (Chinese)
  await prisma.restaurant.create({
    data: {
      name: "Golden Dragon",
      slug: "golden-dragon",
      address: "88 Lantern Way, Chinatown",
      rating: 4.5,
      cuisine: "Chinese",
      coverImage: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=800&auto=format&fit=crop&q=80",
      deliveryTime: 20,
      isPremium: false,
      menuItems: {
        create: [
          {
            name: "Veg Manchurian Dry",
            description: "Crispy veg dumplings tossed in a tangy and spicy soy sauce.",
            price: 229,
            category: "Starters",
            isVeg: true,
            imageUrl: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500&auto=format&fit=crop&q=80",
          },
          {
            name: "Chicken Hakka Noodles",
            description: "Stir-fried noodles with chicken, eggs, and crisp vegetables.",
            price: 269,
            category: "Mains",
            isVeg: false,
            imageUrl: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500&auto=format&fit=crop&q=80",
          },
          {
            name: "Schezwan Fried Rice",
            description: "Spicy wok-tossed rice flavored with fiery Schezwan sauce and vegetables.",
            price: 249,
            category: "Mains",
            isVeg: true,
            imageUrl: "https://images.unsplash.com/photo-1603133872878-696a688e7486?w=500&auto=format&fit=crop&q=80",
          },
          {
            name: "Dim Sum Veg Basket",
            description: "Steamed vegetable dumplings served with spicy chili garlic dip.",
            price: 189,
            category: "Starters",
            isVeg: true,
            imageUrl: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=500&auto=format&fit=crop&q=80",
          },
          {
            name: "Honey Crispy Noodles",
            description: "Deep-fried noodles tossed in honey and sesame, served with vanilla ice cream.",
            price: 199,
            category: "Desserts",
            isVeg: true,
            imageUrl: "https://images.unsplash.com/photo-1501443721117-37d40cc7dfc8?w=500&auto=format&fit=crop&q=80",
          },
          {
            name: "Hot Jasmine Tea",
            description: "A calming and aromatic traditional Chinese green tea.",
            price: 80,
            category: "Beverages",
            isVeg: true,
            imageUrl: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?w=500&auto=format&fit=crop&q=80",
          },
        ],
      },
    },
  });

  // 4. Burger & Co. (Fast Food)
  await prisma.restaurant.create({
    data: {
      name: "Burger & Co.",
      slug: "burger-and-co",
      address: "5 Downtown Plaza, Junction Rd",
      rating: 4.4,
      cuisine: "Fast Food",
      coverImage: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&auto=format&fit=crop&q=80",
      deliveryTime: 15,
      isPremium: false,
      menuItems: {
        create: [
          {
            name: "Classic Cheeseburger",
            description: "Grilled flame-broiled beef patty with cheddar cheese, lettuce, pickles, and signature house sauce.",
            price: 199,
            category: "Mains",
            isVeg: false,
            imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=80",
          },
          {
            name: "Spicy Veg Burger",
            description: "Crispy crumb-fried vegetable patty with spicy mayo and fresh veggies.",
            price: 169,
            category: "Mains",
            isVeg: true,
            imageUrl: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=500&auto=format&fit=crop&q=80",
          },
          {
            name: "Peri Peri Fries",
            description: "Golden fries dusted with hot and spicy peri peri seasoning.",
            price: 129,
            category: "Starters",
            isVeg: true,
            imageUrl: "https://images.unsplash.com/photo-1576107232684-1279f390859f?w=500&auto=format&fit=crop&q=80",
          },
          {
            name: "Loaded Chicken Nachos",
            description: "Tortilla chips topped with dynamic spicy chicken, warm liquid cheese, salsa, and sour cream.",
            price: 249,
            category: "Starters",
            isVeg: false,
            imageUrl: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=500&auto=format&fit=crop&q=80",
          },
          {
            name: "Chocolate Fudge Brownie Shake",
            description: "Creamy chocolate milkshake blended with chunks of rich fudge brownie.",
            price: 179,
            category: "Beverages",
            isVeg: true,
            imageUrl: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500&auto=format&fit=crop&q=80",
          },
          {
            name: "Coca-Cola",
            description: "Chilled 330ml can of Coca-Cola.",
            price: 50,
            category: "Beverages",
            isVeg: true,
            imageUrl: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=500&auto=format&fit=crop&q=80",
          },
        ],
      },
    },
  });

  // 5. The Green Bowl (Healthy)
  await prisma.restaurant.create({
    data: {
      name: "The Green Bowl",
      slug: "the-green-bowl",
      address: "14 Wellness Blvd, Green Park",
      rating: 4.6,
      cuisine: "Healthy",
      coverImage: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&auto=format&fit=crop&q=80",
      deliveryTime: 22,
      isPremium: true,
      menuItems: {
        create: [
          {
            name: "Quinoa Avocado Salad",
            description: "Fresh organic quinoa, avocado chunks, cherry tomatoes, and cucumber tossed in lemon vinaigrette.",
            price: 329,
            category: "Mains",
            isVeg: true,
            imageUrl: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500&auto=format&fit=crop&q=80",
          },
          {
            name: "High Protein Tofu Bowl",
            description: "Brown rice, grilled organic tofu, edamame, and broccoli served with peanut dressing.",
            price: 349,
            category: "Mains",
            isVeg: true,
            imageUrl: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&auto=format&fit=crop&q=80",
          },
          {
            name: "Teriyaki Chicken Salad",
            description: "Lean grilled chicken breast, fresh greens, and bell peppers in a sesame-teriyaki glaze.",
            price: 369,
            category: "Mains",
            isVeg: false,
            imageUrl: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&auto=format&fit=crop&q=80",
          },
          {
            name: "Roasted Beet Hummus",
            description: "Creamy beet-infused hummus served with warm whole wheat pita bread.",
            price: 179,
            category: "Starters",
            isVeg: true,
            imageUrl: "https://images.unsplash.com/photo-1577906096429-f73cf183222e?w=500&auto=format&fit=crop&q=80",
          },
          {
            name: "Chia Seed Pudding",
            description: "Chia seeds soaked in coconut milk, sweetened with honey, topped with mixed berries.",
            price: 229,
            category: "Desserts",
            isVeg: true,
            imageUrl: "https://images.unsplash.com/photo-1541795795328-f073b763494e?w=500&auto=format&fit=crop&q=80",
          },
          {
            name: "Green Detox Smoothie",
            description: "A refreshing blend of organic spinach, kale, green apple, cucumber, and coconut water.",
            price: 189,
            category: "Beverages",
            isVeg: true,
            imageUrl: "https://images.unsplash.com/photo-1610970881699-44a5587caa9a?w=500&auto=format&fit=crop&q=80",
          },
        ],
      },
    },
  });

  // 6. Sushi House (Asian/Japanese)
  await prisma.restaurant.create({
    data: {
      name: "Sushi House",
      slug: "sushi-house",
      address: "3A Bamboo St, East Side",
      rating: 4.9,
      cuisine: "Chinese",
      coverImage: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800&auto=format&fit=crop&q=80",
      deliveryTime: 35,
      isPremium: true,
      menuItems: {
        create: [
          {
            name: "California Roll",
            description: "Classic sushi rolls stuffed with crab stick, ripe avocado, and cucumber (8 pcs).",
            price: 549,
            category: "Mains",
            isVeg: false,
            imageUrl: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500&auto=format&fit=crop&q=80",
          },
          {
            name: "Avocado Cucumber Maki",
            description: "Delicate seaweed rice rolls with avocado and fresh cucumber (8 pcs).",
            price: 449,
            category: "Mains",
            isVeg: true,
            imageUrl: "https://images.unsplash.com/photo-1534482421-64566f976cfa?w=500&auto=format&fit=crop&q=80",
          },
          {
            name: "Edamame with Sea Salt",
            description: "Steamed young soybeans sprinkled with premium flaky sea salt.",
            price: 249,
            category: "Starters",
            isVeg: true,
            imageUrl: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=500&auto=format&fit=crop&q=80",
          },
          {
            name: "Shrimp Tempura",
            description: "Crispy, light batter-fried tiger shrimp served with dipping sauce (5 pcs).",
            price: 499,
            category: "Starters",
            isVeg: false,
            imageUrl: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=500&auto=format&fit=crop&q=80",
          },
          {
            name: "Matcha Mochi Ice Cream",
            description: "Sweet, chewy rice dough wrapped around premium green tea ice cream (3 pcs).",
            price: 299,
            category: "Desserts",
            isVeg: true,
            imageUrl: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500&auto=format&fit=crop&q=80",
          },
          {
            name: "Iced Matcha Latte",
            description: "Whisked organic Japanese matcha green tea served over cold milk and ice.",
            price: 199,
            category: "Beverages",
            isVeg: true,
            imageUrl: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=500&auto=format&fit=crop&q=80",
          },
        ],
      },
    },
  });

  // 7. La Boulangerie (Bakery/Cafe)
  await prisma.restaurant.create({
    data: {
      name: "La Boulangerie",
      slug: "la-boulangerie",
      address: "7 Croissant Lane, Old Town",
      rating: 4.6,
      cuisine: "Italian",
      coverImage: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&auto=format&fit=crop&q=80",
      deliveryTime: 18,
      isPremium: false,
      menuItems: {
        create: [
          {
            name: "Warm Chocolate Croissant",
            description: "Flaky French pastry baked with premium dark chocolate bars.",
            price: 129,
            category: "Starters",
            isVeg: true,
            imageUrl: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500&auto=format&fit=crop&q=80",
          },
          {
            name: "Blueberry Cheesecake Slice",
            description: "Rich and creamy cold set cheesecake topped with sweet wild blueberry compote.",
            price: 249,
            category: "Desserts",
            isVeg: true,
            imageUrl: "https://images.unsplash.com/photo-1524351199679-46cddf530c04?w=500&auto=format&fit=crop&q=80",
          },
          {
            name: "Red Velvet Cupcake",
            description: "Moist red velvet sponge cake topped with premium cream cheese frosting.",
            price: 99,
            category: "Desserts",
            isVeg: true,
            imageUrl: "https://images.unsplash.com/photo-1614707267537-b85acf00c4b8?w=500&auto=format&fit=crop&q=80",
          },
          {
            name: "Sourdough Ham & Cheese Panini",
            description: "Grilled sourdough bread sandwich stuffed with chicken ham and melted cheddar.",
            price: 279,
            category: "Mains",
            isVeg: false,
            imageUrl: "https://images.unsplash.com/photo-1539252554453-80ab65ce3586?w=500&auto=format&fit=crop&q=80",
          },
          {
            name: "Assorted Macaron Box (5 pcs)",
            description: "Delicate meringue-based sandwich cookies in vanilla, chocolate, and fruit flavors.",
            price: 349,
            category: "Desserts",
            isVeg: true,
            imageUrl: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=500&auto=format&fit=crop&q=80",
          },
          {
            name: "Freshly Brewed Cafe Latte",
            description: "Espresso shot with steamed velvety milk and a thin layer of foam.",
            price: 149,
            category: "Beverages",
            isVeg: true,
            imageUrl: "https://images.unsplash.com/photo-1570968915860-54d5c301fc9f?w=500&auto=format&fit=crop&q=80",
          },
        ],
      },
    },
  });

  // 8. Taco Fiesta (Mexican/Fast Food)
  await prisma.restaurant.create({
    data: {
      name: "Taco Fiesta",
      slug: "taco-fiesta",
      address: "10 Sombrero Ave, West Valley",
      rating: 4.3,
      cuisine: "Fast Food",
      coverImage: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&auto=format&fit=crop&q=80",
      deliveryTime: 25,
      isPremium: false,
      menuItems: {
        create: [
          {
            name: "Cheesy Beans Quesadilla",
            description: "Flipped tortilla loaded with refried beans, cheddar cheese, and spicy jalapenos, grilled hot.",
            price: 249,
            category: "Mains",
            isVeg: true,
            imageUrl: "https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?w=500&auto=format&fit=crop&q=80",
          },
          {
            name: "Grilled Chicken Tacos (3 pcs)",
            description: "Soft corn tortillas filled with char-grilled chicken pieces, salsa, guacamole, and cilantro.",
            price: 289,
            category: "Mains",
            isVeg: false,
            imageUrl: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=500&auto=format&fit=crop&q=80",
          },
          {
            name: "Tortilla Chips with Fresh Guac",
            description: "Crispy salted tortilla chips served with home-mashed avocado guacamole and tomato salsa.",
            price: 199,
            category: "Starters",
            isVeg: true,
            imageUrl: "https://images.unsplash.com/photo-1577906096429-f73cf183222e?w=500&auto=format&fit=crop&q=80",
          },
          {
            name: "Churros with Caramel Sauce",
            description: "Golden fried dough sticks dusted in cinnamon sugar, served with warm caramel sauce.",
            price: 179,
            category: "Desserts",
            isVeg: true,
            imageUrl: "https://images.unsplash.com/photo-1624371414361-e6e229583b44?w=500&auto=format&fit=crop&q=80",
          },
          {
            name: "Hibiscus Agua Fresca",
            description: "A traditional sweet, cold drink made from hibiscus flowers and water.",
            price: 110,
            category: "Beverages",
            isVeg: true,
            imageUrl: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=500&auto=format&fit=crop&q=80",
          },
        ],
      },
    },
  });

  console.log("Seeding finished successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
