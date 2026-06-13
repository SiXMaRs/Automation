import sys
import json
import os
import base64
from docxtpl import DocxTemplate

def generate_docx():
    try:
        # 1. ตรวจสอบ Arguments นำเข้าจาก Node.js
        if len(sys.argv) < 2:
            print("ERROR: No input data provided")
            sys.exit(1)
            
        # 2. ถอดรหัสข้อมูลจาก Base64 กลับมาเป็น Object ของระบบ Python อย่างปลอดภัย
        base64_bytes = sys.argv[1].encode('utf-8')
        decoded_json = base64.b64decode(base64_bytes).decode('utf-8')
        input_data = json.loads(decoded_json)
        
        # 3. จัดการโครงสร้างเส้นทางระบบไฟล์ (Paths) แบบอัตโนมัติ
        base_dir = os.path.dirname(os.path.abspath(__file__))
        template_path = os.path.join(base_dir, "templates", "หนังสือตามประกันสัญญา69.docx")
        output_path = os.path.join(base_dir, "output.docx")
        
        # 4. ตรวจสอบความถูกต้องและสภาพความพร้อมของไฟล์ต้นแบบ Template
        if not os.path.exists(template_path):
            print(f"ERROR: Template file not found at {template_path}")
            sys.exit(1)
        
        # 5. เปิดโปรแกรมจัดการและเขียนแปรข้อมูลฝังลงบน Template
        doc = DocxTemplate(template_path)
        doc.render(input_data)
        
        # 6. ทำการบันทึกไฟล์ผลลัพธ์ออกไปยังที่หมายปลายทาง
        doc.save(output_path)
        print("SUCCESS")
        
    except Exception as e:
        print(f"ERROR: {str(e)}")
        sys.exit(1)

if __name__ == "__main__":
    generate_docx()