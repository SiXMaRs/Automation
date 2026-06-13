import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const IconArrowLeft = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
  </svg>
);
const IconSave = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
    <polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>
  </svg>
);

const inputStyle = {
  width: '100%', padding: '8px 11px', marginTop: '5px',
  border: '1.5px solid #E2E8F0', borderRadius: '7px',
  boxSizing: 'border-box', fontSize: '15px', color: '#1E293B',
  background: '#fff', outline: 'none', transition: 'border-color 0.15s',
  fontFamily: 'inherit', lineHeight: '1.4',
};

const labelStyle = {
  fontSize: '13.5px', fontWeight: '600', color: '#374151', display: 'block',
};

const Divider = ({ label }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: '4px 0 2px' }}>
    <div style={{ flex: 1, height: '1px', background: '#F1F5F9' }} />
    <span style={{ fontSize: '11.5px', fontWeight: '700', color: '#94A3B8', letterSpacing: '0.07em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{label}</span>
    <div style={{ flex: 1, height: '1px', background: '#F1F5F9' }} />
  </div>
);

const FormInput = ({ label, flex, accentColor = '#4F6EF7', ...props }) => (
  <div style={{ flex: flex || 1, minWidth: 0 }}>
    <label style={labelStyle}>{label}</label>
    <input
      style={inputStyle}
      onFocus={e => e.target.style.borderColor = accentColor}
      onBlur={e => e.target.style.borderColor = '#E2E8F0'}
      {...props}
    />
  </div>
);

function DocumentForm() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    doc_number: '', doc_date: '', doc_to: '', attachment: '',
    contract_name: '', amount: '', contract_id: '', contract_date: '',
    partner_detail: '', guarantee_type: 'เงินสด', money_num: '', money_text: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('http://localhost:5000/api/generate-doc', formData);
      alert('บันทึกข้อมูลและสร้างเอกสารเรียบร้อยแล้ว');
      navigate('/');
    } catch (error) {
      alert('เกิดข้อผิดพลาดในการเชื่อมต่อเซิร์ฟเวอร์');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ width: '100%' }}>
      {/* Page header */}
      <div style={{ marginBottom: '18px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '21px', fontWeight: '700', color: '#0F172A' }}>เพิ่มเอกสารใหม่</h2>
          <p style={{ margin: '4px 0 0', color: '#64748B', fontSize: '13.5px' }}>กรอกข้อมูลให้ครบถ้วนเพื่อสร้างเอกสาร Word อัตโนมัติ</p>
        </div>
        <button
          onClick={() => navigate('/')}
          style={{
            display: 'flex', alignItems: 'center', gap: '7px',
            padding: '8px 15px', background: '#fff', color: '#475569',
            border: '1.5px solid #E2E8F0', borderRadius: '8px', cursor: 'pointer',
            fontSize: '13.5px', fontWeight: '600', transition: 'all 0.12s', whiteSpace: 'nowrap',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = '#F8FAFC'; e.currentTarget.style.borderColor = '#CBD5E1'; }}
          onMouseLeave={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.borderColor = '#E2E8F0'; }}
        >
          <IconArrowLeft /> ย้อนกลับ
        </button>
      </div>

      <form onSubmit={handleSubmit} style={{ width: '100%' }}>
        <div style={{ background: '#fff', borderRadius: '12px', border: '1px solid #E2E8F0', padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: '12px' }}>

          <Divider label="ข้อมูลเอกสาร" />

          <div style={{ display: 'flex', gap: '14px' }}>
            <FormInput label="เอกสารเลขที่" name="doc_number" value={formData.doc_number} onChange={handleChange} placeholder="เช่น 690001" required />
            <FormInput label="วันที่ในเอกสาร" name="doc_date" value={formData.doc_date} onChange={handleChange} placeholder="เช่น 9 มิถุนายน 2569" required />
            <FormInput label="เรียน — ตำแหน่ง / หน่วยงานปลายทาง" name="doc_to" value={formData.doc_to} onChange={handleChange} placeholder="เช่น ผู้อำนวยการฝ่ายบุคคล" required flex={2} />
            <FormInput label="สิ่งที่แนบมาด้วย" name="attachment" value={formData.attachment} onChange={handleChange} placeholder="เช่น สำเนาสัญญา" required />
          </div>

          <Divider label="ข้อมูลสัญญา" />

          <div style={{ display: 'flex', gap: '14px' }}>
            <FormInput label="ชื่อสัญญา / รายการจัดซื้อจัดขาย" name="contract_name" value={formData.contract_name} onChange={handleChange} placeholder="เช่น ซื้อคอมพิวเตอร์" required flex={3} />
            <FormInput label="จำนวน (เครื่อง/ชุด)" name="amount" value={formData.amount} onChange={handleChange} placeholder="เช่น 50 เครื่อง, 1หลัง" required flex={1} />
            <FormInput label="สัญญาเลขที่" name="contract_id" value={formData.contract_id} onChange={handleChange} placeholder="เช่น ม.อบ.(ทส.)02/2568" required flex={1} />
            <FormInput label="ลงวันที่ในคู่สัญญา" name="contract_date" value={formData.contract_date} onChange={handleChange} placeholder="เช่น 9 มิถุนายน 2569" required flex={1} />
          </div>

          <div>
            <label style={labelStyle}>คู่สัญญา — ชื่อหน่วยงานและที่อยู่</label>
            <textarea
              placeholder="เช่น บริษัท ทดสอบ จำกัด, 123 หมู่ 4 ตำบลทดสอบ อำเภอทดสอบ จังหวัดทดสอบ 10110"
              name="partner_detail" value={formData.partner_detail} onChange={handleChange} required
              style={{ ...inputStyle, height: '62px', resize: 'none' }}
              onFocus={e => e.target.style.borderColor = '#4F6EF7'}
              onBlur={e => e.target.style.borderColor = '#E2E8F0'}
            />
          </div>

          <Divider label="หลักประกัน" />

          <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
            <div style={{ flex: '0 0 auto' }}>
              <label style={labelStyle}>ประเภทหลักประกัน</label>
              <div style={{ display: 'flex', gap: '8px', marginTop: '5px' }}>
                {['เงินสด', 'หนังสือค้ำประกัน'].map(type => (
                  <label key={type} style={{
                    display: 'flex', alignItems: 'center', gap: '7px', cursor: 'pointer',
                    padding: '7px 14px', borderRadius: '7px', border: '1.5px solid',
                    borderColor: formData.guarantee_type === type ? '#4F6EF7' : '#E2E8F0',
                    background: formData.guarantee_type === type ? '#EFF6FF' : '#F8FAFC',
                    transition: 'all 0.12s', userSelect: 'none', whiteSpace: 'nowrap',
                  }}>
                    <input
                      type="radio" name="guarantee_type" value={type}
                      checked={formData.guarantee_type === type}
                      onChange={handleChange}
                      style={{ accentColor: '#4F6EF7', width: '14px', height: '14px' }}
                    />
                    <span style={{ fontSize: '14px', fontWeight: '600', color: formData.guarantee_type === type ? '#2563EB' : '#475569' }}>
                      {type}
                    </span>
                  </label>
                ))}
              </div>
            </div>
            <FormInput label="จำนวนเงินหลักประกัน (ตัวเลข)" name="money_num" value={formData.money_num} onChange={handleChange} placeholder="เช่น 50000" required />
            <FormInput label="จำนวนเงินหลักประกัน (ตัวอักษร)" name="money_text" value={formData.money_text} onChange={handleChange} placeholder="เช่น ห้าหมื่นบาทถ้วน" required flex={1.5} />
          </div>

          {/* Submit row */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', paddingTop: '8px', borderTop: '1px solid #F1F5F9', marginTop: '4px' }}>
            <button
              type="button" onClick={() => navigate('/')}
              style={{
                padding: '9px 22px', background: '#fff', color: '#475569',
                border: '1.5px solid #E2E8F0', borderRadius: '8px', cursor: 'pointer',
                fontSize: '14px', fontWeight: '600',
              }}
            >
              ยกเลิก
            </button>
            <button
              type="submit" disabled={loading}
              style={{
                display: 'flex', alignItems: 'center', gap: '7px',
                padding: '9px 26px', background: loading ? '#94A3B8' : '#4F6EF7',
                color: 'white', border: 'none', borderRadius: '8px',
                cursor: loading ? 'default' : 'pointer', fontSize: '14px', fontWeight: '600',
                boxShadow: loading ? 'none' : '0 2px 8px rgba(79,110,247,0.3)',
                transition: 'all 0.15s',
              }}
            >
              <IconSave /> {loading ? 'กำลังบันทึก...' : 'บันทึกและออกเอกสาร'}
            </button>
          </div>

        </div>
      </form>
    </div>
  );
}

export default DocumentForm;