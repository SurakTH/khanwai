# แผนพัฒนาและเกณฑ์ตรวจรับ

การติดตั้งบนเซิร์ฟเวอร์: เพิ่ม .env.example ครบ 8 ตัวแปรของ Compose พร้อมคำอธิบาย ปรับ README/คู่มือ Docker ให้คัดลอกโดยไม่ทับ .env เดิม ตรวจ config ค่าเริ่มต้นและ server/HTTPS ผ่าน ไม่มีการเปลี่ยนตัวแอพหรือค่าจริงของเครื่อง

0.8.6: ผู้ใช้ขอคืนแบบก่อนเพิ่มช่องการอ่าน ใช้ shelf.css/shelf-view.js จาก 0.8.3 โดยตรง ตัวกรองการอ่านกลับอยู่ในปุ่มกรอง แถวเครื่องมือเดิมทั้งคอม/มือถือ สถานะและข้อมูลไม่เปลี่ยน Browser ส่วนที่กระทบ 26 กรณีผ่าน พร้อม preview หลายขนาด หลักฐานใน docs/development/history/releases.md

0.8.5: ปรับแถวเครื่องมือทั้งมือถือและคอมตามคำขอด้านความสวย/กลมกลืน ใช้คู่การอ่านกับเรียงที่ตรงแนวหนังสือในจอเล็ก บรรทัดเดียวเรียบบนคอม ตรวจภาพจริงและ geometry หลายความกว้างโดยคงกรอบปกเดิม รายละเอียด docs/development/history/shelf-redesign.md browser ส่วนที่กระทบ 48 กรณีและ preview geometry ผ่าน ผลตรวจรับใน docs/development/history/releases.md

0.8.4: ย้ายตัวกรองการอ่านมาเป็นช่องเลือกด้านขวาของแถวสถานะ เลือกทั้งหมดหรือ 4 สถานะโดยไม่เปิดแผงกรอง ใช้เงื่อนไขเดิมและไม่แก้ข้อมูลหนังสือ แสดงสรุปชุดที่อ่านผสมเหมือนเดิม หลักฐานใน docs/development/history/releases.md

0.8.3: แก้การตีความ 0.8.2 ตามผู้ใช้ยืนยัน คืนกรอบกว้างและสูงเท่าเดิมตรงแนวข้อความ ขยายเฉพาะปกด้านใน ตรวจ geometry ของกรอบและสัดส่วนภาพจริงจากหน้า render รายละเอียดใน docs/development/decisions.md และ docs/development/history/releases.md

0.8.2: ลดกรอบรอบปกตามภาพที่ผู้ใช้ส่ง ให้ปกเด่นขึ้นและพื้นหลังเหลือขอบบาง โดยไม่ crop รูป มุมมองรายการย่อและข้อมูลเดิมคงไว้ ตรวจ gallery/list/รูปจริง/จอแคบตามหลักฐานใน docs/development/history/releases.md

0.8.1: ปรับรายละเอียดฉบับเป็นการ์ดรายเล่ม จัดช่องการครอบครอง/การอ่านแยกชัด เมนู ••• รายเล่มเก็บแก้/รูป/ลบ เพิ่มเล่มใกล้หัวข้อ และคงตำแหน่ง/focus หลังเปลี่ยนสถานะ เกณฑ์และหลักฐานภาพใน docs/reference/book-details.md unit/API 58 และ browser ทั้งชุด 142 ผ่านบน source สุดท้าย ผลตรวจรับใน docs/development/history/releases.md

0.8.0: จัดหน้าชั้นใหม่ให้หนังสือขึ้นก่อนเครื่องมือ รวมตัวกรองและแสดงป้ายที่เลือก ย้าย bulk ไว้เมนู ••• ลดข้อความซ้ำบนการ์ดและคงรายละเอียดในรายการย่อ ทดสอบรูปแบบ 320/390/1440px และ regression ของฟีเจอร์เดิม รายละเอียด docs/development/history/shelf-redesign.md unit/API 58 และ browser coverage 134 ผ่าน (รอบเต็ม 132 + ตรวจซ้ำ selector 2) ผลตรวจรับจริงใน docs/development/history/releases.md

0.7.1: เพิ่มปุ่มอ่านแล้ว/ยังไม่อ่าน/อยากอ่านในรายละเอียดชุด ใช้กับทุก entry ของฉบับนี้และ box members ค่าเริ่มต้นข้อมูลว่างเป็น unread ตามคำขอล่าสุด ไม่เขียนทับสถานะที่กำหนดแล้ว unit/API 58 + browser 126 ผ่าน ดู docs/reference/reading-status.md และหลักฐานใน docs/development/history/releases.md

0.7.0: สถานะการอ่าน 4 แบบแยกจาก owned/ordered/wishlist มีรายเล่มใน box, เพิ่ม/แก้/ถาด/bulk/filter/CSV และคงใน sync/export/backup unit/API 56 ผ่าน และ browser coverage 122 scenarios ตรวจครบ (รอบเต็มและตรวจซ้ำส่วนที่แก้) ดู docs/reference/reading-status.md และหลักฐานใน docs/development/history/releases.md

