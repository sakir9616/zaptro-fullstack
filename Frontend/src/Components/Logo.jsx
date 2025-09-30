import { Link } from 'react-router-dom';

const Logo = () => {
  return (
    <Link to="/" className="flex flex-col items-center cursor-pointer select-none">
      <h1 className="text-5xl font-serif font-extrabold text-red-600 leading-none">
        Z
     </h1>
    </Link>
  );
};

export default Logo;
