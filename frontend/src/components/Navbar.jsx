import { Link } from 'react-router';

const Navbar = () => {
  return (
    <header>
      <div className="container">
        {/* Link enables client-side navigation without a full page reload. */}
        <Link to="/">
          <h1>Workout Buddy</h1>
        </Link>
      </div>
    </header>
  );
};

export default Navbar;
