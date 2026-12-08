// The real TBIC logo (includes the Registered Charity badge).
// Decorative by default: put the organisation's name in the surrounding link or heading.
import { assetUrl } from '@/lib/assetUrl';
import './Logo.css';

export default function Logo({ size = 'md', alt = '' }) {
  return <img src={assetUrl('/images/tbic-logo.png')} alt={alt} className={`tbic-logo tbic-logo-${size}`} />;
}
