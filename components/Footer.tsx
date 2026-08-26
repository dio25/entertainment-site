export default function Footer(){
  return (
    <footer className="mt-12 border-t border-gray-800 py-8">
      <div className="max-w-6xl mx-auto text-sm text-gray-400 px-6">
        <div className="flex justify-between">
          <div>© {new Date().getFullYear()} DioPlay</div>
          <div>Donate: <a href="https://www.paypal.com/donate" className="text-dio-gold">PayPal</a></div>
        </div>
      </div>
    </footer>
  )
}
