export default function Footer() {
  return (
    <footer className="bg-amazon text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
          <div>
            <h4 className="text-white font-semibold mb-3">Get to Know Us</h4>
            <ul className="space-y-1"><li>About</li><li>Careers</li><li>Press</li></ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Customer Service</h4>
            <ul className="space-y-1"><li>Help</li><li>Returns</li><li>Shipping</li></ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Make Money</h4>
            <ul className="space-y-1"><li>Sell Products</li><li>Affiliate</li><li>Advertise</li></ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Payment</h4>
            <ul className="space-y-1"><li>Gift Cards</li><li>Shop with Points</li><li>Reload Balance</li></ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-6 pt-4 text-center text-xs">
          © 2024 ShopZone. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
