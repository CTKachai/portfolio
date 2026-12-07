import toonChair from '../assets/toon2.png'; // 👈 เปลี่ยนชื่อให้ตรงกับไฟล์รูปนั่งเก้าอี้ใน src/assets

function Skills() {
  return (
    <div>
      <h1 className="page-title">Skills & Tools ✦</h1>
      <p className="page-subtitle">ภาษาโปรแกรม ทักษะการพัฒนาเว็บ และเครื่องมือที่ถนัด</p>

      {/* ส่วนบน: ซ้ายเป็นรูปนั่งเก้าอี้ / ขวาเป็นกล่อง Programming ซ้อนบนกล่อง Design */}
      <div className="contact-layout" style={{ marginBottom: '24px', alignItems: 'center' }}>
        <div className="avatar-card" style={{ height: '400px' }}>
          <img src={toonChair} alt="Sasitorn Sitting Avatar" />
        </div>

        <div className="contact-content-col">
          <div className="card">
            <h3 style={{ marginBottom: '12px', color: 'var(--primary)' }}>💻 Programming & Web Development</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '12px' }}>
              พัฒนาเว็บไซต์ส่วนหน้า (Front-End) และออกแบบให้รองรับการแสดงผลทุกขนาดหน้าจอ (Responsive Design)
            </p>
            <span className="tag">HTML5</span>
            <span className="tag">CSS3</span>
            <span className="tag">JavaScript</span>
            <span className="tag">Responsive Design</span>
            <span className="tag">Front-End Development</span>
            <span className="tag">React (Basic)</span>
          </div>

          <div className="card">
            <h3 style={{ marginBottom: '12px', color: 'var(--primary)' }}>🎨 Graphic & UI/UX Design</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '12px' }}>
              ออกแบบโครงสร้างหน้าจอเว็บไซต์ แอปพลิเคชัน และตกแต่งภาพกราฟิก
            </p>
            <span className="tag">Figma (UI/UX)</span>
            <span className="tag">Canva</span>
            <span className="tag">Adobe Photoshop</span>
          </div>
        </div>
      </div>

      {/* ส่วนล่างสุด: กล่อง Tools & Platforms กางเต็มความกว้างเหมือนเดิม */}
      <div className="card">
        <h3 style={{ marginBottom: '12px', color: 'var(--primary)' }}>🛠️ Tools & Platforms</h3>
        <ul style={{ paddingLeft: '20px', color: 'var(--text-muted)', lineHeight: '1.9' }}>
          <li><strong>GitHub:</strong> สำหรับจัดการโค้ด ทดสอบการ Deploy เว็บไซต์ และใช้งานเป็น Hosting หลักในการทำเว็บ Static</li>
          <li><strong>Glide App:</strong> สำหรับพัฒนาแอปพลิเคชันบนมือถือ (No-Code / Low-Code App)</li>
          <li><strong>VS Code:</strong> เครื่องมือหลักในการเขียนและจัดการโปรเจกต์เว็บไซต์</li>
          <li><strong>Microsoft Office:</strong> การจัดทำเอกสาร รายงาน และสื่อการนำเสนอ</li>
        </ul>
      </div>
    </div>
  );
}

export default Skills;
