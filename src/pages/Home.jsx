import { Link } from 'react-router-dom';
import toonFull from '../assets/toon1.png'; // 👈 เปลี่ยนชื่อไฟล์ให้ตรงกับรูปเต็มตัว

function Home() {
  return (
    <div>
      <section className="hero">
        <div>
          <span className="hero-badge">● IT & Digital Communication Student @RMUTT</span>
          <h1 className="hero-title">
            Hi, I'm <span style={{ color: 'var(--primary)' }}>Sasitorn Kachai (Cartoon)</span>
          </h1>
          <p className="page-subtitle">
            นักศึกษาสาขาเทคโนโลยีสารสนเทศและการสื่อสารดิจิทัล (RMUTT) & Front-End Web Developer ผู้หลงใหลในการพัฒนาเว็บไซต์ที่ทันสมัย รองรับทุกหน้าจอ และใช้งานได้จริง
          </p>
          <div className="hero-btns">
            <Link to="/projects" className="btn-primary">ดูผลงานของฉัน ↗</Link>
            <Link to="/profile" className="btn-outline">ทำความรู้จักเพิ่มเติม</Link>
          </div>
        </div>

        {/* 👇 คลีนๆ แค่นี้เลย ตัวเปลวไฟเหลวๆ จะไปโผล่ด้านหลังรูปอัตโนมัติ */}
        <div className="avatar-card">
          <img src={toonFull} alt="Sasitorn Full Avatar" />
        </div>
      </section>

      <section style={{ marginTop: '40px' }}>
        <h2 style={{ marginBottom: '20px' }}>Highlight Works ✦</h2>
        <div className="grid-3">
          <div className="card">
            <h3>Personal Portfolio</h3>
            <p className="page-subtitle" style={{ marginBottom: '10px' }}>เว็บพอร์ตโฟลิโอ 5 หน้า พัฒนาด้วย React + Vite</p>
            <span className="tag">React Basic</span>
            <span className="tag">Responsive</span>
          </div>
          <div className="card">
            <h3>Business Landing Page</h3>
            <p className="page-subtitle" style={{ marginBottom: '10px' }}>เว็บไซต์แนะนำธุรกิจ พร้อมเชื่อมต่อโฮสต์และ DNS</p>
            <span className="tag">HTML/CSS/JavaScript</span>
            <span className="tag">Hosting</span>
          </div>
          <div className="card">
            <h3>UI/UX Prototype</h3>
            <p className="page-subtitle" style={{ marginBottom: '10px' }}>ออกแบบหน้าจอแอปพลิเคชันและระบบจัดการข้อมูล</p>
            <span className="tag">Figma</span>
            <span className="tag">UI Design</span>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