0.6.0: ผู้ใช้สั่งทำข้อเสนอทั้ง 5 ข้อ เพิ่มรายการย่อและจำมุมมอง ตัวกรองชุดไม่ครบ/ที่เก็บ/แท็ก แก้หลายรายการพร้อมตรวจผล และ CSV พร้อม mapping/ตรวจซ้ำ/แก้แถว/ยืนยัน unit/API 49 + browser 110 ผ่าน พร้อม Docker upgrade/rollback/backup/restore ดู docs/reference/shelf-management.md และผลตรวจใน docs/development/history/releases.md ไม่รวม AI/public hosting

0.5.4: เมนูเรียงชั้น 6 แบบและจำแยกบัญชีในเบราว์เซอร์เดิม เก็บวันที่เพิ่ม/แก้ไข record ใหม่ ใช้ร่วมกับค้นหาและตัวกรอง ไม่เปลี่ยน schema DB รายละเอียดตรวจรับใน docs/development/history/releases.md

0.5.3: ย้ายแบนเนอร์ตกแต่งจากชั้นหนังสือไปถาดรอตรวจ ให้ชั้นเริ่มจากสถิติ/ค้นหาและรายการโดยตรง ปรับคำอธิบายให้เกี่ยวกับการตรวจทานและถอดปุ่มที่เปิดหน้าเดิม

0.5.2: ผลค้นหน้าเช็กก่อนซื้อมีปกที่บันทึกไว้ เลือกปกตรง ISBN/เลขเล่มก่อน พร้อมคำกำกับภาพแทนชุด แตะทั้งการ์ดเปิดรายละเอียดได้ ทดสอบเฉพาะส่วน 10 กรณีผ่านบน Docker ทั้ง desktop และ mobile viewport (ไม่ได้รัน regression ทั้งชุดซ้ำ)

0.5.1: แก้การสร้าง ID เมื่อ randomUUID ไม่มีบน HTTP LAN ครอบคลุม outbox/conflict และเพิ่มปุ่มเพิ่มหนังสือหน้าเช็กก่อนซื้อ unit/API 34 + browser 84 ผ่าน ผลตรวจ HTTP LAN จริงดู docs/development/history/releases.md

0.5.0: unit/API 33 + browser 82 ผ่าน พร้อม live NLT และ Docker backup/restore; เพิ่มจากปุ่มเดียว ใช้ ISBN ของเล่มหนึ่งเป็นข้อมูลตั้งต้นชุดพร้อมระบุเล่มเจ้าของ ISBN และเพิ่มต่อในฉบับเดิม รักษา manual/ebook/box/draft/offline ดูผลตรวจล่าสุดใน docs/development/history/releases.md

0.4.0: เพิ่มการเลือก/เรียงแหล่ง ISBN ต่อบัญชี และ NLT adapter แบบเลือกเปิดเอง พร้อม preferences migration v2/revision checks; unit/API 32 ผ่าน และ browser 72 scenarios ตรวจครบ พร้อม live NLT ผ่านหน้า settings/review บันทึกใน docs/development/history/releases.md

Patch 0.3.1: แก้พึ่ง Google Books แห่งเดียว เพิ่ม Open Library fallback/cache/dedup/provider cooldown และข้อความผลรายแหล่ง มี exact ISBN checks และ reviewer source จริง รายละเอียดใน 07/08; ยังต้องทดลอง coverage หนังสือไทยต่อ

สถานะ 0.3.0: ทำบัญชีจริง + SQLite/photos ใน Docker volume + sync ข้ามเครื่อง/offline/conflict + legacy import/JSON backup + operator backup/restore แล้ว หลักฐานใน `docs/development/history/releases.md` และ `tests/` ไม่ถือว่า AI/public deployment/ทดสอบฮาร์ดแวร์เสร็จตามไปด้วย

รอบตรวจรับวันที่ 30 ตุลาคม 2026: unit/API 22 ผ่าน; browser 64 ผ่าน; Docker recreate + SQLite/photo restore ผ่าน รายละเอียดผลรอบสุดท้ายบันทึกใน `docs/development/history/releases.md`

## Phase 0 — ลดความไม่แน่นอน

ประวัติ: 0.2.0 เคยมีบัญชีจำลอง ปัจจุบันถอด mockup แล้วและเปลี่ยนเป็น auth จริง ฟีเจอร์เพิ่มชุด/รูปอยู่ในเมนูปกติ ไม่มีแท็บทดลอง

