import { serviceGroups, shortName } from '../service-groups';

const ServiceLinks = ({ small = false }) => (
  <div className="more-in">
    {serviceGroups.map((g) => (
      <section key={g.name}>
        {small ? <p>{g.name}</p> : <h3>{g.name}</h3>}
        <ul>
          {g.pages.map((p) => <li key={p.path}><a href={p.path}>{shortName(p)}</a></li>)}
        </ul>
      </section>
    ))}
  </div>
);

export default ServiceLinks;
