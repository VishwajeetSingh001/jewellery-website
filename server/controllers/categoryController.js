import Category from '../models/Category.js';

const slugify = (str) =>
  String(str || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

export async function listCategories(_req, res) {
  try {
    const categories = await Category.find().sort({ displayOrder: 1 }).lean();
    res.json({ categories });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export async function createCategory(req, res) {
  try {
    const { name, slug, description, iconKey, image, displayOrder, isActive } = req.body;
    const category = await Category.create({
      name,
      slug: slug ? slugify(slug) : slugify(name),
      description,
      iconKey,
      image,
      displayOrder,
      isActive,
    });
    res.status(201).json({ category });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
}

export async function updateCategory(req, res) {
  try {
    const category = await Category.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );
    if (!category) return res.status(404).json({ message: 'Category not found' });
    res.json({ category });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
}

export async function deleteCategory(req, res) {
  try {
    const deleted = await Category.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Category not found' });
    res.json({ message: 'Category deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}
