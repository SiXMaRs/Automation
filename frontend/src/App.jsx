import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink, useLocation } from 'react-router-dom';
import DocumentList from './pages/DocumentList';
import DocumentForm from './pages/DocumentForm';
import DocumentEdit from './pages/DocumentEdit';

const Sidebar = () => {
  const location = useLocation();

  const navItems = [
    {
      to: '/',
      exact: true,
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
          <polyline points="14 2 14 8 20 8"/>
          <line x1="16" y1="13" x2="8" y2="13"/>
          <line x1="16" y1="17" x2="8" y2="17"/>
          <polyline points="10 9 9 9 8 9"/>
        </svg>
      ),
      label: 'รายการเอกสาร',
      sub: 'ประวัติทั้งหมดในระบบ',
    },
    {
      to: '/add',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"/>
          <line x1="12" y1="8" x2="12" y2="16"/>
          <line x1="8" y1="12" x2="16" y2="12"/>
        </svg>
      ),
      label: 'เพิ่มเอกสารใหม่',
      sub: 'สร้างรายการหลักประกัน',
    },
  ];

  return (
    <aside style={{
      width: '260px',            /* ขยายความกว้างของ Sidebar ขึ้นเป็น 260px ให้ดูเต็มตาขึ้น */
      minWidth: '260px',
      background: '#0F1C2E',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      position: 'fixed',
      top: 0,
      left: 0,
      bottom: 0,
      zIndex: 100,
      boxShadow: '4px 0 10px rgba(0,0,0,0.1)'
    }}>
      {/* Logo area */}
      <div style={{ padding: '32px 24px 24px', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '40px', height: '40px', borderRadius: '10px',
            background: 'linear-gradient(135deg, #4F6EF7, #7C3AED)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 8px rgba(79,110,247,0.3)'
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="3" width="20" height="14" rx="2"/>
              <line x1="8" y1="21" x2="16" y2="21"/>
              <line x1="12" y1="17" x2="12" y2="21"/>
            </svg>
          </div>
          <div>
            <div style={{ color: '#fff', fontWeight: '700', fontSize: '15px', letterSpacing: '0.02em' }}>DocGuarantee</div>
            <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '11.5px', marginTop: '2px' }}>ระบบออกเอกสารหลักประกัน</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ padding: '24px 14px', flex: 1 }}>
        <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: '11px', fontWeight: '700', letterSpacing: '0.12em', textTransform: 'uppercase', padding: '0 12px 12px' }}>เมนูหลัก</div>
        {navItems.map((item) => {
          const isActive = item.exact ? location.pathname === item.to : location.pathname.startsWith(item.to);
          return (
            <NavLink
              key={item.to}
              to={item.to}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                padding: '12px 14px',
                borderRadius: '10px',
                marginBottom: '6px',
                textDecoration: 'none',
                background: isActive ? 'rgba(79,110,247,0.15)' : 'transparent',
                color: isActive ? '#7C9FFF' : 'rgba(255,255,255,0.55)',
                transition: 'all 0.2s ease',
                borderLeft: isActive ? '4px solid #4F6EF7' : '4px solid transparent',
              }}
            >
              <span style={{ opacity: isActive ? 1 : 0.7, display: 'flex', alignItems: 'center' }}>{item.icon}</span>
              <div>
                <div style={{ fontSize: '14px', fontWeight: isActive ? '600' : '400', lineHeight: 1.2 }}>{item.label}</div>
                <div style={{ fontSize: '11.5px', opacity: 0.45, marginTop: '3px' }}>{item.sub}</div>
              </div>
            </NavLink>
          );
        })}
      </nav>

      {/* Footer */}
      <div style={{ padding: '20px 24px', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
        <div style={{ color: 'rgba(255,255,255,0.25)', fontSize: '11.5px', letterSpacing: '0.05em' }}>เวอร์ชัน 1.0.0</div>
      </div>
    </aside>
  );
};

function AppInner() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#F1F5F9', fontFamily: '"Inter", "Helvetica Neue", Arial, sans-serif' }}>
      {/* Sidebar ฝั่งซ้ายความกว้างใหม่ */}
      <Sidebar />
      
      {/* ส่วนแสดงเนื้อหาฝั่งขวาที่ปรับแก้แก้ปัญหายืดกว้างเกินไป */}
      <main style={{ 
        marginLeft: '260px',          /* ขยับตามความกว้างของ Sidebar ใหม่ */
        flex: 1, 
        padding: '40px', 
        minHeight: '100vh', 
        width: 'calc(100vw - 260px)', 
        boxSizing: 'border-box',
        display: 'flex',
        justifyContent: 'center'      /* จัดกึ่งกลาง Content */
      }}>
        {/* ล็อคความกว้างสูงสุดของฟอร์มและตารางไม่ให้ยืดหลุดโลกเวลาเปิดบนจอใหญ่ */}
        <div style={{ width: '100%', maxWidth: '1200px' }}>
          <Routes>
            <Route path="/" element={<DocumentList />} />
            <Route path="/add" element={<DocumentForm />} />
            <Route path="/edit" element={<DocumentEdit />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppInner />
    </Router>
  );
}

export default App;