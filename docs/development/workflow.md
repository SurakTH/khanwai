# แนวทางการพัฒนาและปล่อยรุ่น

คู่มือนี้ใช้สำหรับทั้งเจ้าของโปรเจกต์และผู้ช่วย AI เพื่อให้การทำงานรอบถัดไปสม่ำเสมอ ตรวจสอบได้ และปล่อยรุ่นใหม่ได้ง่ายขึ้น อ่านคู่กับ [AGENTS.md](../../AGENTS.md) ซึ่งเก็บกติกาเฉพาะของแอพ

## 1. แนวทาง Git (Branch & Commit)

### Branch แบบยืดหยุ่น
- งานเล็ก เอกสาร หรือแก้บั๊กจุดเดียว commit บน `main` ได้โดยตรง
- ฟีเจอร์ใหม่ การแก้ schema ฐานข้อมูล หรือการปรับ UI หลายไฟล์ ให้แยก branch ก่อน เช่น:
  - `feat/<topic>` — เพิ่มความสามารถใหม่
  - `fix/<topic>` — แก้บั๊ก
  - `docs/<topic>` — ปรับปรุงเอกสาร

### รูปแบบข้อความ Commit (Conventional Commits แบบง่าย)
ขึ้นต้นด้วยประเภทการเปลี่ยนแปลง ตามด้วยคำอธิบายสั้นที่เข้าใจได้ทันที:

| Prefix | ใช้เมื่อ | ตัวอย่าง |
| --- | --- | --- |
| `feat:` | เพิ่มฟีเจอร์ใหม่ | `feat: add CSV export for owned books` |
| `fix:` | แก้บั๊ก | `fix: preserve focus after closing detail dialog` |
| `docs:` | แก้เอกสารอย่างเดียว | `docs: update Docker upgrade instructions` |
| `test:` | เพิ่มหรือแก้ชุดทดสอบ | `test: cover linked edition conflict merge` |
| `refactor:` | จัดโครงสร้างโค้ดโดยไม่เปลี่ยนพฤติกรรม | `refactor: simplify shelf filter helpers` |
| `chore:` | งานดูแล repo, CI, license หรือ dependency | `chore: add release check script` |

### ความสะอาดของ Repository
- **ห้าม commit** ไฟล์ `.env`, ฐานข้อมูล SQLite (`*.sqlite`, `*.db`), รูปผู้ใช้จริง, `backups/` หรือภาพพัฒนาระหว่างงานใน `docs/screenshots/`
- ภาพตัวอย่างใน `docs/images/readme/` ต้องสร้างจากข้อมูลสมมติเท่านั้น

## 2. เลขเวอร์ชัน, Git Tag และ GHCR

### กติกา SemVer ช่วง `0.x`
- `0.MINOR.PATCH`
  - ขยับ **MINOR** (`0.11.0` → `0.12.0`) เมื่อเพิ่มฟีเจอร์ใหม่ ปรับ UI ใหญ่ หรือมี DB migration
  - ขยับ **PATCH** (`0.11.0` → `0.11.1`) เมื่อแก้บั๊กหรือปรับเล็กน้อยที่ไม่เปลี่ยนรูปแบบข้อมูล
  - งานเอกสาร สคริปต์ตรวจ หรือ CI อย่างเดียว **ไม่ต้อง** ขยับเลขเวอร์ชันแอพ

### Git Tag และ Docker Image บน GHCR
- ใช้ annotated tag นำหน้าด้วย `v` เช่น `v0.11.0`, `v0.12.0`
- เมื่อ push tag `v*` ขึ้น GitHub:
  - `CI` (`.github/workflows/ci.yml`) จะตรวจความสอดคล้องของรุ่นและรัน `npm test` บน Node `24.22.2`
  - `Release Docker Image` (`.github/workflows/release-image.yml`) จะตรวจว่า tag ตรงกับ `package.json`, รันชุดตรวจ และ publish multi-arch image (`linux/amd64`, `linux/arm64`) ขึ้น `ghcr.io/surakth/khanwai` พร้อม tag `:X.Y.Z`, `:X.Y` และ `:latest`
- บันทึกประวัติและหลักฐานตรวจรับของแต่ละรุ่นไว้ที่ [docs/development/history/releases.md](history/releases.md) เป็นแหล่งเดียว และใช้ GitHub Release เป็นหน้าสรุปภาษาไทยสำหรับผู้ใช้งาน

## 3. เช็กลิสต์ก่อนปล่อยรุ่นใหม่ (Release Checklist)

