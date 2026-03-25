const Book = require('../models/Book');

// @desc    Get all books with optional search, category, and filter
// @route   GET /api/books
// @access  Public
const getBooks = async (req, res) => {
  try {
    const { search, category, featured, staff_pick, sort } = req.query;
    let query = {};

    // Search by title or author
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { author: { $regex: search, $options: 'i' } }
      ];
    }

    // Filter by category
    if (category) {
      query.category = category;
    }

    // Filter by featured
    if (featured === 'true') {
      query.isFeatured = true;
    }

    // Filter by staff pick
    if (staff_pick === 'true') {
      query.isStaffPick = true;
    }

    let result = Book.find(query);

    // Sorting
    if (sort) {
      if (sort === 'price_asc') result = result.sort('price');
      else if (sort === 'price_desc') result = result.sort('-price');
      else if (sort === 'newest') result = result.sort('-createdAt');
      else if (sort === 'rating') result = result.sort('-rating');
    } else {
      result = result.sort('-createdAt');
    }

    const books = await result;
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Get book by ID
// @route   GET /api/books/:id
// @access  Public
const getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (book) {
      res.json(book);
    } else {
      res.status(404).json({ message: 'Book not found' });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getBooks,
  getBookById
};
