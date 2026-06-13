const express = require('express');
const cors = require('cors');
const { exec } = require('child_process');
const path = require('path');
const fs = require('fs');
const mongoose = require('mongoose');

const app = express();
app.use(cors());
app.use(express.json()); // เปิดให้รับข้อมูลแบบ JSON จากหน้าเว็บได้

// ========================================================
// 1. เชื่อมต่อไปยังฐานข้อมูล MongoDB พอร์ต 27017
// ========================================================
mongoose.connect('mongodb://localhost:27017/doc_db')
  .then(() => console.log('🍃 เชื่อมต่อฐานข้อมูล MongoDB สำเร็จ!'))
  .catch(err => console.error('❌ เชื่อมต่อฐานข้อมูลล้มเหลว:', err));

// ========================================================
// 2. กำหนดโครงสร้างการจัดเก็บข้อมูล (Schema) ลงฐานข้อมูล
// ========================================================
const DocumentSchema = new mongoose.Schema({
    doc_number: { type: String, required: true },
    doc_date: String,
    doc_to: String,
    attachment: String,
    contract_name: String,
    amount: String,
    contract_id: String,
    contract_date: String,
    partner_detail: String,
    guarantee_type: String,
    money_num: String,
    money_text: String,
    createdAt: { type: Date, default: Date.now } // บันทึกเวลาที่กดบันทึกอัตโนมัติ
});

const DocumentModel = mongoose.model('GuaranteeLetter', DocumentSchema);

// ========================================================
// 3. API สำหรับ "ดึงรายการทั้งหมด" มาแสดงผลบนตารางฝั่งหน้าบ้าน
// ========================================================
app.get('/api/documents', async (req, res) => {
    try {
        // ดึงข้อมูลทั้งหมดและเรียงลำดับจากเอกสารที่สร้างล่าสุดขึ้นก่อน (createdAt: -1)
        const docs = await DocumentModel.find().sort({ createdAt: -1 });
        res.json(docs);
    } catch (err) {
        console.error("Fetch Error:", err);
        res.status(500).json({ error: "ไม่สามารถดึงข้อมูลรายการได้" });
    }
});

// ========================================================
// 4. API สำหรับ "แก้ไขอัปเดตข้อมูล" รายการเก่าในฐานข้อมูล
// ========================================================
app.put('/api/documents/:id', async (req, res) => {
    try {
        const updatedDoc = await DocumentModel.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true } // ให้ส่งข้อมูลชุดที่อัปเดตใหม่ล่าสุดกลับไปให้หน้าบ้านเช็ค
        );
        console.log("✏️ แก้ไขข้อมูลลงฐานข้อมูลสำเร็จ ID:", req.params.id);
        res.json(updatedDoc);
    } catch (err) {
        console.error("Update Error:", err);
        res.status(500).json({ error: "ไม่สามารถอัปเดตข้อมูลได้" });
    }
});