- [x] ระบุอุปกรณ์หลัก iPhone และรองรับ Android/คอม (รุ่น OS และการลองกล้องยังเปิดอยู่)
- [ ] รวบรวมตัวอย่างหนังสือประมาณ 20 เล่มตามความสมัครใจ รวมกรณีพิเศษ
- [x] ทำต้นแบบหน้าค้นหา รายละเอียดชุด และ review บนมือถือกับคอม พร้อม browser tests
- [ ] ทดลองอ่าน barcode จากกล้อง พร้อม fallback เลือกรูป/พิมพ์เลข
- [ ] ทดลองความครอบคลุม ISBN และ AI ตามเอกสาร ingestion
- [x] เลือก stack/auth/storage สำหรับ self-host (ยังไม่เปิด public hosting)
- [x] บันทึกวิธีล็อกอิน นโยบายรูป แหล่งข้อมูล และขอบเขต browser ที่ตรวจแล้วใน decision log/10-implementation

เสร็จเมื่อ: มี prototype หน้าจอ ผลทดลองที่ตรวจได้ และรายการตัดสินใจสำหรับสร้างระบบหลัก ไม่ต้องมี AI integration เต็มรูปแบบเพื่อเริ่มงานส่วนอื่น

หลักฐานปัจจุบัน: `public/`, `src/`, `server.mjs`, `tests/` และภาพใน docs/screenshots; unit/API 22 และ browser 64 tests ผ่านกับ Docker 0.3.0 (รวม 86) พร้อม Docker recreate/SQLite+photo restore แยกอีกหนึ่ง smoke scenario การลอง Google Books สอง ISBN สาธารณะยังได้ rate limit ไม่ใช่ coverage 20 เล่ม ยังไม่มี AI/กล้องฮาร์ดแวร์จริง

ลำดับที่ปรับสำหรับเริ่มใช้: ต้นแบบ -> online slice พร้อมบัญชีและข้อมูลข้ามเครื่อง -> PWA อ่านออฟไลน์ -> offline mutations/conflicts โดยออกแบบ revision/idempotency ใน backend ตั้งแต่ต้น การแบ่งนี้ไม่ตัดข้อกำหนดออฟไลน์เดิม แต่ไม่บังคับรอ offline editing เต็มรูปแบบก่อนให้ลองระบบออนไลน์

## Phase 1 — บัญชีและชั้นออนไลน์

ขึ้นกับ: ขอบเขตข้อมูลและ stack จาก Phase 0

- [x] ตั้งโปรเจกต์ environments และ migrations
- [x] auth และการตรวจ owner รวมไฟล์/งานเบื้องหลัง
- [x] เพิ่ม/แก้/ลบเรื่อง ฉบับ เล่ม และรายการ owned/ordered/wishlist
- [x] ค้นหาและแสดงเล่มในชุด รวมเพิ่มเป็นช่วง
- [x] เปิดข้อมูลที่บันทึกแล้วจากอีกเครื่องได้
- [x] กฎจำนวน สำเนาซ้ำ บ็อกซ์ coverage และช่องว่างเลขเล่ม

เสร็จเมื่อ: บัญชี A สร้างชุด เปลี่ยน ordered เป็น owned แล้วเห็นบนอีกเครื่อง บัญชี B เข้าถึงรายการ A ไม่ได้แม้เรียก API ด้วย ID ที่รู้มา

## Phase 2 — เพิ่มหนังสือและรีวิว

ขึ้นกับ: ข้อมูลและสิทธิ์ใน Phase 1; barcode/provider spike จาก Phase 0

- [ ] ISBN validation, adapter, provenance และ error states
- [ ] เช็กซ้ำก่อน lookup และก่อน commit กันการเปลี่ยนข้อมูลระหว่างรีวิว
- [ ] review form, ถาดรอตรวจ และสแกนต่อเนื่อง
- [ ] AI extraction เฉพาะเมื่อผลทดลองผ่าน พร้อมโควตาและ fallback
- [ ] ไม่ให้การ refresh เขียนทับข้อมูลที่ผู้ใช้ยืนยันแล้ว

เสร็จเมื่อ: สแกน/พิมพ์ ISBN ไปถึงบันทึกได้ทั้งกรณีพบ ไม่พบ และ provider ล่ม ไม่มี entry เข้าชั้นก่อนผู้ใช้ยืนยัน

## Phase 3 — PWA และออฟไลน์

ขึ้นกับ: สัญญา API revision/idempotency ที่ต้องออกแบบตั้งแต่ Phase 1 ไม่รอเพิ่มตอนท้าย

- [ ] manifest, icons, HTTPS, install guidance ตามแพลตฟอร์ม
- [x] local DB แยกบัญชี, app cache, outbox และ schema migration
- [x] delta sync, idempotency, conflict UI และ tombstones
- [x] สถานะซิงก์ เซสชันหมดอายุ logout และการสลับบัญชี
- [x] อัปเดตแอพโดยไม่บังคับปิดฟอร์มหรือล้าง outbox (waiting worker และเปิดใหม่ทดสอบแล้ว; schema IndexedDB ยังเป็น version 1)

เสร็จเมื่อ: เคยโหลดแล้วเปิดแอพใหม่แบบไม่มีเน็ต ค้นและแก้ได้ ต่อเน็ตแล้วส่งสำเร็จเพียงครั้งเดียว และจัดการข้อมูลชนกันโดยไม่เขียนทับเงียบ ๆ

