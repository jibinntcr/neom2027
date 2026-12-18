import { NextResponse } from 'next/server';
import fs from 'node:fs';
import path from 'node:path';
import { STORAGE_DIR, ensureStorageInitialized } from '@/lib/storage';
import { PRODUCT_CATALOG, STARWOOD_TIERS, FUTURE_PORTFOLIO_CATEGORIES } from '@/lib/neom-data';
import { getMongoDatabase } from '@/lib/mongodb';

export const dynamic = 'force-dynamic';

const PRODUCTS_CMS_PATH = path.join(STORAGE_DIR, 'products-cms.json');

function getDefaultCatalogState() {
  return {
    products: PRODUCT_CATALOG,
    starwoodTiers: STARWOOD_TIERS,
    futurePortfolio: FUTURE_PORTFOLIO_CATEGORIES,
    updatedAt: new Date().toISOString()
  };
}

function mergeCatalogWithCodeDefaults(savedData) {
  if (!savedData || !Array.isArray(savedData.products)) {
    return getDefaultCatalogState();
  }
  const savedById = new Map(savedData.products.map((p) => [p.id, p]));
  // Preserve code order & any newly added PRODUCT_CATALOG products, merging CMS edits for existing IDs
  const mergedProducts = PRODUCT_CATALOG.map((codeProd) => {
    const saved = savedById.get(codeProd.id);
    if (!saved) return codeProd;
    return {
      ...codeProd,
      status: saved.status || codeProd.status,
      shortDesc: saved.shortDesc || codeProd.shortDesc,
      description: saved.description || codeProd.description,
      specs: {
        ...codeProd.specs,
        ...(saved.specs || {})
      }
    };
  });
  // Keep any custom CMS-created items not in PRODUCT_CATALOG
  for (const p of savedData.products) {
    if (!PRODUCT_CATALOG.some((cp) => cp.id === p.id)) {
      mergedProducts.push(p);
    }
  }
  return {
    ...savedData,
    products: mergedProducts,
    starwoodTiers: Array.isArray(savedData.starwoodTiers) && savedData.starwoodTiers.length > 0
      ? savedData.starwoodTiers
      : STARWOOD_TIERS,
    futurePortfolio: FUTURE_PORTFOLIO_CATEGORIES
  };
}

export function readProductsCms() {
  ensureStorageInitialized();
  try {
    if (fs.existsSync(PRODUCTS_CMS_PATH)) {
      const parsed = JSON.parse(fs.readFileSync(PRODUCTS_CMS_PATH, 'utf8'));
      if (parsed && Array.isArray(parsed.products) && parsed.products.length > 0) {
        return mergeCatalogWithCodeDefaults(parsed);
      }
    }
  } catch (_) {
    // fallback
  }
  const seed = getDefaultCatalogState();
  try {
    fs.writeFileSync(PRODUCTS_CMS_PATH, JSON.stringify(seed, null, 2), { mode: 0o600 });
  } catch (_) {
    // ignore
  }
  return seed;
}

export async function GET() {
  try {
    let data = readProductsCms();
    try {
      const db = await getMongoDatabase();
      if (db) {
        const doc = await db.collection('site_catalog').findOne({ key: 'primary' }, { projection: { _id: 0 } });
        if (doc && Array.isArray(doc.products)) {
          data = mergeCatalogWithCodeDefaults(doc);
        }
      }
    } catch (_) {
      // local fallback
    }
    return NextResponse.json({ ok: true, ...data });
  } catch (_) {
    return NextResponse.json({ ok: true, ...getDefaultCatalogState() });
  }
}

export async function POST(request) {
  try {
    ensureStorageInitialized();
    const body = await request.json();
    const current = readProductsCms();

    let nextProducts = [...current.products];
    if (body.productId) {
      nextProducts = nextProducts.map((item) =>
        item.id === body.productId
          ? {
              ...item,
              ...(body.status ? { status: String(body.status).trim() } : {}),
              ...(body.shortDesc ? { shortDesc: String(body.shortDesc).trim() } : {}),
              ...(body.description ? { description: String(body.description).trim() } : {}),
              specs: {
                ...item.specs,
                ...(body.specs || {})
              }
            }
          : item
      );
    }

    const updated = {
      key: 'primary',
      products: nextProducts,
      starwoodTiers: Array.isArray(body.starwoodTiers) ? body.starwoodTiers : current.starwoodTiers,
      futurePortfolio: Array.isArray(body.futurePortfolio) ? body.futurePortfolio : current.futurePortfolio,
      updatedAt: new Date().toISOString()
    };

    fs.writeFileSync(PRODUCTS_CMS_PATH, JSON.stringify(updated, null, 2), { mode: 0o600 });

    try {
      const db = await getMongoDatabase();
      if (db) {
        await db.collection('site_catalog').updateOne({ key: 'primary' }, { $set: updated }, { upsert: true });
      }
    } catch (_) {
      // local saved
    }

    return NextResponse.json({ ok: true, ...updated });
  } catch (_) {
    return NextResponse.json({ ok: false, error: 'Unable to update product catalog.' }, { status: 500 });
  }
}
