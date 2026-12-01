import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  absoluteTitle: 'Track Enquiry & Document Request Status | NEOM Panels',
  description:
    'Check the live status of your NEOM Panels product enquiry, project BOQ submission, or technical datasheet request using your Reference ID.',
  path: '/track-enquiry'
});

export default function TrackEnquiryLayout({ children }) {
  return children;
}
