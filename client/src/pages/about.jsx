function About() {
  return (
    <div className="w-full bg-gray-100 py-16 px-4">
      
      {/* Main Container */}
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-10">

        {/* Header */}
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-6">
          About Our Services
        </h1>

        <p className="text-center text-gray-600 mb-10">
          We are a modern digital platform providing high-quality products and services worldwide.
          Our goal is to deliver trust, speed, and satisfaction to our customers.
        </p>

        {/* Cards Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="p-6 bg-gray-50 rounded-xl shadow hover:shadow-md transition">
            <h2 className="text-xl font-semibold mb-2">🌍Global Brand</h2>
            <p className="text-gray-600 text-sm">
              We operate worldwide and deliver trusted services to millions of users.
            </p>
          </div>

          <div className="p-6 bg-gray-50 rounded-xl shadow hover:shadow-md transition">
            <h2 className="text-xl font-semibold mb-2">⚡ Fast Service</h2>
            <p className="text-gray-600 text-sm">
              Our system is optimized for speed and smooth user experience.
            </p>
          </div>

          <div className="p-6 bg-gray-50 rounded-xl shadow hover:shadow-md transition">
            <h2 className="text-xl font-semibold mb-2">🔒 Secure Platform</h2>
            <p className="text-gray-600 text-sm">
              Your data and privacy are fully protected with advanced security.
            </p>
          </div>

        </div>

        {/* Footer Text */}
        <div className="mt-10 text-center">
          <h3 className="text-lg font-semibold text-gray-700">
            You can buy everything here with full trust 👍
          </h3>
        </div>

      </div>
    </div>
  );
}

export default About;