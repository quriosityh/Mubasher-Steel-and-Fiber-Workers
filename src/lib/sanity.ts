import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';
import { normalizeTelHref, normalizeWhatsAppDigits } from './whatsapp';

export type ProjectCategory =
  'gates' | 'grills-windows' | 'railings-stairs' | 'shades' | 'furniture' | 'repairs' | 'art-decor';

export interface SanityImageDimensions {
  width: number;
  height: number;
  aspectRatio: number;
}

export interface SanityImageAsset {
  _id: string;
  url: string;
  metadata?: {
    dimensions?: SanityImageDimensions;
  };
}

export interface SanityImage {
  _type?: 'image';
  alt?: string;
  hotspot?: { x: number; y: number; height: number; width: number };
  crop?: { top: number; bottom: number; left: number; right: number };
  asset?: SanityImageAsset | { _ref: string; _type: 'reference' };
}

export interface ServiceItem {
  _key?: string;
  title: string;
  slug: string;
  summary: string;
  categoryKey: ProjectCategory;
}

export interface ProcessStep {
  _key?: string;
  title: string;
  description: string;
  timelineNote?: string;
}

export interface PricingFactor {
  _key?: string;
  title: string;
  description: string;
}

export interface RawSiteSettings {
  businessName?: string;
  tagline?: string;
  phone?: string;
  whatsapp?: string;
  address?: string;
  mapsUrl?: string;
  mapsCoords?: string;
  hours?: string;
  serviceAreas?: string[];
  yearsInBusiness?: number;
  heroImage?: SanityImage;
  ownerPhoto?: SanityImage;
  workshopPhoto?: SanityImage;
  qualityPromise?: string;
  warrantyNote?: string;
  googleReviewsUrl?: string;
  services?: ServiceItem[];
  processSteps?: ProcessStep[];
  pricingFactors?: PricingFactor[];
}

export interface SiteSettings {
  businessName: string;
  tagline?: string;
  phone: string;
  whatsapp: string;
  whatsappDigits: string;
  telHref: string;
  address: string;
  mapsUrl?: string;
  mapsCoords?: string;
  hours: string;
  serviceAreas: string[];
  yearsInBusiness: number;
  heroImage: SanityImage;
  ownerPhoto?: SanityImage;
  workshopPhoto?: SanityImage;
  qualityPromise?: string;
  warrantyNote?: string;
  googleReviewsUrl?: string;
  services: ServiceItem[];
  processSteps: ProcessStep[];
  pricingFactors: PricingFactor[];
}

export interface Project {
  _id: string;
  title: string;
  category: ProjectCategory;
  area?: string;
  year?: number;
  featured: boolean;
  displayOrder?: number;
  coverImage: SanityImage;
  beforeImage?: SanityImage;
  extraImages: SanityImage[];
  note?: string;
}

export interface Testimonial {
  _id: string;
  authorLabel: string;
  area: string;
  quote: string;
  projectImage?: SanityImage;
  permissionConfirmed: boolean;
}

export interface ResponsiveImageAttrs {
  src: string;
  srcset: string;
  width: number;
  height: number;
  alt: string;
}

const SANITY_API_VERSION = '2025-01-01';
const IMAGE_WIDTHS = [400, 640, 800, 960, 1280] as const;

const IMAGE_PROJECTION = `{
  alt,
  hotspot,
  crop,
  asset->{
    _id,
    url,
    metadata {
      dimensions {
        width,
        height,
        aspectRatio
      }
    }
  }
}`;

function getEnvConfig() {
  const projectId = (
    import.meta.env.PUBLIC_SANITY_PROJECT_ID ||
    process.env.PUBLIC_SANITY_PROJECT_ID ||
    ''
  ).trim();
  const dataset = (
    import.meta.env.PUBLIC_SANITY_DATASET ||
    process.env.PUBLIC_SANITY_DATASET ||
    ''
  ).trim();

  const missing: string[] = [];
  if (!projectId) missing.push('PUBLIC_SANITY_PROJECT_ID');
  if (!dataset) missing.push('PUBLIC_SANITY_DATASET');

  if (missing.length > 0) {
    throw new Error(
      `[sanity] Build aborted: missing required environment variable(s): ${missing.join(', ')}. Set them in .env or your Cloudflare build environment.`,
    );
  }

  return { projectId, dataset };
}

