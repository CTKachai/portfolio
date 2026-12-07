import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

function Layout() {
  return (
    <div className="app-wrapper">
      <Header />
      <main className="main-content container">
        {/* ตรงนี้คือจุดที่เนื้อหาทั้ง 5 หน้าจะสลับมาแสดง */}
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default Layout;
