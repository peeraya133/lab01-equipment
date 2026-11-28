// โหลดข้อมูลอุปกรณ์จาก public/data.json
// CP3: เปิด DevTools แท็บ Network แล้วหา request ของไฟล์นี้
const response = await fetch('/data.json')
const items = await response.json()

document.querySelector('#summary').textContent = `มีอุปกรณ์ ${items.length} รายการ`

const availableCountEl = document.querySelector('#available-count')
const borrowedCountEl = document.querySelector('#borrowed-count')
if (availableCountEl && borrowedCountEl) {
  const availableCount = items.filter((item) => item.available).length
  availableCountEl.textContent = `${availableCount} รายการ`
  borrowedCountEl.textContent = `${items.length - availableCount} รายการ`
}

// CP5: ให้ AI เขียนโค้ดต่อจากบรรทัดนี้
// แสดงอุปกรณ์แต่ละชิ้นใน <ul id="equipment-list"> พร้อมคำว่า "ว่าง" หรือ "ถูกยืม"
const list = document.querySelector('#equipment-list')

for (const item of items) {
  const li = document.createElement('li')

  const nameEl = document.createElement('span')
  nameEl.className = 'equipment-name'
  nameEl.textContent = item.name

  const statusEl = document.createElement('span')
  statusEl.className = item.available ? 'status-badge is-available' : 'status-badge is-borrowed'
  statusEl.textContent = item.available ? 'ว่าง' : 'ถูกยืม'

  li.append(nameEl, statusEl)
  list.appendChild(li)
}
