import { Link } from "react-router-dom";

const NotFound = () => {

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-gray-800 px-4">
      <div className="relative w-full max-w-md text-center">
        <h1 className="text-8xl font-bold text-red-600 animate-bounce">404</h1>
        <h2 className="text-3xl sm:text-4xl font-semibold mt-4">
          Oops! Page Not Found
        </h2>
        <p className="mt-2 text-gray-600">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable
        </p>

        {/* Animated illustration */}
        <div className="mt-6">
          <img
            src="https://cdn.dribbble.com/users/285475/screenshots/2083086/dribbble_1.gif"
            alt="404 Illustration"
            className="w-64 mx-auto"
          />
        </div>

        {/* Home button */}
        <Link
          to="/"
          className="mt-6 inline-block px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
        >
          Go Back Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
