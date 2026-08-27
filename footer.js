export default function Footer() {
  return (
    <footer className="mt-20 border-t border-gray-200 bg-white">
      <div className="container-page grid grid-cols-2 gap-8 py-12 text-sm md:grid-cols-4">
        <div>
          <h4 className="mb-3 text-lg font-extrabold text-brand-600">NovaStore</h4>
          <p className="text-gray-500">Quality products, delivered fast. Built with Next.js & Express.</p>
        </div>
        <div>
          <h5 className="mb-3 font-semibold text-gray-900">Shop</h5>
          <ul className="space-y-2 text-gray-500">
            <li>All Products</li>
            <li>Featured</li>
            <li>New Arrivals</li>
          </ul>
        </div>
        <div>
          <h5 className="mb-3 font-semibold text-gray-900">Support</h5>
          <ul className="space-y-2 text-gray-500">
            <li>Contact Us</li>
            <li>Shipping Info</li>
            <li>Returns</li>
          </ul>
        </div>
        <div>
          <h5 className="mb-3 font-semibold text-gray-900">Company</h5>
          <ul className="space-y-2 text-gray-500">
            <li>About</li>
            <li>Careers</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-100 py-4 text-center text-xs text-gray-400">
        © {new Date().getFullYear()} NovaStore. All rights reserved.
      </div>
    </footer>
  );
}
