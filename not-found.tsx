import Link from 'next/link';
import { motion } from 'framer-motion';
import { Car, ArrowLeft, Search } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-lg"
      >
        <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-orange/20 to-orange/5 flex items-center justify-center mx-auto mb-8">
          <Car className="w-12 h-12 text-orange" />
        </div>
        <h1 className="text-6xl font-bold gradient-text mb-4">404</h1>
        <h2 className="text-2xl font-bold mb-4">Page Not Found</h2>
        <p className="text-gray-text mb-8">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/" className="btn-primary justify-center">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <Link href="/cars" className="btn-outline justify-center">
            <Search className="w-4 h-4" />
            Browse Cars
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