## Phase 4 — สำรองและพร้อมใช้จริง

- [ ] export JSON แบบมี version และ CSV สำหรับอ่าน
- [x] import preview, validation และ duplicate handling
- [ ] ทดลอง round-trip เรื่อง/เล่ม/เซ็ต/สถานะ/จำนวน/หมายเหตุครบ
- [x] ทดสอบ server backup/restore และกำหนด retention
- [x] นโยบายรูปและลบบัญชีครบวงจร
- [x] Dockerfile และ Compose หนึ่ง app service/data volume, build image และ smoke test healthcheck พร้อมบัญชีจริงแล้ว (ยังไม่เปิด public production)
- [ ] ตรวจ accessibility, mobile camera, search และติดตั้งบนเครื่องเป้าหมาย
- [ ] จัดทำ deployment/runbook, budget limits และ rollback
- [ ] ทดลองใช้กับชุดที่ผู้ใช้กำลังสะสมก่อนลงทั้งหมด

เสร็จเมื่อ: acceptance matrix ผ่านบนเครื่องเป้าหมาย มีวิธีกู้ข้อมูลที่ทดลองแล้ว และไม่มีปัญหาความถูกต้อง/สิทธิ์ค้างก่อนปล่อยใช้จริง

## Acceptance matrix

| ID | สถานการณ์ | ผลที่ต้องได้ |
| --- | --- | --- |
| A01 | ค้น/สแกนเล่มที่มีแล้ว | พบ owned และฉบับที่เกี่ยวข้อง |
| A02 | เล่มกำลังรอส่ง | เตือน ordered ก่อนเพิ่มซ้ำ |
| A03 | เล่มอยู่ในบ็อกซ์ | แสดงชื่อบ็อกซ์และ coverage โดยไม่เพิ่มจำนวนซ้ำ |
| A04 | ต้องการซื้ออีกสำเนา | เพิ่มได้เมื่อยืนยัน จำนวนและสถานะไม่หาย |
| A05 | ชื่อเดียวกันต่างภาษา/ฉบับ | ให้เทียบ ไม่ merge อัตโนมัติ |
| A06 | ISBN checksum ผิด/รหัสร้าน | แจ้งและแก้หรือกรอกชื่อได้ |
| A07 | ISBN ถูกแต่ API ไม่พบ/ล่ม/429 | draft ไม่หาย กรอกเองหรือ retry ได้ |
| A08 | AI อ่านเลขเล่ม/ISBN ผิด | รีวิวและแก้ได้ ไม่ commit เอง |
| A09 | มี 1–4 และ 6 แต่ไม่รู้เล่มล่าสุด | แสดงช่องว่าง 5 ไม่เดาเล่มในอนาคต |
| A10 | สแกนเดิมซ้ำในถาด | เตือน draft เดิม ไม่สร้างซ้ำเงียบ ๆ |
| A11 | เน็ตหลุดหลังส่ง แต่ก่อนรับคำตอบ | retry operation เดิมไม่เพิ่มข้อมูลซ้ำ |
| A12 | สองเครื่องแก้ record รุ่นเดียวกัน | conflict UI เก็บทั้งค่าปัจจุบันและงานรอส่ง |
| A13 | เครื่องหนึ่งลบ อีกเครื่องแก้ออฟไลน์ | ไม่คืนรายการอัตโนมัติ |
| A14 | เข้าบัญชี B หลัง A ออกจากระบบ | ไม่เห็นข้อมูล cached ของ A |
| A15 | เรียก ID/export/file ของอีกบัญชี | server ปฏิเสธ แม้ bypass UI |
| A16 | session หมดระหว่างมีงานค้าง | เก็บงานของบัญชีเดิม ไม่ส่งด้วยบัญชีใหม่ |
| A17 | อัปเดต PWA/DB ขณะ outbox มีงาน | งานคงอยู่และส่งต่อได้หลัง migration |
| A18 | export -> บัญชีทดสอบ -> import | ความสัมพันธ์และข้อมูลสำคัญครบ ไม่เปิดเผยข้ามบัญชี |
| A19 | browser ไม่ให้ใช้กล้อง | พิมพ์ ISBN/เพิ่มเองได้ |
| A20 | เปิดออฟไลน์โดยไม่เคยโหลดข้อมูล | บอกว่ายังเช็กไม่ได้ ไม่แสดง “ไม่มีหนังสือ” |
| A21 | เรื่องเดียวกันมีทั้งหนังสือเล่มและ ebook | เลือก/แสดง/กรองรูปแบบได้ coverage ไม่ปนฉบับและไม่บังคับ ISBN |
| A22 | โหลด/import ข้อมูล v1 | รักษา ID/สถานะ/สมาชิกบ็อกซ์ แล้วอ่านเป็น physical; export/save เป็น v2 |
| A23 | รัน image ผ่าน Compose | service เดียว เปิดหน้าเว็บและ healthcheck ได้ รัน non-root และไม่มี dependency ต่อ source host |
| A24 | หน้าเช็กก่อนซื้อระบุเลขเล่ม/ISBN | ตอบสถานะเฉพาะรายการที่ตรง ไม่เอาเล่มอื่นในชุดมาบอกว่ามีแล้ว รวมรูปแบบ/สถานะทั้งหมดและเตือน draft แยก |
| A25 | เพิ่มเป็นชุดพร้อมเว้นเล่ม | รีวิวก่อนบันทึก ข้ามเล่มที่มีในบ็อกซ์ ไม่สร้าง ISBN และไม่เปลี่ยนเล่มที่เว้นเป็น owned |
| A26 | รูปปกผ่าน draft และเปิดใหม่ | พรีวิวและเก็บหลังยืนยัน ภาพยังอยู่หลัง reload และเปลี่ยน/ลบได้ |
| A27 | สมัครบัญชีจริง | เริ่มชั้นว่าง สร้าง session จริง ข้อมูลแยกเจ้าของ ไม่มี credential ตัวอย่าง |
| A29 | ISBN ของเล่มหนึ่งใช้เพิ่มหลายเล่ม | รีวิวก่อนเข้าชั้น ISBN ผูกเฉพาะเล่มที่ระบุเมื่อเลือกเพิ่ม ไม่ถือว่า seed ที่อยู่นอกช่วงเป็น owned; สลับโหมดข้อมูลไม่หาย เพิ่มเล่มถัดไปในฉบับเดิมได้ |
| A28 | แก้ข้อมูลหลังเพิ่ม | ยกเลิกได้ อัปเดต ID เดิม ข้อมูลร่วมมีขอบเขตชัด ตรวจ ISBN เตือนซ้ำ และยืนยันผลกระทบรูปแบบ/สมาชิกบ็อกซ์ |