1. **อัปเดตเลขเวอร์ชันให้ตรงกันทุกจุด** (คงค่าเริ่มต้นใน `compose.yaml` เป็น `ghcr.io/surakth/khanwai:latest`):
   - `package.json` (`"version"`)
   - `.env.example` (บรรทัดตัวอย่าง `# KHANWAI_IMAGE=ghcr.io/surakth/khanwai:<version>`)
   - `README.md` (`รุ่น **<version>**`)
   - `docs/deployment.md` (`ghcr.io/surakth/khanwai:<version>` และ `khanwai-<version>.tar`)
   - `docs/architecture.md` (`รุ่น <version>`)
   - `AGENTS.md` (ระบุเวอร์ชันล่าสุดในส่วนบริบท)
   - `docs/development/history/releases.md` (เพิ่มหัวข้อ `## <version>: ...` ไว้บนสุด)
2. **อัปเดต PWA Cache (ถ้าแก้ไฟล์ใน `public/`):**
   - ขยับค่า `CACHE = 'khanwai-shell-vNN'` ใน [public/sw.js](../../public/sw.js)
3. **อัปเดตเอกสารประกอบ:**
   - บันทึกผลตรวจรับใน [roadmap.md](roadmap.md)
   - บันทึกเหตุผลและข้อแลกเปลี่ยนใน [decisions.md](decisions.md) หากมีการตัดสินใจใหม่
   - อัปเดต [AGENTS.md](../../AGENTS.md) เฉพาะเมื่อมีกติกาถาวรใหม่ที่ต้องรักษาในอนาคต
4. **รันชุดตรวจสอบในเครื่อง:**
   ```sh
   npm run check:release
   npm test
   ```
   และรัน Playwright / Docker smoke ตามตารางเกณฑ์การทดสอบด้านล่าง
5. **Commit, ติด Tag, Push และสร้าง GitHub Release:**
   ```sh
   git tag -a vX.Y.Z -m "Release vX.Y.Z"
   git push origin main
   git push origin vX.Y.Z
   gh release create vX.Y.Z --title "vX.Y.Z — <สรุปสั้น>" --notes "<สรุปภาษาไทย>"
   ```
6. **ตรวจสอบหลัง Push:**
   - ตรวจใน GitHub Actions ว่า `CI` และ `Release Docker Image` ผ่านครบ
   - ตรวจหน้า Release และสถานะการเปิดให้ pull แบบ public ของ `ghcr.io/surakth/khanwai`

## 4. เกณฑ์การทดสอบตามประเภทงาน

> รันการทดสอบบนฐานข้อมูลชั่วคราวและพอร์ตแยก (4187, 4188, 4197) เท่านั้น **ห้ามชี้การทดสอบไปที่ volume ข้อมูลจริง**

| ประเภทงาน | ชุดทดสอบที่ต้องผ่าน |
| --- | --- |
| เอกสารอย่างเดียว | `npm run check:release` (รวมตรวจลิงก์ภายในทั้งหมด) |
| ปรับ UI / CSS / PWA (`public/`) | `npm run check:release`, `npm test`, และ Playwright ส่วนที่กระทบ (`npm run test:e2e`) พร้อมตรวจจอมือถือ/คอม |
| แก้ Backend / Sync / DB schema | `npm run check:release`, `npm test`, และ `npm run test:e2e` ทั้งชุด (รวม owner isolation, offline/conflict, backup/restore) |
| ออกรุ่นใหม่ / แก้ Docker | ทั้งหมดข้างต้น + `docker compose config --quiet` และ `node tests/docker-smoke.mjs` (ตรวจ upgrade/persistence/backup/restore บน scratch volume) |

## 5. สัญญาอนุญาตและไฟล์บุคคลที่สาม

- โค้ดของโปรเจกต์เผยแพร่ภายใต้ [MIT License](../../LICENSE) (`Copyright (c) 2026 SurakTH`)
- ก่อนเพิ่มไลบรารี ฟอนต์ หรือ asset จากบุคคลที่สามเข้ามาใน repo ให้ตรวจสอบว่าสัญญาอนุญาตเข้ากันได้กับ MIT และเก็บไฟล์ไลเซนส์ต้นทางไว้คู่กันเสมอ:
  - ฟอนต์ Noto Sans Thai — [public/fonts/OFL.txt](../../public/fonts/OFL.txt) (SIL Open Font License 1.1)
  - `@zxing/library` — [public/vendor/ZXING-LICENSE.txt](../../public/vendor/ZXING-LICENSE.txt) (Apache License 2.0)
