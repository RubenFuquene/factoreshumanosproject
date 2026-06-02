import type { ReactNode } from 'react';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';

type MainLayoutProps = {
  children: ReactNode;
};

function MainLayout({ children }: MainLayoutProps) {
  return (
    <>
      <Navbar />
      <main className="page">{children}</main>
      <Footer />
    </>
  );
}

export default MainLayout;