## ตรวจรับส่วนจัดชั้น 0.6.0

| ID | สถานการณ์ | หลักฐาน |
| --- | --- | --- |
| A30 | สลับปก/รายการย่อ ค้น/เรียง/จำค่าหลัง reload ต่อ owner | shelf-management.spec.js และ app.spec.js |
| A31 | ชุดไม่ครบเฉพาะ target ที่กำหนด ไม่ซ้ำ coverage บ็อกซ์ และแยกรอส่ง | shelf-tools.test.js + compact shelf browser |
| A32 | เลือก entry บางรายการ ตรวจผล ยกเลิก หรือบันทึก; offline/retry/conflict | shelf-management.spec.js + backend.test.js |
| A33 | tags/location กรอก แก้ กรอง ค้น ซิงก์/export/restore ต่อ owner | shelf-management.spec.js, shelf-tools.test.js, backend.test.js, docker-smoke.mjs |
| A34 | CSV quoting/ไทย/mapping/แก้ผิด/เว้นแถว/ISBN ซ้ำ/สมาชิก box/แยก format/ชั้นเปลี่ยน/offline | shelf-tools.test.js + shelf-management.spec.js |
| A35 | การอ่านแยกจาก ownership/format, ค่าเริ่มต้น unread แบบไม่เขียนย้อนหลัง, box รายสมาชิกและ metadata edit ไม่ล้าง reading, draft/batch/bulk/filter/CSV/offline/export/restore | reading.test.js + reading.spec.js + backend.test.js + docker-smoke.mjs |

## งานแรกที่หยิบทำต่อได้

ลอง Safari/iPhone และ Android จริงด้วยหนังสือที่ผู้ใช้เลือก ตรวจกล้อง/install PWA และความครอบคลุม ISBN; งาน AI/CSV export/แบบฟอร์มสร้างบ็อกซ์เฉพาะอยู่ในแผนอนาคต ไม่เพิ่ม provider ค่าใช้จ่ายหรือ public hosting เอง


## การแก้ช่องกรอกบนมือถือ (31 ตุลาคม 2026)

เสร็จในซอร์ส: baseline ตัวอักษรช่องกรอก 16px บนมือถือ พร้อม shell-v27; mobile-inputs.spec.js ผ่านหน้าล็อกอิน/ค้นหา/เพิ่มหนังสือ ความกว้าง 390/320px และตรวจว่าไม่ปิด pinch zoom ไม่มีการเปลี่ยนข้อมูลหรือหน้าตาชั้น ต้องอัปเดต image บนเซิร์ฟเวอร์และตรวจ Safari/iPhone จริงก่อนยืนยันผล auto zoom บนอุปกรณ์จริง


## ตรวจรับ 0.9.0 — หมวดหมู่ส่วนตัว