function getClient() {
  const { projectId, dataset } = getEnvConfig();
  return createClient({
    projectId,
    dataset,
    apiVersion: SANITY_API_VERSION,
    useCdn: true, // Build-time read via apicdn.sanity.io
    perspective: 'published',
  });
}

function hasImageAsset(image?: SanityImage): image is SanityImage {
  if (!image?.asset) return false;
  if ('url' in image.asset && typeof image.asset.url === 'string' && image.asset.url.length > 0) {
    return true;
  }
  if (
    '_ref' in image.asset &&
    typeof image.asset._ref === 'string' &&
    image.asset._ref.length > 0
  ) {
    return true;
  }
  return false;
}

export function validateSiteSettings(raw: RawSiteSettings | null): SiteSettings {
  if (!raw) {
    throw new Error(
      '[sanity] Build aborted: siteSettings document was not found in Sanity. Publish the Site Settings singleton in Sanity Studio.',
    );
  }

  const businessName = raw.businessName?.trim();
  const phone = raw.phone?.trim();
  const whatsapp = raw.whatsapp?.trim();
  const address = raw.address?.trim();
  const hours = raw.hours?.trim();
  const heroImage = hasImageAsset(raw.heroImage) ? raw.heroImage : undefined;

  const missing: string[] = [];
  if (!businessName) missing.push('businessName');
  if (!phone) missing.push('phone');
  if (!whatsapp) missing.push('whatsapp');
  if (!address) missing.push('address');
  if (!hours) missing.push('hours');
  if (!heroImage) missing.push('heroImage');

  if (
    missing.length > 0 ||
    !businessName ||
    !phone ||
    !whatsapp ||
    !address ||
    !hours ||
    !heroImage
  ) {
    throw new Error(
      `[sanity] Build aborted: required siteSettings field(s) missing: ${missing.join(', ')}. Update Site Settings in Sanity Studio before building.`,
    );
  }

  return {
    businessName,
    tagline: raw.tagline?.trim(),
    phone,
    whatsapp,
    whatsappDigits: normalizeWhatsAppDigits(whatsapp),
    telHref: normalizeTelHref(phone),
    address,
    mapsUrl: raw.mapsUrl?.trim(),
    mapsCoords: raw.mapsCoords?.trim(),
    hours,
    serviceAreas: (raw.serviceAreas || []).filter((area) => area.trim().length > 0),
    yearsInBusiness: raw.yearsInBusiness ?? 32,
    heroImage,
    ownerPhoto: hasImageAsset(raw.ownerPhoto) ? raw.ownerPhoto : undefined,
    workshopPhoto: hasImageAsset(raw.workshopPhoto) ? raw.workshopPhoto : undefined,
    qualityPromise: raw.qualityPromise?.trim(),
    warrantyNote: raw.warrantyNote?.trim(),
    googleReviewsUrl: raw.googleReviewsUrl?.trim(),
    services: raw.services || [],
    processSteps: raw.processSteps || [],
    pricingFactors: raw.pricingFactors || [],
  };
}

let cachedSettings: Promise<SiteSettings> | undefined;
let cachedProjects: Promise<Project[]> | undefined;
let cachedTestimonials: Promise<Testimonial[]> | undefined;

export function getSiteSettings(): Promise<SiteSettings> {
  if (!cachedSettings) {
    cachedSettings = (async () => {
      const client = getClient();
      const query = `*[_type == "siteSettings"][0]{
        businessName,
        tagline,
        phone,
        whatsapp,
        address,
        mapsUrl,
        mapsCoords,
        hours,
        serviceAreas,
        yearsInBusiness,
        heroImage ${IMAGE_PROJECTION},
        ownerPhoto ${IMAGE_PROJECTION},
        workshopPhoto ${IMAGE_PROJECTION},
        qualityPromise,
        warrantyNote,
        googleReviewsUrl,
        services[]{ _key, title, slug, summary, categoryKey },
        processSteps[]{ _key, title, description, timelineNote },
        pricingFactors[]{ _key, title, description }
      }`;
      const raw = await client.fetch<RawSiteSettings | null>(query);
      return validateSiteSettings(raw);
    })();
  }
  return cachedSettings;
}

