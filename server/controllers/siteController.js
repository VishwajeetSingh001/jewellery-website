import SiteSection from '../models/SiteSection.js';
import SiteSettings from '../models/SiteSettings.js';
import MetalRate from '../models/MetalRate.js';
import Category from '../models/Category.js';

export async function getPublicSiteData(_req, res) {
  try {
    const [settings, sections, rates, categories] = await Promise.all([
      SiteSettings.findOne({ singletonKey: 'default' }).lean(),
      SiteSection.find({ isVisible: true }).sort({ order: 1 }).lean(),
      MetalRate.find().lean(),
      Category.find({ isActive: true }).sort({ displayOrder: 1 }).lean(),
    ]);

    res.json({
      settings: settings || {},
      sections,
      rates,
      categories,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export async function getAdminSiteData(_req, res) {
  try {
    const [settings, sections] = await Promise.all([
      SiteSettings.findOne({ singletonKey: 'default' }).lean(),
      SiteSection.find().sort({ order: 1 }).lean(),
    ]);
    res.json({ settings: settings || {}, sections });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export async function updateSections(req, res) {
  try {
    const { sections } = req.body;
    if (!Array.isArray(sections)) {
      return res.status(400).json({ message: 'sections array is required' });
    }

    for (let i = 0; i < sections.length; i += 1) {
      const sec = sections[i];
      if (!sec._id && !sec.key) continue;
      const filter = sec._id ? { _id: sec._id } : { key: sec.key };
      await SiteSection.findOneAndUpdate(
        filter,
        {
          $set: {
            label: sec.label,
            title: sec.title,
            subtitle: sec.subtitle,
            body: sec.body,
            ctaText: sec.ctaText,
            ctaLink: sec.ctaLink,
            secondaryCtaText: sec.secondaryCtaText,
            secondaryCtaLink: sec.secondaryCtaLink,
            image: sec.image,
            secondaryImage: sec.secondaryImage,
            order: sec.order !== undefined ? Number(sec.order) : i,
            isVisible: Boolean(sec.isVisible),
            settings: sec.settings || {},
          },
        },
        { new: true }
      );
    }

    const updated = await SiteSection.find().sort({ order: 1 }).lean();
    res.json({ sections: updated, message: 'Website sections updated successfully' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
}

export async function updateSettings(req, res) {
  try {
    const settings = await SiteSettings.findOneAndUpdate(
      { singletonKey: 'default' },
      { $set: req.body },
      { new: true, upsert: true }
    );
    res.json({ settings, message: 'Store settings updated successfully' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
}
