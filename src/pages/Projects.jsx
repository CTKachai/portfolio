import { useState } from 'react';
import webhotel1 from '../assets/web_hotel-1.png';
import webhotel2 from '../assets/web_hotel-2.png';
import webCyberImg from '../assets/web_cyber.png';
import cyberImg from '../assets/cyber.png';
import figma from '../assets/food_order.png';
import card from '../assets/hotel_card.png';
import pizza from '../assets/ps.png';
import ibm1 from '../assets/ac1.png';
import ibm2 from '../assets/ac2.png';
import ibm3 from '../assets/ac3.png';

// คอมโพเนนต์การ์ดแต่ละใบ (รองรับทั้งรูปเดี่ยว และสไลด์เลื่อนดูหลายรูปอัตโนมัติ)
function ProjectCard({ project }) {
  const [currentImg, setCurrentImg] = useState(0);
  const images = project.images || [];
  const hasSlider = images.length > 1; // ถ้ามีมากกว่า 1 รูป ถึงจะโชว์ปุ่มสไลด์

  const prevSlide = () => {
    setCurrentImg((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentImg((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div>
        {/* ส่วนแสดงรูปภาพ (ถ้ามีรูปในลิสต์) */}
        {images.length > 0 && (
          <div style={{ position: 'relative', marginBottom: '14px', borderRadius: '12px', overflow: 'hidden', background: '#000' }}>
            <img
              src={images[currentImg]}
              alt={`${project.title} ${currentImg + 1}`}
              style={{ width: '100%', height: '210px', objectFit: 'cover', display: 'block' }}
            />

            {/* โชว์ปุ่มลูกศรซ้าย-ขวา และจุดบอกหน้า เฉพาะงานที่มีหลายรูป */}
            {hasSlider && (
              <>
                <button
                  onClick={prevSlide}
                  style={{
                    position: 'absolute', top: '50%', left: '8px', transform: 'translateY(-50%)',
                    background: 'rgba(8, 8, 8, 0.7)', color: '#fff', border: '1px solid var(--primary)',
                    borderRadius: '50%', width: '32px', height: '32px', cursor: 'pointer', display: 'grid', placeItems: 'center'
                  }}
                >
                  ❮
                </button>
                <button
                  onClick={nextSlide}
                  style={{
                    position: 'absolute', top: '50%', right: '8px', transform: 'translateY(-50%)',
                    background: 'rgba(8, 8, 8, 0.7)', color: '#fff', border: '1px solid var(--primary)',
                    borderRadius: '50%', width: '32px', height: '32px', cursor: 'pointer', display: 'grid', placeItems: 'center'
                  }}
                >
                  ❯
                </button>

                {/* จุดบอกตำแหน่งรูปด้านล่าง */}
                <div style={{ position: 'absolute', bottom: '8px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '6px' }}>
                  {images.map((_, idx) => (
                    <span
                      key={idx}
                      onClick={() => setCurrentImg(idx)}
                      style={{
                        width: '8px', height: '8px', borderRadius: '50%', cursor: 'pointer',
                        background: currentImg === idx ? 'var(--primary)' : 'rgba(255,255,255,0.5)'
                      }}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        <span style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: '600' }}>
          ✦ {project.badge}
        </span>
        <h3 style={{ margin: '6px 0 10px' }}>{project.title}</h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '14px' }}>
          {project.desc}
        </p>
      </div>

      <div>
        <div style={{ marginBottom: project.link ? '16px' : '0' }}>
          {project.tags.map((tag, index) => (
            <span key={index} className="tag">{tag}</span>
          ))}
        </div>

        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
            style={{ padding: '7px 16px', fontSize: '0.85rem' }}
          >
            {project.linkText}
          </a>
        )}
      </div>
    </div>
  );
}

function Projects() {
  const [filter, setFilter] = useState('all');

  const projectList = [
    {
      id: 1,
      title: 'The Room Hotel Official Website',
      category: 'web',
      badge: 'Internship Work 1',
      // 👇 ใส่ได้หลายรูป จะมีปุ่มเลื่อนสไลด์ให้อัตโนมัติ (เอารูปไปวางในโฟลเดอร์ public)
      images: [webhotel1, webhotel2],
      desc: 'พัฒนาเว็บไซต์อย่างเป็นทางการ (Official Website) ให้กับโรงแรม เดอะรูม ทวีวัฒนา กรุงเทพฯ ในช่วงฝึกงาน บริษัท เดอะรูม กรุ๊ป (2022) จำกัด',
      tags: ['HTML/CSS', 'JavaScript', 'Real Production'],
      link: 'https://www.theroom.co.th/',
      linkText: 'เข้าชมเว็บไซต์จริง ↗'
    },
    {
      id: 2,
      title: 'Cyber Resp Q — เว็บไซต์พัฒนาทักษะไซเบอร์',
      category: 'web',
      badge: 'Graduation Project',
      images: [cyberImg, webCyberImg], // 👈 หลายรูป = มีสไลด์
      desc: 'โครงงานจบการศึกษาที่ต่อยอดความรู้จากค่าย RPCA-UNICEF Cybersecurity Bootcamp 2023 พัฒนาเป็นเว็บให้ความรู้ด้านความปลอดภัยไซเบอร์',
      tags: ['Web Dev', 'GitHub Pages', 'Cybersecurity'],
      link: 'https://cyberrespq.github.io/education/',
      linkText: 'เปิดดูเว็บไซต์ ↗'
    },
    {
      id: 3,
      title: 'Food Delivery App UI/UX Design',
      category: 'design',
      badge: 'Mobile App UI',
      images: [figma], // 👈 ใส่รูปเดียว = โชว์นิ่งๆ ไม่มีสไลด์
      desc: 'ออกแบบหน้าจอการใช้งาน (UX/UI) แอปพลิเคชันสั่งอาหารครบวงจร ตั้งแต่หน้าเมนู ค้นหา โปรโมชัน ไปจนถึงระบบตะกร้าสินค้า ด้วย Figma',
      tags: ['Figma', 'UI/UX Design', 'Mobile Prototype'],
      link: 'https://www.figma.com/design/XoNrmf7y4sojDB129ePqB6/food-order?node-id=0-1&t=EZlI2tC9iC4tK3Sd-1',
      linkText: 'ดูงานออกแบบใน Figma ↗'
    },
    {
      id: 4,
      title: 'The Room Hotel Business Card Design',
      category: 'design',
      badge: 'Internship Work 2',
      images: [card], // 👈 ด้านหน้า + ด้านหลัง = มีสไลด์
      desc: 'ออกแบบนามบัตรองค์กรทั้งด้านหน้าและด้านหลังให้กับทางโรงแรม เดอะรูม ทวีวัฒนา โดยใช้ Canva เน้นความเรียบหรูและข้อมูลติดต่อครบถ้วน',
      tags: ['Canva', 'Branding', 'Print Design'],
      link: 'https://canva.link/x3eubwwy3swe6zi',
      linkText: 'ดูงานออกแบบ Canva ↗'
    },
    {
      id: 5,
      title: 'PIZKABRAND Promotional Poster',
      category: 'design',
      badge: 'Graphic Design',
      images: [pizza], // 👈 ใส่รูปเดียว = โชว์นิ่งๆ ไม่มีสไลด์
      desc: 'ออกแบบโปสเตอร์สื่อประชาสัมพันธ์โปรโมตสินค้า Pizza Grande ด้วยโปรแกรม Adobe Photoshop เน้นการจัดวางองค์ประกอบและโทนสีดึงดูดสายตา',
      tags: ['Adobe Photoshop', 'Graphic Design', 'Poster'],
      link: 'https://drive.google.com/file/d/1zy1L8fA84Fil65QlTWtbeRjbndlwUz5j/view?usp=sharing',
      linkText: 'ดูไฟล์โปสเตอร์เต็ม ↗'
    },
    {
      id: 6,
      title: 'P-TECH & IBM Thailand Study Visit',
      category: 'activity',
      badge: 'Activities & Mentoring',
      images: [ibm1, ibm2, ibm3], // 👈 ใส่ได้กี่รูปก็ได้ มีปุ่มเลื่อนครบ
      desc: 'เข้าร่วมโครงการ P-TECH ทัศนศึกษาดูงาน ณ บริษัท IBM สำนักงานใหญ่ ประเทศไทย และกิจกรรม Mentor พบ Mentee เรียนรู้การทำงานจริงในสายเทคโนโลยี',
      tags: ['IBM Thailand', 'P-TECH', 'Workshop'],
      link: 'https://canva.link/a6ys8a6yuspu4nh',
      linkText: 'ดูภาพกิจกรรมเต็ม ↗'
    }
  ];

  const filteredProjects = filter === 'all'
    ? projectList
    : projectList.filter((item) => item.category === filter);

  return (
    <div>
      <h1 className="page-title">Projects & Experience ✦</h1>
      <p className="page-subtitle">รวมผลงานการพัฒนาเว็บไซต์ งานออกแบบ UX/UI กราฟิก ประสบการณ์ฝึกงาน และกิจกรรมสายเทคโนโลยี</p>

      <div className="filter-group">
        <button className={`filter-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>ทั้งหมด ({projectList.length})</button>
        <button className={`filter-btn ${filter === 'web' ? 'active' : ''}`} onClick={() => setFilter('web')}>Web Development</button>
        <button className={`filter-btn ${filter === 'design' ? 'active' : ''}`} onClick={() => setFilter('design')}>UI/UX & Graphic</button>
        <button className={`filter-btn ${filter === 'activity' ? 'active' : ''}`} onClick={() => setFilter('activity')}>Activities</button>
      </div>

      <div className="grid-2">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}

export default Projects;
