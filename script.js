// ==============================
// 10 KUNLIK MOTIVATSION MASLAHATLAR
// ==============================
const dailyTips = [
  { day: 1, tip: "HTML va CSS asoslarini o‘rganing", advice: "Kichik qadamlar bilan boshlang!" },
  { day: 1, tip: "JavaScript asoslarini o‘rganing", advice: "Doimiy mashq qiling!" },
  { day: 2, tip: "Git va GitHub bilan ishlashni o‘rganing", advice: "Loyihalarni version control qiling." },
  { day: 3, tip: "Responsive dizayn asoslari", advice: "Mobil foydalanuvchilarni unutmang." },
  { day: 4, tip: "ES6 imkoniyatlarini o‘rganing", advice: "Modern JS samarali kod yozishga yordam beradi." },
  { day: 5, tip: "DOM manipulyatsiyasi bilan ishlash", advice: "Web sahifani dinamik qiling." },
  { day: 6, tip: "API bilan ishlashni o‘rganing", advice: "Serverdan ma’lumot olishni mashq qiling." },
  { day: 7, tip: "Asinxron JavaScript (async/await)", advice: "Kodlarni samarali boshqaring." },
  { day: 8, tip: "Frontend va Backend o‘rtasidagi aloqani tushuning", advice: "To‘liq jarayonni bilish foydali." },
  { day: 9, tip: "Portfolio sayt yarating!", advice: "O‘rganganlaringizni amalda qo‘llang!" }
];

// ==============================
// RANGLAR MASSIVI
// ==============================
const colors = [
  "#00fffc","#ff00ff","#ff6a00","#00ff6a",
  "#ff1493","#00ffff","#7cfc00","#ff4500",
  "#00fa9a","#ff6347"
];

// ==============================
// DASHBOARD ELEMENT
// ==============================
const dashboard = document.querySelector('.dashboard-cards');
const dailyCard = document.createElement('div');
dailyCard.classList.add('card');
dashboard.appendChild(dailyCard);

// ==============================
// CURRENT DAY LOCAL STORAGE bilan
// ==============================
let currentDay = localStorage.getItem('currentDay') 
  ? parseInt(localStorage.getItem('currentDay')) 
  : 0;

// ==============================
// FUNKSIYA: KUNNI KO‘RISH
// ==============================
function showDay(dayIndex){
  if(dayIndex < dailyTips.length){
    const dayInfo = dailyTips[dayIndex];
    dailyCard.innerHTML = `
      <h3>🌟 ${dayInfo.day}-kun 🌟</h3>
      <p><b>${dayInfo.tip}</b></p>
      <p><i>${dayInfo.advice}</i></p>
    `;

    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    dailyCard.style.background = `linear-gradient(145deg, ${randomColor}, #000)`;
    dailyCard.style.boxShadow = `0 0 20px ${randomColor}, 0 0 40px ${randomColor}, 0 0 60px ${randomColor}`;
    dailyCard.classList.add("fade-in");
    setTimeout(() => dailyCard.classList.remove("fade-in"), 600);
  } else {
    dailyCard.innerHTML = `
      <h3>🎉 Tabriklaymiz! 🎉</h3>
      <p>10 kunlik IT va motivatsion dastur tugadi!</p>
      <p><i>Endi yangi bosqichga o‘tish vaqti!</i></p>
    `;
    dailyCard.style.background = "linear-gradient(145deg, #28a745, #85e085)";
    dailyCard.style.boxShadow = "0 0 20px #28a745, 0 0 40px #85e085";
  }
}

// ==============================
// HAR KUNDA AVTOMATIK YANGILANISH
// ==============================
function autoNextDay(){
  const lastVisit = localStorage.getItem('lastVisit');
  const now = new Date();

  // Har 24 soatda keyingi kunga o‘tish
  if(!lastVisit || (now - new Date(lastVisit)) >= 24*60*60*1000){
    if(currentDay < dailyTips.length) currentDay++;
    localStorage.setItem('currentDay', currentDay);
    localStorage.setItem('lastVisit', now);
  }

  showDay(currentDay);
}

// ==============================
// BOSISHDA KUNNI QAYTA KO‘RISH
// ==============================
dailyCard.addEventListener('click', () => showDay(currentDay));

// ==============================
// SAHIFA OCHILGANDA BOSHLASH
// ==============================
autoNextDay();
