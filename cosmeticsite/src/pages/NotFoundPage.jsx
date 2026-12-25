import { Link } from 'react-router';
import './NotFoundPage.css';

export default function NotFoundPage() {
  return (
    <section className="not-found">
      <h1 className="display-title">We could not find that page.</h1>
      <p>It may have moved. These two will get you going:</p>
      <div>
        <Link to="/" className="btn btn--dark">
          Go to home
        </Link>
        <Link to="/events" className="btn">
          Staff &amp; entertainers
        </Link>
      </div>
    </section>
  );
}
