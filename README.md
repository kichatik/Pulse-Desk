# 🚀 PulseDesk

> SaaS-платформа для сбора идей, обратной связи и управления развитием продукта

---

## 📌 Projekti kirjeldus

**PulseDesk** on kaasaegne SaaS-rakendus, mis võimaldab koguda kasutajate ideid, hallata tagasisidet ja visualiseerida tootearenduse roadmap’i.

Rakenduse abil saavad kasutajad:
- 💡 esitada ideid
- 👍 hääletada ettepanekute poolt
- 💬 arutada ja kommenteerida
- 🗺️ jälgida arenduse staatust (roadmap)

Rakendus sobib:
- tootemeeskondadele
- startupidele
- SaaS-teenustele
- ettevõtetele, kes arendavad toodet koos kasutajatega

---

## 🏗 Arhitektuuri põhjendus

### Frontend
- **Next.js**
- **TypeScript**
- **Tailwind CSS**

👉 Valiku põhjendus:
- Next.js võimaldab kiiret ja skaleeritavat frontend arhitektuuri
- TypeScript parandab koodi usaldusväärsust
- Tailwind CSS võimaldab kiiret ja ühtlast UI arendust

---

### Backend
- **PocketBase**

👉 Valiku põhjendus:
- sisseehitatud andmebaas
- valmis autentimine
- admin-paneel
- ideaalne MVP ja SaaS rakenduste jaoks

---

## 🔗 Töötavad lingid

- 🌐 Frontend: `http://localhost:3000`
- 🛠 PocketBase Admin: `http://127.0.0.1:8090/_/`

---

## ⚙️ Paigaldusjuhend

```bash
# 1. Clone repo
git clone https://github.com/kichatik/Pulse-Deck.git
cd Feedback-Board

# 2. Install dependencies
npm install