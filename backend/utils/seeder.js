const mongoose = require('mongoose');
const Book = require('../models/Book');
const dotenv = require('dotenv');

dotenv.config();

const books = [
  // Fiction
  {
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    description: 'A global phenomenon about a shepherd boy named Santiago who travels from Spain to Egypt in search of a treasure buried near the Pyramids.',
    price: 14.99,
    category: 'Fiction',
    imageUrl: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=800&q=80',
    isFeatured: true,
    isStaffPick: false,
    rating: 4.8,
    stock: 25
  },
  {
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    description: 'The story of the mysteriously wealthy Jay Gatsby and his love for the beautiful Daisy Buchanan.',
    price: 10.99,
    category: 'Fiction',
    imageUrl: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=800&q=80',
    isFeatured: false,
    isStaffPick: true,
    rating: 4.5,
    stock: 15
  },
  {
    title: 'Where the Crawdads Sing',
    author: 'Delia Owens',
    description: 'A young woman who raised herself in the marshes of North Carolina becomes a suspect in the murder of a man who once pursued her.',
    price: 13.50,
    category: 'Fiction',
    imageUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80',
    isFeatured: true,
    isStaffPick: false,
    rating: 4.7,
    stock: 20
  },
  {
    title: 'Circe',
    author: 'Madeline Miller',
    description: 'In the house of Helios, god of the sun and mightiest of the Titans, a daughter is born.',
    price: 16.00,
    category: 'Fiction',
    imageUrl: 'https://images.unsplash.com/photo-1608031986703-9e5e5e00d498?auto=format&fit=crop&w=800&q=80',
    isFeatured: false,
    isStaffPick: true,
    rating: 4.6,
    stock: 10
  },
  {
    title: '1984',
    author: 'George Orwell',
    description: 'A dystopian novel about a totalitarian regime that uses surveillance and mind control to keep its citizens in check.',
    price: 12.00,
    category: 'Fiction',
    imageUrl: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=800&q=80',
    isFeatured: true,
    isStaffPick: false,
    rating: 4.9,
    stock: 30
  },
  {
    title: 'Small Things Like These',
    author: 'Claire Keegan',
    description: 'A beautiful, haunting novella about an Ireland that was and an Ireland that could be.',
    price: 18.00,
    category: 'Fiction',
    imageUrl: 'https://images.unsplash.com/photo-1590089415225-401ed6f9db8e?auto=format&fit=crop&w=800&q=80',
    isFeatured: false,
    isStaffPick: true,
    rating: 4.8,
    stock: 12
  },

  // Science
  {
    title: 'A Brief History of Time',
    author: 'Stephen Hawking',
    description: 'A landmark volume in science writing by one of the great minds of our time.',
    price: 15.99,
    category: 'Science',
    imageUrl: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=800&q=80',
    isFeatured: true,
    isStaffPick: true,
    rating: 4.9,
    stock: 22
  },
  {
    title: 'The Selfish Gene',
    author: 'Richard Dawkins',
    description: 'A revolutionary work on evolutionary theory focusing on the gene as the unit of selection.',
    price: 17.50,
    category: 'Science',
    imageUrl: 'https://images.unsplash.com/photo-1628595351029-c2bf17511435?auto=format&fit=crop&w=800&q=80',
    isFeatured: false,
    isStaffPick: false,
    rating: 4.4,
    stock: 18
  },
  {
    title: 'Cosmos',
    author: 'Carl Sagan',
    description: 'A journey through space and time exploring the origins of the universe and life on Earth.',
    price: 20.00,
    category: 'Science',
    imageUrl: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?auto=format&fit=crop&w=800&q=80',
    isFeatured: true,
    isStaffPick: false,
    rating: 5.0,
    stock: 14
  },
  {
    title: 'The Gene: An Intimate History',
    author: 'Siddhartha Mukherjee',
    description: 'The story of the quest to decipher the master-code of human instructions.',
    price: 22.00,
    category: 'Science',
    imageUrl: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=800&q=80',
    isFeatured: false,
    isStaffPick: true,
    rating: 4.7,
    stock: 9
  },

  // History
  {
    title: 'Sapiens',
    author: 'Yuval Noah Harari',
    description: 'A brief history of humankind, from the Stone Age to the modern era.',
    price: 21.00,
    category: 'History',
    imageUrl: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=800&q=80',
    isFeatured: true,
    isStaffPick: true,
    rating: 4.8,
    stock: 45
  },
  {
    title: 'Guns, Germs, and Steel',
    author: 'Jared Diamond',
    description: 'An exploration of why some civilizations conquered others through environmental advantages.',
    price: 19.50,
    category: 'History',
    imageUrl: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80',
    isFeatured: false,
    isStaffPick: false,
    rating: 4.5,
    stock: 32
  },
  {
    title: 'Team of Rivals',
    author: 'Doris Kearns Goodwin',
    description: 'A major work on the political genius of Abraham Lincoln and his cabinet.',
    price: 25.00,
    category: 'History',
    imageUrl: 'https://images.unsplash.com/photo-1555848962-6e79363ec58f?auto=format&fit=crop&w=800&q=80',
    isFeatured: false,
    isStaffPick: true,
    rating: 4.9,
    stock: 12
  },
  {
    title: 'The Silk Roads',
    author: 'Peter Frankopan',
    description: 'A new history of the world, following the shifting centers of power to the East.',
    price: 18.99,
    category: 'History',
    imageUrl: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80',
    isFeatured: true,
    isStaffPick: false,
    rating: 4.6,
    stock: 18
  },

  // Self-Help
  {
    title: 'Atomic Habits',
    author: 'James Clear',
    description: 'An easy and proven way to build good habits and break bad ones.',
    price: 18.50,
    category: 'Self-Help',
    imageUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80',
    isFeatured: true,
    isStaffPick: true,
    rating: 4.9,
    stock: 100
  },
  {
    title: 'Deep Work',
    author: 'Cal Newport',
    description: 'Rules for focused success in a distracted world.',
    price: 16.99,
    category: 'Self-Help',
    imageUrl: 'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?auto=format&fit=crop&w=800&q=80',
    isFeatured: false,
    isStaffPick: false,
    rating: 4.7,
    stock: 42
  },
  {
    title: 'The Subtle Art of Not Giving a F*ck',
    author: 'Mark Manson',
    description: 'A counter-intuitive approach to living a good life.',
    price: 14.00,
    category: 'Self-Help',
    imageUrl: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80',
    isFeatured: true,
    isStaffPick: false,
    rating: 4.3,
    stock: 65
  },
  {
    title: 'Thinking, Fast and Slow',
    author: 'Daniel Kahneman',
    description: 'An exploration of the two systems that drive the way we think.',
    price: 22.00,
    category: 'Self-Help',
    imageUrl: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&w=800&q=80',
    isFeatured: false,
    isStaffPick: true,
    rating: 4.6,
    stock: 28
  },

  // Technology
  {
    title: 'Clean Code',
    author: 'Robert C. Martin',
    description: 'A handbook of agile software craftsmanship.',
    price: 35.00,
    category: 'Technology',
    imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
    isFeatured: true,
    isStaffPick: true,
    rating: 4.8,
    stock: 15
  },
  {
    title: 'The Pragmatic Programmer',
    author: 'Andrew Hunt',
    description: 'Your journey to mastery, from journeyman to master.',
    price: 38.00,
    category: 'Technology',
    imageUrl: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=800&q=80',
    isFeatured: false,
    isStaffPick: true,
    rating: 4.9,
    stock: 12
  },
  {
    title: 'Life 3.0',
    author: 'Max Tegmark',
    description: 'Being human in the age of Artificial Intelligence.',
    price: 24.00,
    category: 'Technology',
    imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80',
    isFeatured: true,
    isStaffPick: false,
    rating: 4.5,
    stock: 20
  },

  // Biography
  {
    title: 'Steve Jobs',
    author: 'Walter Isaacson',
    description: 'The exclusive biography of the creative visionary who changed the world.',
    price: 20.99,
    category: 'Biography',
    imageUrl: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?auto=format&fit=crop&w=800&q=80',
    isFeatured: true,
    isStaffPick: true,
    rating: 4.7,
    stock: 35
  },
  {
    title: 'Becoming',
    author: 'Michelle Obama',
    description: 'An intimate, powerful, and inspiring memoir by the former First Lady of the United States.',
    price: 18.00,
    category: 'Biography',
    imageUrl: 'https://images.unsplash.com/photo-1589262804704-c5aa9e6def89?auto=format&fit=crop&w=800&q=80',
    isFeatured: true,
    isStaffPick: false,
    rating: 4.9,
    stock: 40
  },
  {
    title: 'Shoe Dog',
    author: 'Phil Knight',
    description: 'A memoir by the creator of Nike.',
    price: 17.00,
    category: 'Biography',
    imageUrl: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&w=800&q=80',
    isFeatured: false,
    isStaffPick: true,
    rating: 4.8,
    stock: 55
  },
  {
    title: 'Elon Musk',
    author: 'Walter Isaacson',
    description: 'The astonishingly intimate story of the world\u2019s most controversial and fascinating innovator.',
    price: 22.50,
    category: 'Biography',
    imageUrl: 'https://images.unsplash.com/photo-1516849841032-87cbac4d88f7?auto=format&fit=crop&w=800&q=80',
    isFeatured: true,
    isStaffPick: false,
    rating: 4.6,
    stock: 30
  }
];

const seedBooks = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/bookstore');
    
    await Book.deleteMany();
    console.log('Books deleted');
    
    await Book.insertMany(books);
    console.log('Books seeded');
    
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedBooks();
