

function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-700 border-t">

      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* About */}
        <div>
          <h2 className="text-2xl font-bold mb-3 text-gray-900">MyStore</h2>
          <p>
            Your one-stop shop for quality products. We offer the best prices
            and fast delivery across Pakistan.
          </p>
        </div>
        {/* Contact */}
        <div>
          <h3 className="text-xl font-semibold mb-3 text-gray-900">
            Customer Support
          </h3>
          <p>Email: support@mystore.com</p>
          <p>Phone: +92 300 1234567</p>
          <p>Lahore, Pakistan</p>
        </div>

      </div>

      {/* Bottom */}
      <div>
       MyStore. All rights reserved
      </div>
    </footer>
  );
}

export default Footer;