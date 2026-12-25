import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-transparent text-brand-forest">
      <Navbar />
      <main id="main-content" className="flex-1 bg-transparent">
        {children}
      </main>
      <Footer />
    </div>
  );
}
