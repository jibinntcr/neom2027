import { SITE_URL } from '@/lib/seo';
import { getAllPosts } from '@/lib/posts-store';
import { LEADERSHIP_PROFILES } from '@/lib/leadership-data';
import { PRODUCT_CATALOG } from '@/lib/neom-data';

export default async function sitemap() {
  const now = new Date();
  const staticRoutes = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${SITE_URL}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE_URL}/gallery`, lastModified: now, changeFrequency: 'weekly', priority: 0.88 },
    { url: `${SITE_URL}/sustainability`, lastModified: now, changeFrequency: 'monthly', priority: 0.88 },
    { url: `${SITE_URL}/products`, lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${SITE_URL}/industries`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE_URL}/materials-intelligence`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/blog`, lastModified: now, changeFrequency: 'weekly', priority: 0.88 },
    { url: `${SITE_URL}/partnerships`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${SITE_URL}/leadership`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${SITE_URL}/brands`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${SITE_URL}/brands/starwoods`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${SITE_URL}/brands/neom-packing-plywood`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${SITE_URL}/manufacturing`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/resources`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE_URL}/track-enquiry`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/privacy`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE_URL}/terms`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 }
  ];

  const productRoutes = (PRODUCT_CATALOG || []).map((product) => ({
    url: `${SITE_URL}/products/${product.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.9
  }));

  const leaderRoutes = LEADERSHIP_PROFILES.map((leader) => ({
    url: `${SITE_URL}${leader.profileHref}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.75
  }));

  let articleRoutes = [];
  try {
    const posts = await getAllPosts();
    articleRoutes = posts.map((post) => ({
      url: `${SITE_URL}/materials-intelligence/${post.slug}`,
      lastModified: post.updatedAt ? new Date(post.updatedAt) : now,
      changeFrequency: 'monthly',
      priority: 0.8
    }));
  } catch (_) {
    articleRoutes = [];
  }

  return [...staticRoutes, ...productRoutes, ...leaderRoutes, ...articleRoutes];
}