| เกณฑ์ | หลักฐาน |
| --- | --- |
| เริ่มด้วยหมวดเดิมโดยไม่เขียนย้อนหลัง เพิ่ม/เปลี่ยนชื่อ/ลบได้และห้ามลบหมวดสุดท้าย | categories.test.js และ categories.spec.js |
| ลบหมวดที่ใช้อยู่ต้องย้าย series/drafts คง entry/box/ownership/reading | unit + browser ตรวจ entries ก่อน/หลังและ draft review |
| ใช้หมวดเดียวกันใน single/batch/edit/filter/CSV | categories.spec.js, categories.test.js, ชุด shelf/CSV เดิม |
| แยกบัญชี ซิงก์ข้ามเครื่อง ออฟไลน์ reload และไม่ทับเมื่อชน | categories.test.js + categories.spec.js รวมเลือก catalog conflict |
| export/import หมวดว่าง รวม/แทนที่ SQLite migration/backup/restore/rollback | categories.spec.js, backend.test.js, categories.test.js และ Docker smoke จาก khanwai:0.8.6 |

ผลรอบนี้: npm test 61 ผ่าน, browser เต็ม 149 ผ่าน/1 skipped (mobile-only input test บน desktop), browser หมวดหลังตรวจ UI เพิ่มอีก 8 ผ่าน ภาพตัวอย่างที่สร้างจากบัญชีและฐานแยกตรวจไม่ล้น 320/390/1440px ภาพเก็บเฉพาะเครื่องใน docs/screenshots/categories-*.png ไม่ส่งขึ้น Git

Docker migration + rollback ผ่านด้วย scratch volume: เริ่ม image 0.8.6/DB v2 → 0.9.0/DB v3 เพิ่ม/เปลี่ยนหมวด สำรอง/กู้หมวดว่างพร้อมบัญชี/หนังสือ/รูป และย้อน image ผ่าน backup ก่อนอัปเกรด ไม่มีการใช้ข้อมูลจริงในการทดสอบ


## ช่องถึงเล่มตอนเพิ่มชุด (31 ตุลาคม 2026)

แก้ default 6 เป็นค่าว่างแล้ว ตรวจด้วย app.spec.js ส่วน batch review และ switching add modes ทั้ง desktop/mobile รวม 4 กรณีผ่าน: เริ่มว่าง กรอกช่วงแล้วตรวจ/เพิ่มได้ตามเดิม และสลับโหมดยังจำช่วงที่พิมพ์ไว้ Docker image 0.9.0 rebuild พร้อม shell-v28 ไม่มีการเปลี่ยนข้อมูล


## ค่าเริ่มต้นของฉบับและหมวดหมู่ (31 ตุลาคม 2026)

เสร็จในเครื่องและผู้ใช้อนุมัติให้ส่งขึ้น Git แล้ว: ISBN ไม่มีฉบับให้คงค่าที่กรอกไว้หรือฉบับธรรมดา ทั้ง single/batch และตั้งค่าเลือกหมวดเริ่มต้นผ่าน catalog เดิมโดยไม่เปลี่ยนหมวดหนังสือเก่า ตรวจ npm test 62 ผ่าน และ browser ที่กระทบ 16 ผ่าน ครอบคลุม missing/whitespace/explicit edition, default category reload/offline/sync, การเก็บค่าฟอร์มตอนสลับโหมด, category rename/delete/import/conflict ภาพ modal จาก scratch DB ตรวจ 320/390/1440px ไม่ล้น shell-v29 ไม่มี schema ใหม่


## ตรวจรับ 0.10.0 — สุ่มอ่านและถังขยะ

| เกณฑ์ | หลักฐาน |
| --- | --- |
| สุ่มจาก owned unread ต่อเรื่อง/ฉบับ ไม่ถ่วงด้วยจำนวนเล่ม รวม box/member และสำเนาอ่านแล้ว เคารพตัวกรอง ไม่เขียนสถานะ | trash-picker.test.js + trash-picker.spec.js |
| รายเล่ม/ทั้งฉบับ/รอตรวจย้ายถังขยะหลังยืนยัน ไม่ถูกนับในชั้น/เช็กซ้ำ และคืนข้อมูลเดิมพร้อมภาพ | trash-picker.spec.js + backend.test.js |
| คืนแล้วอาจซ้ำต้องตรวจยืนยัน ไม่คืนรายการที่ลบแยกก่อนย้ายทั้งฉบับ | trash-picker.test.js + duplicate browser flow |
| ซิงก์ข้ามเครื่อง ออฟไลน์ reload การแก้ชน และฟอร์มเก่าที่รายการถูกย้ายไปถังขยะ | trash-picker.spec.js + backend revisions + account browser tests |
| export/import/backup ยังเก็บถังขยะ รูป และ box reading แยก owner | backend.test.js + docker-smoke.mjs |
| sample loading ไม่ล้างถังขยะ และหมวดที่อ้างเฉพาะในถังขยะยังย้ายหมวดได้ | trash-picker.spec.js |

ผลรอบสุดท้าย: npm test 66 ผ่าน; browser เต็ม 169 ผ่าน/1 skipped (mobile-only input test บน desktop) และตรวจชื่อเรื่องยาว 320px เพิ่ม 2 กรณีผ่าน ภาพสุ่ม/ถังขยะ/ตรวจคืนจาก scratch DB ที่ 320/390/1440px ไม่ล้น เก็บเฉพาะเครื่อง สร้างซ้ำด้วย node tests/preview-trash.mjs ยังไม่อ้างว่าเป็น Safari hardware test

