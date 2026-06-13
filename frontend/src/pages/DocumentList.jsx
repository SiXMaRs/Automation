import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const IconPlus = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);
const IconEdit = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);
const IconDownload = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="7 10 12 15 17 10"/>
    <line x1="12" y1="15" x2="12" y2="3"/>
  </svg>
);
const IconSearch = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);
const IconFile = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
  </svg>
);

function DocumentList() {
  const [documents, setDocuments] = useState([]);
  const [search, setSearch] = useState('');
  const [loadingId, setLoadingId] = useState(null);
  const navigate = useNavigate();

  const fetchDocuments = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/documents');
      setDocuments(response.data);
    } catch (error) {
      console.error('Error fetching documents:', error);
    }
  };

  useEffect(() => { fetchDocuments(); }, []);

  const handleDownloadDoc = async (docData) => {
    setLoadingId(docData._id);
    try {
      const response = await axios.post('http://localhost:5000/api/generate-doc', docData, { responseType: 'blob' });
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${docData.doc_number || 'document'}.docx`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      alert('เกิดข้อผิดพลาดในการสร้างไฟล์ดาวน์โหลด');
    } finally {
      setLoadingId(null);
    }
  };

  const filtered = documents.filter(doc =>
    doc.doc_number?.toLowerCase().includes(search.toLowerCase()) ||
    doc.doc_to?.toLowerCase().includes(search.toLowerCase()) ||
    doc.contract_name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      {/* Page header */}
      <div style={{ marginBottom: '28px' }}>
        <h2 style={{ margin: 0, fontSize: '22px', fontWeight: '700', color: '#0F172A' }}>รายการเอกสารหลักประกัน</h2>
        <p style={{ margin: '6px 0 0', color: '#64748B', fontSize: '14px' }}>ประวัติเอกสารค้ำประกันสัญญาทั้งหมดในระบบ</p>
      </div>

      {/* Toolbar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', gap: '16px' }}>
        <div style={{ position: 'relative', flex: 1, maxWidth: '340px' }}>
          <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94A3B8', pointerEvents: 'none' }}>
            <IconSearch />
          </span>
          <input
            type="text"
            placeholder="ค้นหาเลขที่เอกสาร, หน่วยงาน, สัญญา..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{
              width: '100%', boxSizing: 'border-box',
              padding: '10px 14px 10px 40px',
              border: '1.5px solid #E2E8F0', borderRadius: '8px',
              fontSize: '14px', color: '#1E293B', background: '#fff',
              outline: 'none', transition: 'border-color 0.15s',
            }}
            onFocus={e => e.target.style.borderColor = '#4F6EF7'}
            onBlur={e => e.target.style.borderColor = '#E2E8F0'}
          />
        </div>
        <button
          onClick={() => navigate('/add')}
          style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            padding: '10px 20px', background: '#4F6EF7', color: 'white',
            border: 'none', borderRadius: '8px', cursor: 'pointer',
            fontSize: '14px', fontWeight: '600', boxShadow: '0 2px 8px rgba(79,110,247,0.35)',
            transition: 'background 0.15s, box-shadow 0.15s', whiteSpace: 'nowrap',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = '#3B56E8'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(79,110,247,0.45)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = '#4F6EF7'; e.currentTarget.style.boxShadow = '0 2px 8px rgba(79,110,247,0.35)'; }}
        >
          <IconPlus /> เพิ่มเอกสารใหม่
        </button>
      </div>

      {/* Stats bar */}
      <div style={{ display: 'flex', gap: '16px', marginBottom: '20px' }}>
        {[
          { label: 'เอกสารทั้งหมด', value: documents.length, color: '#4F6EF7' },
          { label: 'หลักประกันเงินสด', value: documents.filter(d => d.guarantee_type === 'เงินสด').length, color: '#0EA5E9' },
          { label: 'หนังสือค้ำประกัน', value: documents.filter(d => d.guarantee_type === 'หนังสือค้ำประกัน').length, color: '#7C3AED' },
        ].map((stat) => (
          <div key={stat.label} style={{
            background: '#fff', borderRadius: '10px', padding: '16px 22px',
            border: '1px solid #E2E8F0', display: 'flex', alignItems: 'center', gap: '14px',
          }}
          >
            <div style={{
              width: '38px', height: '38px', borderRadius: '8px',
              background: `${stat.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
            >
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: stat.color }} />
            </div>
            <div>
              <div style={{ fontSize: '22px', fontWeight: '700', color: '#0F172A', lineHeight: 1.1 }}>{stat.value}</div>
              <div style={{ fontSize: '12px', color: '#94A3B8', marginTop: '2px' }}>{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Table card */}
      <div style={{ background: '#fff', borderRadius: '12px', border: '1px solid #E2E8F0', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
          <thead>
            <tr style={{ background: '#F8FAFC', borderBottom: '1.5px solid #E2E8F0' }}>
              {['เลขที่เอกสาร', 'วันที่เอกสาร', 'เรียน / หน่วยงาน', 'ชื่อสัญญา', 'ประเภทหลักประกัน', 'จำนวนเงิน (บาท)', 'จัดการ'].map(h => (
                <th key={h} style={{ padding: '13px 18px', textAlign: 'left', color: '#64748B', fontWeight: '600', fontSize: '12px', letterSpacing: '0.03em', whiteSpace: 'nowrap' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan="7" style={{ padding: '60px 20px', textAlign: 'center' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                    <IconFile />
                    <div style={{ color: '#94A3B8', fontSize: '14px', fontWeight: '500' }}>
                      {search ? 'ไม่พบเอกสารที่ตรงกับคำค้นหา' : 'ยังไม่มีเอกสารในระบบ'}
                    </div>
                    {!search && (
                      <button onClick={() => navigate('/add')} style={{ padding: '8px 18px', background: '#4F6EF7', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '13px', fontWeight: '600' }}>
                        สร้างเอกสารแรก
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ) : (
              filtered.map((doc, idx) => (
                <tr
                  key={doc._id}
                  style={{ borderBottom: idx < filtered.length - 1 ? '1px solid #F1F5F9' : 'none', transition: 'background 0.12s' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#F8FAFC'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '14px 18px' }}>
                    <span style={{ fontWeight: '700', color: '#1E293B', fontFamily: 'monospace', fontSize: '13px', background: '#F1F5F9', padding: '3px 8px', borderRadius: '5px' }}>
                      tt.{doc.doc_number}
                    </span>
                  </td>
                  <td style={{ padding: '14px 18px', color: '#475569', whiteSpace: 'nowrap' }}>{doc.doc_date || '—'}</td>
                  <td style={{ padding: '14px 18px', color: '#1E293B', maxWidth: '180px' }}>
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{doc.doc_to}</div>
                  </td>
                  <td style={{ padding: '14px 18px', color: '#475569', maxWidth: '200px' }}>
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{doc.contract_name}</div>
                  </td>
                  <td style={{ padding: '14px 18px' }}>
                    <span style={{
                      display: 'inline-block', padding: '3px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: '600',
                      background: doc.guarantee_type === 'เงินสด' ? '#EFF6FF' : '#F5F3FF',
                      color: doc.guarantee_type === 'เงินสด' ? '#2563EB' : '#7C3AED',
                    }}
                    >
                      {doc.guarantee_type || 'เงินสด'}
                    </span>
                  </td>
                  <td style={{ padding: '14px 18px', fontWeight: '700', color: '#DC2626', whiteSpace: 'nowrap' }}>
                    {doc.money_num 
                        ? Number(String(doc.money_num).replace(/,/g, '')).toLocaleString('th-TH') 
                        : '0'}
                  </td>
                  <td style={{ padding: '14px 18px' }}>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        onClick={() => navigate('/edit', { state: { doc } })}
                        style={{
                          display: 'flex', alignItems: 'center', gap: '5px',
                          padding: '6px 12px', background: '#F8FAFC', color: '#475569',
                          border: '1px solid #E2E8F0', borderRadius: '6px', cursor: 'pointer',
                          fontSize: '12px', fontWeight: '600', transition: 'all 0.12s',
                        }}
                        onMouseEnter={e => { e.currentTarget.style.background = '#EFF6FF'; e.currentTarget.style.color = '#2563EB'; e.currentTarget.style.borderColor = '#BFDBFE'; }}
                        onMouseLeave={e => { e.currentTarget.style.background = '#F8FAFC'; e.currentTarget.style.color = '#475569'; e.currentTarget.style.borderColor = '#E2E8F0'; }}
                      >
                        <IconEdit /> แก้ไข
                      </button>
                      <button
                        onClick={() => handleDownloadDoc(doc)}
                        disabled={loadingId === doc._id}
                        style={{
                          display: 'flex', alignItems: 'center', gap: '5px',
                          padding: '6px 12px', background: loadingId === doc._id ? '#F1F5F9' : '#0F172A',
                          color: loadingId === doc._id ? '#94A3B8' : '#fff',
                          border: 'none', borderRadius: '6px', cursor: loadingId === doc._id ? 'default' : 'pointer',
                          fontSize: '12px', fontWeight: '600', transition: 'background 0.12s', whiteSpace: 'nowrap',
                        }}
                        onMouseEnter={e => { if (loadingId !== doc._id) e.currentTarget.style.background = '#1E293B'; }}
                        onMouseLeave={e => { if (loadingId !== doc._id) e.currentTarget.style.background = '#0F172A'; }}
                      >
                        <IconDownload /> {loadingId === doc._id ? 'กำลังโหลด...' : 'ดาวน์โหลด'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {filtered.length > 0 && (
        <div style={{ marginTop: '12px', color: '#94A3B8', fontSize: '13px', textAlign: 'right' }}>
          แสดง {filtered.length} จาก {documents.length} รายการ
        </div>
      )}
    </div>
  );
}

export default DocumentList;