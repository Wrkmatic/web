/** The top of every page but the home page: the five threads come down from the header and run out under the heading. */
const PageHead = ({ eyebrow, title, children }) => (
  <section className="head">
    <div className="head-lines" aria-hidden="true"><i /><i /><i /><i /><i /></div>
    <div className="wrap">
      {eyebrow}
      <h1>{title}</h1>
      <p>{children}</p>
    </div>
  </section>
);

export default PageHead;