// ========================================================
// 5. API สำหรับรับข้อมูลฟอร์มหน้าเว็บ -> บันทึกลงฐานข้อมูล -> สั่งเจนเวิด
// ========================================================
app.post('/api/generate-doc', async (req, res) => {
    const formData = req.body;

    try {
        // บันทึกข้อมูลหรืออัปเดตลง MongoDB
        if (formData._id) {
            await DocumentModel.findByIdAndUpdate(formData._id, formData);
            console.log("💾 อัปเดตข้อมูลเดิมก่อนเจนไฟล์ ID คือ:", formData._id);
        } else {
            const newDocument = new DocumentModel(formData);
            const savedData = await newDocument.save();
            console.log("💾 บันทึกข้อมูลใหม่ลงฐานข้อมูลสำเร็จ ID คือ:", savedData._id);
        }

        // แปลงข้อมูลเป็น Base64 ป้องกันปัญหาอักขระพิเศษพังบน Command Line Windows
        const jsonStr = JSON.stringify(formData);
        const base64Data = Buffer.from(jsonStr, 'utf-8').toString('base64');
        
        const scriptPath = path.join(__dirname, 'generate.py');
        const outputPath = path.join(__dirname, 'output.docx');

        // บังคับให้สภาพแวดล้อมการทำงานของ Terminal เข้าใจภาษาไทย (UTF-8)
        const env = { ...process.env, PYTHONIOENCODING: 'utf-8' };

        // เรียกรันสคริปต์ Python (รองรับคำสั่ง python เริ่มต้นบน Windows)
        exec(`python "${scriptPath}" "${base64Data}"`, { env }, (error, stdout, stderr) => {
            if (error) {
                console.error("❌ Node.js Exec Error:", error.message);
                console.error("🐍 Python Stderr ขัดข้อง:", stderr);
                
                // ตรวจสอบพฤติกรรม Error หากระบบแจ้งหาคำสั่ง python ไม่เจอ จะสลับไปใช้ py อัตโนมัติ
                if (error.message.includes("not found") || error.message.includes("is not recognized")) {
                    console.log("🔄 กำลังลองสลับไปใช้คำสั่ง 'py' สำรอง...");
                    return runPythonBackup(scriptPath, base64Data, env, outputPath, formData, res);
                }
                
                return res.status(500).json({ 
                    error: "เกิดข้อผิดพลาดในการเปิดระบบตัวจัดการ Python", 
                    details: stderr || error.message 
                });
            }

            if (stdout.includes("ERROR")) {
                console.error("❌ Python Logic Error:", stdout);
                return res.status(500).json({ error: "สคริปต์สร้างเอกสารระเบิดจากภายใน", details: stdout });
            }

            console.log("🐍 Python ประมวลผลสำเร็จ:", stdout.trim());
            sendGeneratedFile(outputPath, formData, res);
        });

    } catch (err) {
        console.error("Database Error:", err);
        res.status(500).json({ error: "เกิดข้อผิดพลาดในระบบฐานข้อมูล" });
    }
});

// ฟังก์ชันสำรองกรณีเครื่องใช้คำสั่ง 'py' หรือสตรีมพอร์ตอื่น
function runPythonBackup(scriptPath, base64Data, env, outputPath, formData, res) {
    exec(`py "${scriptPath}" "${base64Data}"`, { env }, (error, stdout, stderr) => {
        if (error || stdout.includes("ERROR")) {
            console.error("❌ Python Backup Error:", stderr || stdout || error.message);
            return res.status(500).json({ error: "ไม่สามารถเรียกใช้งานสคริปต์สร้างเอกสารได้ กรุณาติดตั้ง Python ในเครื่องให้เรียบร้อย" });
        }
        console.log("🐍 Python (Backup: py) ประมวลผลสำเร็จ:", stdout.trim());
        sendGeneratedFile(outputPath, formData, res);
    });
}

// ฟังก์ชันคัดแยกและส่งไฟล์ Word กลับไปดาวน์โหลดที่หน้าบ้าน
function sendGeneratedFile(outputPath, formData, res) {
    if (fs.existsSync(outputPath)) {
        res.download(outputPath, `${formData.doc_number || 'document'}.docx`, (err) => {
            if (err) console.error("Download Stream Error:", err);
            
            // ดาวน์โหลดเสร็จเรียบร้อยทำการทำความสะอาดดิสก์ลบไฟล์ชั่วคราวทิ้งทันที
            if (fs.existsSync(outputPath)) {
                fs.unlinkSync(outputPath);
                console.log("🧹 ลบไฟล์ชั่วคราวออกจากระบบสำเร็จ");
            }
        });
    } else {
        res.status(500).json({ error: "สคริปต์ทำงานเสร็จ แต่ไม่พบไฟล์ Word ผลลัพธ์บนเซิร์ฟเวอร์" });
    }
}

// ========================================================
// 6. เปิดการทำงานเซิร์ฟเวอร์
// ========================================================
const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 เซิร์ฟเวอร์หลังบ้านรันแล้วที่พอร์ต ${PORT}`));