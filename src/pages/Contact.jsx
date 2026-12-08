import { useState } from 'react';
import toonCoffee from '../assets/toon3.png'; // 👈 เช็กชื่อไฟล์รูปถือแก้วกาแฟใน src/assets ของคุณด้วยนะ

function Contact() {
  const [status, setStatus] = useState('');

    const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('กำลังส่งข้อความ...');

    try {
      const formData = new FormData(e.target);
      formData.append('access_key', '550c5f6c-0d00-4ef6-83bf-1490a2bf1a6f'); // 👈 ใส่ Access Key ของคุณตรงนี้
      formData.append('subject', 'ข้อความใหม่จากเว็บ Portfolio');

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });

      const data = await response.json();
      if (data.success) {
        setStatus('✓ ส่งข้อความเข้าอีเมลเรียบร้อยแล้วค่ะ!');
        e.target.reset();
      } else {
        setStatus('✕ ' + (data.message || 'ส่งไม่สำเร็จ กรุณาลองใหม่อีกครั้ง'));
      }
    } catch (err) {
      setStatus('✕ เชื่อมต่อเซิร์ฟเวอร์ไม่ได้ กรุณาลองใหม่ค่ะ');
    }
  };

  return (
    <div>
      <h1 className="page-title">Contact Me ✦</h1>
      <p className="page-subtitle">สนใจติดต่องานหรือพูดคุยแลกเปลี่ยนด้านการเขียนเว็บ ส่งข้อความหาฉันได้เลยค่ะ</p>

      <div className="contact-layout">
        {/* ฝั่งซ้าย (บนมือถือจะอยู่บนสุด): รูปอวตาร + เปลวไฟเหลวสีฟ้าเหมือนหน้า Home */}
        <div className="contact-avatar-col">
          <div className="avatar-card">
            <img src={toonCoffee} alt="Sasitorn Coffee Avatar" />
          </div>
        </div>

        {/* ฝั่งขวา (บนมือถือจะเรียงต่อด้านล่าง): ช่องทางติดต่ออยู่บน + ฟอร์มอยู่ล่าง */}
        <div className="contact-content-col">
          <div className="card">
            <h3 style={{ marginBottom: '16px' }}>ช่องทางติดต่อโดยตรง</h3>
            <p style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                </svg>
                <strong>Email:</strong> 
                <a href="mailto:sasitorn2549t@gmail.com" className="contact-link">sasitorn2549t@gmail.com</a>
            </p>

            <p style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>
                </svg>
                <strong>GitHub:</strong> 
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="contact-link">https://github.com/CTKachai</a>
            </p>

            <p style={{ marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>
              </svg>
              <strong>Location:</strong> Pathum Thani, Thailand
            </p>
          </div>

          <div className="card">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>ชื่อของคุณ</label>
                <input type="text" name="name" className="form-input" placeholder="ระบุชื่อ..." required />
              </div>
              <div className="form-group">
                <label>อีเมลติดต่อกลับ</label>
                <input type="email" name="email" className="form-input" placeholder="name@email.com" required />
              </div>
              <div className="form-group">
                <label>ข้อความ</label>
                <textarea name="message" rows="3" className="form-input" placeholder="รายละเอียดที่ต้องการติดต่อ..." required></textarea>
              </div>
              <button type="submit" className="btn-primary">ส่งข้อความ</button>
              {status && <p style={{ color: 'var(--primary)', marginTop: '12px' }}>{status}</p>}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
