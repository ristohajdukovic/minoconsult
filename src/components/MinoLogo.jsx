import { SITE_NAME } from '../config/site.js';

const logoHref = `${import.meta.env.BASE_URL}images/mino-logo-optimized.svg#mino-logo`;

export default function MinoLogo({ className, decorative = false }) {
  return (
    <svg
      className={className}
      viewBox="0 0 343.55 142.81"
      fill="currentColor"
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : SITE_NAME}
      aria-hidden={decorative ? 'true' : undefined}
    >
      <use href={logoHref} />
    </svg>
  );
}
