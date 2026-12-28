import { MARK_ARROW, MARK_W } from '../shapes';

/** The W mark and the name. The header's copy defines the two shapes; every other one on the page points at them. */
const Logo = ({ define = false }) => (
  <a className="logo" href="/" aria-label="Wrkmatic, home">
    <svg viewBox="6 6 552 264" aria-hidden="true">
      <g fill="currentColor">
        {define ? <path id="wb" d={MARK_W} /> : <use href="#wb" />}
        {define ? <path id="wa" d={MARK_ARROW} /> : <use href="#wa" />}
      </g>
    </svg>
    Wrkmatic
  </a>
);

export default Logo;
