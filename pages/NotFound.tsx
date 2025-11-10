
import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/ui/Icon';

const NotFound: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center">
      <Icon name="search-x" size={64} className="text-red-500 mb-4" />
      <h1 className="text-4xl font-bold">404 - Page Not Found</h1>
      <p className="text-slate-600 mt-2 mb-6">The page you are looking for does not exist.</p>
      <Link to="/" className="text-primary hover:underline">
        Go back to the homepage
      </Link>
    </div>
  );
};

export default NotFound;
