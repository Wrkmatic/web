export const BookButton = () => (
  <a className="with" href="/contact">
    <img src="/img/face.webp" alt="" width="192" height="192" />
    Book a call with Victor
  </a>
);

const EndCard = ({ title, children }) => (
  <section className="wrap end-card">
    <div className="card glass">
      <h2>{title}</h2>
      <p>{children}</p>
      <BookButton />
    </div>
  </section>
);

export default EndCard;
