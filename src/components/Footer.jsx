function Footer() {
  // ดึงปี ค.ศ. ปัจจุบันตามเวลาท้องถิ่นของอุปกรณ์ผู้เข้าชมแบบอัตโนมัติ
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="logo" style={{ color: '#ffffff' }}>
            <img 
              src="/logo.png" 
              alt="CT Logo" 
              style={{ width: '36px', height: '36px', borderRadius: '10px', objectFit: 'cover' }} 
            />
            <span>Sasitorn Kachai | Cartoon</span>
          </div>
          <p className="footer-muted">Web Developer & UI Designer</p>
        </div>

        <div>
          <h4>Quick Contact</h4>
          <p className="footer-muted">sasitorn2549t@gmail.com</p>
          <p className="footer-muted">Pathum Thani, Thailand</p>
        </div>

        <div>
          <h4>Social</h4>
          <p className="footer-muted" style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', textDecoration: 'none' }}>GitHub</a>
            <span>•</span>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', textDecoration: 'none' }}>LinkedIn</a>
            <span>•</span>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', textDecoration: 'none' }}>Instagram</a>
          </p>
        </div>
      </div>

      {/* 👇 แถบลิขสิทธิ์ด้านล่างสุด ปรับปีอัตโนมัติตามเวลาท้องถิ่น */}
      <div 
        className="container" 
        style={{ 
          borderTop: '1px solid #1f2e38', 
          marginTop: '30px', 
          paddingTop: '20px', 
          textAlign: 'center', 
          color: '#9eb0ba', 
          fontSize: '0.85rem' 
        }}
      >
        © {currentYear} Sasitorn Kachai (Cartoon). All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;