export function getProjects(): Promise<Project[]> {
  if (!cachedProjects) {
    cachedProjects = (async () => {
      const client = getClient();
      const query = `*[_type == "project"] | order(coalesce(featured, false) desc, coalesce(displayOrder, 9999) asc, coalesce(year, 0) desc, _createdAt desc){
        _id,
        title,
        category,
        area,
        year,
        featured,
        displayOrder,
        coverImage ${IMAGE_PROJECTION},
        beforeImage ${IMAGE_PROJECTION},
        extraImages[] ${IMAGE_PROJECTION},
        note
      }`;
      const rows = await client.fetch<Array<Partial<Project>>>(query);
      return (rows || [])
        .filter(
          (
            row,
          ): row is Partial<Project> & {
            _id: string;
            title: string;
            category: ProjectCategory;
            coverImage: SanityImage;
          } => Boolean(row._id && row.title && row.category && hasImageAsset(row.coverImage)),
        )
        .map((row) => ({
          _id: row._id,
          title: row.title,
          category: row.category,
          area: row.area?.trim() || undefined,
          year: row.year,
          featured: Boolean(row.featured),
          displayOrder: typeof row.displayOrder === 'number' ? row.displayOrder : undefined,
          coverImage: row.coverImage,
          beforeImage: hasImageAsset(row.beforeImage) ? row.beforeImage : undefined,
          extraImages: (row.extraImages || []).filter(hasImageAsset).slice(0, 5),
          note: row.note,
        }));
    })();
  }
  return cachedProjects;
}

export function getTestimonials(): Promise<Testimonial[]> {
  if (!cachedTestimonials) {
    cachedTestimonials = (async () => {
      const client = getClient();
      const query = `*[_type == "testimonial" && permissionConfirmed == true] | order(_createdAt desc){
        _id,
        authorLabel,
        area,
        quote,
        projectImage ${IMAGE_PROJECTION},
        permissionConfirmed
      }`;
      const rows = await client.fetch<Testimonial[]>(query);
      return (rows || []).filter(
        (item) => item.permissionConfirmed === true && item.quote && item.authorLabel,
      );
    })();
  }
  return cachedTestimonials;
}

function getImageBuilder() {
  const { projectId, dataset } = getEnvConfig();
  return createImageUrlBuilder({ projectId, dataset });
}

export function urlFor(image: SanityImage) {
  return getImageBuilder().image(image).auto('format').fit('max').quality(75);
}

/**
 * Generates responsive WebP/AVIF URL attributes preserving intrinsic dimensions (CLS = 0).
 * Pass `cropRatio` (e.g. `4 / 3`) to crop portrait phone uploads cleanly to the slot aspect ratio.
 */
export function buildImageAttrs(
  image: SanityImage,
  fallbackAlt: string,
  defaultWidth = 640,
  cropRatio?: number,
): ResponsiveImageAttrs {
  const dims =
    image.asset && 'metadata' in image.asset ? image.asset.metadata?.dimensions : undefined;
  const builder = getImageBuilder().image(image).auto('format').quality(75);

  if (cropRatio && cropRatio > 0) {
    const heightFor = (w: number) => Math.round(w / cropRatio);
    const src = builder.width(defaultWidth).height(heightFor(defaultWidth)).fit('crop').url();
    const srcset = IMAGE_WIDTHS.map(
      (w) => `${builder.width(w).height(heightFor(w)).fit('crop').url()} ${w}w`,
    ).join(', ');
    return {
      src,
      srcset,
      width: defaultWidth,
      height: heightFor(defaultWidth),
      alt: image.alt?.trim() || fallbackAlt,
    };
  }

  const intrinsicWidth = dims?.width || 1200;
  const intrinsicHeight = dims?.height || 900;
  const src = builder.width(defaultWidth).fit('max').url();
  const srcset = IMAGE_WIDTHS.map((w) => `${builder.width(w).fit('max').url()} ${w}w`).join(', ');

  return {
    src,
    srcset,
    width: intrinsicWidth,
    height: intrinsicHeight,
    alt: image.alt?.trim() || fallbackAlt,
  };
}

/**
 * Builds a cropped 1200x630 Open Graph preview image URL from Sanity CDN.
 */
export function getOgImageUrl(image?: SanityImage): string | undefined {
  if (!hasImageAsset(image)) return undefined;
  return getImageBuilder()
    .image(image)
    .width(1200)
    .height(630)
    .fit('crop')
    .auto('format')
    .quality(80)
    .url();
}