Docker scratch migration 0.9.0 → 0.10.0 ผ่าน พร้อม volume persistence, catalog, trashed box/member reading, รูป, portable export, SQLite backup/restore และย้อนกลับผ่าน backup เดิม DB v3 คงเดิม ไม่มีการสร้างบัญชีทดสอบใน volume จริง


## README พร้อมภาพ (31 ตุลาคม 2026)

เสร็จ: ภาพ overview คอมคู่มือถือ 1600×1040, เช็กก่อนซื้อและรายละเอียดบ็อกซ์ 1180×1060, สุ่มอ่าน 660×450 รวม PNG 4 ภาพประมาณ 555 KiB ใน docs/images/readme/ สร้างจาก tests/preview-readme.mjs โดยใช้ scratch DB/account และปก CSS สมมติ ไม่มีข้อมูล/รูปผู้ใช้จริง ตรวจภาพสุดท้ายด้วยตาและอ้างอิง README 26 จุดแล้ว path/anchor ในไฟล์ที่ลิงก์มีอยู่จริง ภาพพัฒนา/ไฟล์แนบเดิมยังไม่ถูกเผยแพร่ ไม่มี runtime change จึงไม่รันชุดทดสอบแอพซ้ำ


## 0.10.1 — วางรูปปก

เสร็จ: ปุ่มวางและ textarea สำหรับ native paste ใน editor ร่วมของ single/draft/batch/series/entry คงการตรวจชนิด/ขนาดและย่อรูปเดิม รีวิวยืนยันก่อนส่ง owner photos ไม่มี schema หรือ API ใหม่

ตรวจ npm test 66 ผ่าน; browser ที่กระทบ 20 ผ่าน/2 skipped (mobile-only input test บน desktop และ native OS clipboard test บน mobile emulation) รวม native Chromium clipboard write→Control+V→read button, draft/reload, แก้รูปชุด/รายเล่ม, capability/permission denied, ภาพเก่าไม่หายเมื่อวางไม่ได้, ไม่ดัก text paste นอก editor, async cancellation, file picker เดิม และการสลับโหมดเพิ่มหนังสือ ภาพจาก scratch DB ตรวจ 320/390/1440px ไม่ล้น เก็บเฉพาะเครื่อง ไม่อ้าง native Safari/iPhone หรือ Android hardware test

Docker build khanwai:0.10.1 ผ่าน สำรองข้อมูล instance เดิมที่ /data/backups/pre-0101-cover-paste รวม 2 รูปก่อนอัปเดต ไม่สร้างบัญชีทดสอบบน volume จริง ไม่มีการเพิ่มบริการหรืออ่าน clipboard อัตโนมัติ


## 0.10.2 — ลดพื้นที่รูปปกในฟอร์มเพิ่ม

ย้ายรูปปกไว้หลังข้อมูลหนังสือใน single/draft และพับช่องวางด้วยคีย์บอร์ด/แตะค้างไว้ก่อน คง direct paste button พร้อม fallback เปิดช่องให้โฟกัสเอง มี inline status ยืนยันหลังเลือก ISBN candidate ตรวจ browser 17 ผ่าน/1 skipped (native clipboard บน mobile emulation) รวมตำแหน่งหลัง form-grid, ค่าเริ่มต้นพับ, native clipboard, fallback/async/offline, file picker, สลับ single/batch และ metadata/default edition ภาพ scratch DB หลังเลือก ISBN ที่ 320/390/1440px ไม่ล้นและเห็นชื่อเรื่องต่อจากผลค้น ไม่มีข้อมูลผู้ใช้ในภาพ เก็บเฉพาะเครื่อง


## 0.10.3 — หมวดหมู่ใต้ปกบนชั้น

เปลี่ยนเฉพาะ card metadata เป็นรูปแบบ · หมวดหมู่ · ภาษา ตามผู้ใช้ ตรวจ browser ด้วย scratch DB ที่ 1440/390/320px ทั้ง gallery/list หมวดส่วนตัวแสดงตรง ไม่มีหน้าล้น รายละเอียดคง edition เดิมและ API state หลังใช้งานเท่ากับก่อนตรวจ ไม่มี mutation ภาพเก็บเฉพาะเครื่องใน screenshots/shelf-category-label-mobile.png Docker build 0.10.3 ผ่าน สำรอง pre-0103-shelf-category รวม 2 รูปก่อนอัปเดต ไม่มี schema/backend change


## เอกสารโครงสร้างระบบ (31 ตุลาคม 2026)

