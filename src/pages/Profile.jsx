function Profile() {
  return (
    <div>
      <h1 className="page-title">Profile & Journey ✦</h1>
      <p className="page-subtitle">ประวัติส่วนตัว เส้นทางความชอบด้านเทคโนโลยี และการศึกษา</p>

      {/* กล่องเล่าเรื่องราว (Story) */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <h3 style={{ marginBottom: '12px', color: 'var(--primary)' }}>เส้นทางสู่สายเทคโนโลยี (My Story)</h3>
        <p style={{ marginBottom: '12px' }}>
          สวัสดีค่ะ ดิฉัน <strong>นางสาวศศิธร กาชัย (การ์ตูน)</strong> ปัจจุบันกำลังศึกษาอยู่ระดับปริญญาตรี <strong>สาขาเทคโนโลยีสารสนเทศและการสื่อสารดิจิทัล คณะวิทยาศาสตร์และเทคโนโลยี มหาวิทยาลัยเทคโนโลยีราชมงคลธัญบุรี</strong> (สำเร็จการศึกษาระดับ ปวช. สาขาเทคโนโลยีสารสนเทศ จากวิทยาลัยอาชีวศึกษาธนบุรี)
        </p>
        <p style={{ marginBottom: '12px' }}>
          จุดเริ่มต้นความสนใจด้านคอมพิวเตอร์เริ่มมาตั้งแต่ชั้นประถมศึกษาจากการได้เข้าชมรมคอมพิวเตอร์ และมีโอกาสฝึกใช้งานคอมพิวเตอร์อย่างคล่องแคล่ว จนมีแล็ปท็อปเครื่องแรกในชั้น ป.6 พอขึ้นระดับมัธยมก็ได้รับหน้าที่เป็น IT Support ประจำห้อง และเริ่มหัดเขียนโค้ดภาษาพื้นฐานด้วยตัวเองตั้งแต่ ม.3
        </p>
        <p style={{ color: 'var(--text-muted)' }}>
          ด้วยความตั้งใจที่อยากพัฒนาทักษะให้ตรงกับสายงานในอุตสาหกรรมดิจิทัลและสามารถต่อยอดสร้างรายได้ด้วยตัวเอง จึงมุ่งมั่นศึกษาต่อและฝึกฝนการพัฒนาเว็บไซต์ Front-End รวมถึงการออกแบบ UI/UX อย่างต่อเนื่องค่ะ
        </p>
      </div>

      {/* กล่องข้อมูลส่วนตัว + การศึกษาและบุคลิกภาพ */}
      <div className="grid-2">
        <div className="card">
          <h3 style={{ marginBottom: '16px', color: 'var(--primary)' }}>ข้อมูลส่วนตัว (Personal Info)</h3>
          <p style={{ marginBottom: '8px' }}><strong>ชื่อ - สกุล:</strong> นางสาวศศิธร กาชัย (การ์ตูน)</p>
          <p style={{ marginBottom: '8px' }}><strong>วันเกิด:</strong> 19 มิถุนายน 2549</p>
          <p style={{ marginBottom: '8px' }}><strong>สัญชาติ / ศาสนา:</strong> ไทย / พุทธ</p>
          <p style={{ marginBottom: '8px' }}><strong>ภูมิลำเนา:</strong> อำเภอสามพราน จังหวัดนครปฐม</p>
          <p style={{ marginBottom: '8px' }}><strong>งานอดิเรก:</strong> อัปเดตข่าวสาร IT, ศึกษาโค้ดภาษาใหม่ๆ, ดูหนัง/ซีรีส์, ฟังเพลง</p>
          <div style={{ marginTop: '16px', padding: '12px', background: 'var(--bg-soft)', borderRadius: '12px', textAlign: 'center' }}>
            <strong style={{ color: 'var(--primary)' }}>Motto:</strong> "ถ้าไม่ลองดู จะรู้ไหมว่าทำได้"
          </div>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '16px', color: 'var(--primary)' }}>การศึกษา & บุคลิกภาพ</h3>
          <div style={{ marginBottom: '16px' }}>
            <h4>ปริญญาตรี (ปัจจุบัน)</h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              สาขาเทคโนโลยีสารสนเทศและการสื่อสารดิจิทัล คณะวิทยาศาสตร์และเทคโนโลยี มหาวิทยาลัยเทคโนโลยีราชมงคลธัญบุรี
            </p>
          </div>
          <div style={{ marginBottom: '16px' }}>
            <h4>ประกาศนียบัตรวิชาชีพ (ปวช.)</h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              สาขาวิชาเทคโนโลยีสารสนเทศ วิทยาลัยอาชีวศึกษาธนบุรี
            </p>
          </div>
          <div>
            <h4>MBTI Personality: ENFJ</h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '6px' }}>
              <span className="tag">ตื่นตัว 76%</span>
              <span className="tag">มีวิสัยทัศน์ 75%</span>
              <span className="tag">ใช้อารมณ์ 54%</span>
              <span className="tag">ช่างวางแผน 53%</span>
              <span className="tag">ชอบเข้าสังคม 51%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
