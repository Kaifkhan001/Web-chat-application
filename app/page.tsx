import React from 'react';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-500 to-gray-600 ">
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-center py-20 px-6 md:px-12 min-h-[100vh] lg:min-h-[80vh]">
        <div className="md:w-1/2 text-center md:text-left mb-8 md:mb-0 md:pr-8">
          <h1 className="text-4xl md:text-6xl font-bold text-white/80 mb-4">
            Connect Instantly with <span className="text-indigo-600">Buzz</span>
          </h1>
          <p className="text-lg text-white/90 mb-6">
            Experience seamless web chatting with friends, family, and colleagues. Fast, secure, and fun.
          </p>
          <button className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition">
            Get Started
          </button>
        </div>
        <div className="md:w-1/2">
          <img
            src="https://images.unsplash.com/photo-1577563908411-5077b6dc7624?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            alt="People chatting online"
            className="rounded-lg shadow-lg w-full"
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-6 px-6 md:px-12">
        <div className="text-center">
          <p>&copy; 2025 Buzz. | Kaif Khan |  All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
