import { BRANDS, LINES } from '../shapes';

const Icon = ({ name }) => {
  const brand = BRANDS[name];
  return brand ? (
    <svg viewBox="0 0 24 24" fill={brand.fill} aria-hidden="true"><path d={brand.d} /></svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" stroke="#1d1d1f" strokeWidth="2.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <path d={LINES[name]} />
    </svg>
  );
};

export const Chevron = () => (
  <svg className="ar" viewBox="0 0 12 20" aria-hidden="true">
    <path d="M2.5 3L9.5 10L2.5 17" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </svg>
);

export default Icon;
