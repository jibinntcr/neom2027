import { buildPageMetadata } from '@/lib/seo';
import SustainabilityPage from '@/app/sustainability/page';

export const metadata = buildPageMetadata({
  title: 'Responsibility & Sustainability',
  description:
    'How NEOM Panels builds responsibility and sustainable timber stewardship across material choices, calibrated manufacturing, circular off-cut handling and UN SDG 12, 9 & 15 topics.',
  path: '/responsibility'
});

export default function ResponsibilityPage() {
  return <SustainabilityPage />;
}