จัดสารบัญและเอกสารปัจจุบันแยกภาพรวม/ข้อมูล/API พร้อมแผนภาพ หน้าที่โมดูล ตาราง SQL ทั้ง 12 ตาราง และตัวอย่าง library/operation; แยกแผนเก่าใน 03/04 ออกจากสถานะจริงและแก้ทางเข้า 10 ตรวจลิงก์ local/anchor ในเอกสารที่แก้ 146 จุด ตรวจตัวอย่าง JSON ผ่าน validateState และ flatten/expand รวมทดลอง operation/replay/conflict ใน SQLite ชั่วคราวเทียบ revision/schema จริง งานเอกสารเท่านั้น ไม่รัน browser/Docker ใหม่หรือแตะข้อมูล instance ที่ใช้อยู่

## ยอดตามตัวกรอง เล่มที่ออกแล้ว และการเชื่อมฉบับ

เพิ่มยอดเลขเล่มที่ตรงเงื่อนไขในหน้าชั้น แสดงเลขที่ออกแล้วตามข้อมูลที่ผู้ใช้ระบุ เชื่อมฉบับเป็นการ์ดเดียว เปิดเพิ่มอีกรูปแบบจากรายละเอียด และแสดงฉบับที่เชื่อมไว้ในผลเช็กก่อนซื้อ [คู่มือ](../reference/linked-editions.md)

ตรวจ Node/API 67 กรณี รวมซิงก์ชนกันแบบทั้งงาน ส่งออก นำเข้า และกู้ฉบับจากถังขยะ ชุด Playwright รอบแรกผ่าน 179 ข้าม 2 และพบ 7 กรณีที่ต้องตรวจซ้ำ หลังปรับแถบผลบนจอแคบและแก้ข้อความที่ชุดทดสอบใช้ตรวจ รันซ้ำกรณีที่กระทบพร้อมกรณีใหม่ผ่าน 18 กรณีบน Chromium เดสก์ท็อปและมือถือจำลอง ใช้ฐานข้อมูลชั่วคราว


## จัดโครงสร้างเอกสาร

วางสารบัญ โครงสร้างระบบ และคู่มือดูแลเซิร์ฟเวอร์ไว้ชั้นบน แยกรายละเอียดระบบปัจจุบันไว้ใน reference และเก็บแผน การตัดสินใจ และประวัติไว้ใน development รวมคำสั่งอัปเกรดของแต่ละรุ่นไว้ในประวัติการอัปเกรด

ตรวจเส้นทางและจุดอ้างอิงภายใน 175 จุดจากเอกสาร 30 ไฟล์ และรันชุดทดสอบเซิร์ฟเวอร์ผ่าน 3 กรณี รวมการตรวจว่าเส้นทางเอกสารใหม่อยู่นอกหน้าเว็บที่เซิร์ฟเวอร์เผยแพร่

## 0.11.0 — ตรวจรับหน้าตาใหม่

Node/API ผ่าน 67 กรณี Docker ทดสอบการคงข้อมูลใน volume และการสำรองกู้คืนพร้อมรูปผ่าน สร้างภาพ README ทั้งห้าภาพจากบัญชีสมมติบนรุ่นนี้ ชุด Chromium เดสก์ท็อปและมือถือจำลองผ่าน 184 กรณีและข้าม 2 กรณีในรอบเต็ม อีกสองกรณีผ่านเมื่อทดสอบเฉพาะส่วน โดยปรับชุดทดสอบหมวดให้รอสถานะรอซิงก์ก่อนรีโหลด ยังไม่ได้ทดสอบบนโทรศัพท์จริง

## สัญญาอนุญาต คู่มือพัฒนา CI และ GHCR (20 ธันวาคม 2026)

เพิ่มไฟล์ `LICENSE` (MIT, `Copyright (c) 2026 SurakTH`), ระบุ `"license": "MIT"` ใน `package.json` และให้เครดิตไฟล์บุคคลที่สามใน `README.md` เพิ่ม `docs/development/workflow.md`, เติมสรุปรุ่น `0.11.0` ใน `AGENTS.md` กับ `docs/development/history/releases.md`, เพิ่มสคริปต์ `scripts/check-release.mjs` (`npm run check:release`), ปรับ `tests/docker-smoke.mjs` ให้อ่านเลขเวอร์ชันจาก `package.json` และเพิ่ม GitHub Actions workflows (`.github/workflows/ci.yml` บน Node `24.22.2` และ `.github/workflows/release-image.yml` สำหรับ publish multi-arch `linux/amd64,linux/arm64` ขึ้น `ghcr.io/surakth/khanwai`) ปรับ `compose.yaml`, `.env.example`, `README.md` และ `docs/deployment.md` ให้รองรับทั้งแบบสำเร็จรูปจาก GHCR และแบบ build เองจากซอร์ส

หลักฐานตรวจรับในเครื่อง: `npm run check:release` ผ่านครบ 23 ข้อ (รวมลิงก์เอกสารภายใน 187 จุดจาก 31 ไฟล์), `npm test` ผ่าน 67 กรณี (fail 0), `node --check tests/docker-smoke.mjs` และ `docker compose config --quiet` ผ่าน ไม่ได้แก้ไขโค้ด runtime ของแอพหรือ schema ฐานข้อมูล

