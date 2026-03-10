// main.js – AI chat interfeysi, ChatGPT uslubida javoblar, navigatsiya
document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // FADE-IN obsever
  const faders = document.querySelectorAll('.fade-in, .fade-in-delay');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
    });
  }, { threshold: 0.2 });
  faders.forEach(el => observer.observe(el));

  // elementlar
  const startBtns = [document.getElementById('getStartedBtn'), document.getElementById('heroStartBtn')];
  const cardsSection = document.getElementById('cards-section');
  const subjectCards = document.querySelectorAll('.subject-card');
  const chatSections = {
    english: document.getElementById('english-chat'),
    math: document.getElementById('math-chat'),
    history: document.getElementById('history-chat')
  };
  const closeChatBtns = document.querySelectorAll('.close-chat');
  const backToCardsBtn = document.getElementById('backToCards');
  const secondaryBackBtn = document.querySelector('.secondary-btn');

  // barcha chatlarni yashirish, cards sectionni ko‘rsatish
  function showCardsOnly() {
    Object.values(chatSections).forEach(sec => { if (sec) sec.style.display = 'none'; });
    cardsSection.style.display = 'block';
    if (backToCardsBtn) backToCardsBtn.style.display = 'none';
    // scroollni cards sectionga olib borish shart emas, lekin hohlagan bo‘lsa
  }

  // boshlash tugmalari -> cards section silliq
  startBtns.forEach(btn => {
    if (btn) btn.addEventListener('click', () => {
      cardsSection.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // karta bosilganda tegishli chatni ochish
  subjectCards.forEach(card => {
    card.addEventListener('click', (e) => {
      const subject = card.dataset.subject; // 'english', 'math', 'history'
      if (subject && chatSections[subject]) {
        // barcha chatlarni yashir
        Object.values(chatSections).forEach(sec => { if (sec) sec.style.display = 'none'; });
        // kerakli chatni ko‘rsat
        chatSections[subject].style.display = 'flex'; // flex (section)
        cardsSection.style.display = 'none'; // kartalarni yashir
        if (backToCardsBtn) backToCardsBtn.style.display = 'block';
        // chatga silliq skroll
        chatSections[subject].scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // close tugmalari (x) -> cards ga qaytish
  closeChatBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      showCardsOnly();
      cardsSection.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // "Boshqa fanga o‘tish" tugmasi
  if (secondaryBackBtn) {
    secondaryBackBtn.addEventListener('click', () => {
      showCardsOnly();
      cardsSection.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // CHAT JAVOBLARI (AI – ChatGPT uslubida o‘ylangan, tushunarli)
  const sendButtons = document.querySelectorAll('.send-btn');
  sendButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const subject = btn.dataset.subject;
      const input = document.getElementById(`${subject}Input`);
      if (!input) return;
      const question = input.value.trim();
      if (question === '') return;

      const messagesDiv = document.getElementById(`${subject}Messages`);
      if (!messagesDiv) return;

      // foydalanuvchi xabari
      const userMsg = document.createElement('div');
      userMsg.classList.add('message', 'user');
      userMsg.innerText = question;
      messagesDiv.appendChild(userMsg);

      // AI javobi (o‘ylangan, insonga o‘xshab)
      const aiReply = document.createElement('div');
      aiReply.classList.add('message', 'ai');
      aiReply.innerText = generateSmartResponse(question, subject);
      messagesDiv.appendChild(aiReply);

      // scroll down
      messagesDiv.scrollTop = messagesDiv.scrollHeight;
      input.value = '';
    });
  });

  // inputda Enter
  ['english', 'math', 'history'].forEach(sub => {
    const inp = document.getElementById(`${sub}Input`);
    if (inp) {
      inp.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          const btn = document.querySelector(`.send-btn[data-subject="${sub}"]`);
          if (btn) btn.click();
        }
      });
    }
  });

  // INSONSIY JAVOB GENERATORI (keng qamrovli, ChatGPTga o‘xshash)
  function generateSmartResponse(question, subject) {
    const q = question.toLowerCase();

    if (subject === 'english') {
      if (q.includes('ielts') || q.includes('band')) {
        return "IELTS 5 → 9 bosqichma-bosqich: 1) Har kuni 30 daqiqa listening (BBC, TED). 2) Reading: maqolalar o‘qing, kalit so‘zlarni toping. 3) Writing: task 1 va task 2 namunalarini tahlil qiling. 4) Speaking: o‘zingiz bilan ingliz tilida suhbatlashing. Muhimi: grammar xatolarni kamaytirish.";
      }
      if (q.includes('grammar') || q.includes('grammatika')) {
        return "Grammar asoslari: Present Simple (I do), Present Continuous (I am doing), Past Simple (I did), Present Perfect (I have done). Qaysi mavzu sizni qiynayapti? Misol keltiring, tushuntiraman.";
      }
      if (q.includes('speaking')) {
        return "Speaking uchun mashq: har kuni 1-2 daqiqa oddiy mavzuda (oilangiz, sevimli mashg‘ulot) ingliz tilida gapiring. IELTS speaking part 2 da berilgan kartochka bo‘yicha 2 daqiqa gapirish kerak. Javobni tuzilishi: introduction, main points, conclusion.";
      }
      if (q.includes('vocabulary') || q.includes('so‘z')) {
        return "Vocabulary boyitish: yangi so‘zlarni kontekst bilan o‘rganing. Masalan, 'ubiquitous' so‘zi – hamma joyda uchraydigan. Shu so‘z ishtirokida 3 ta gap tuzing. Kuniga 10 ta so‘z yozib, ularni ishlatishga harakat qiling.";
      }
      return "English AI: Savolingizga batafsil javob berishga tayyorman. IELTS, grammar, speaking, vocabulary – mavzuni aniqroq yozing.";
    }

    if (subject === 'math') {
      if (q.includes('tenglama') || q.includes('equation') || q.includes('x')) {
        if (q.includes('x²') || q.includes('x^2')) {
          return "Kvadrat tenglama: ax² + bx + c = 0. Misol: x² - 5x + 6 = 0. Diskriminant D = b² - 4ac = 25 - 24 = 1. Ildizlar: x = (5 ± 1)/2 → x₁ = 3, x₂ = 2. Tushunarli bo‘ldimi?";
        }
        return "Chiziqli tenglama: 2x + 3 = 7 → 2x = 4 → x = 2. Agar murakkabroq bo‘lsa, yozing.";
      }
      if (q.includes('algebra')) {
        return "Algebra – o‘zgaruvchilar bilan ishlash. Qisqa ko‘paytirish formulalari: (a±b)² = a² ± 2ab + b². (a+b)(a-b)=a²-b². Qaysi mavzuda yordam kerak?";
      }
      if (q.includes('kasr') || q.includes('fraction')) {
        return "Kasrlarni qo‘shish: umumiy maxraj topiladi. Masalan: 1/2 + 1/3 = 3/6 + 2/6 = 5/6. Ko‘paytirish: suratni suratga, maxrajni maxrajga. 2/3 * 3/5 = 6/15 = 2/5.";
      }
      return "Math AI: algebra, tenglama, kasrlar, geometriya. Savolingizni aniq yozing – tushuntirib beraman.";
    }

    if (subject === 'history') {
      if (q.includes('ikkinchi jahon') || q.includes('world war ii') || q.includes('2-jahon')) {
        return "Ikkinchi jahon urushi (1939-1945). Sabablari: Versal shartnomasining og‘ir shartlari, fashizmning kuchayishi, Gitlerning ekspansiyasi. Asosiy qatnashchilar: Ittifoqchilar (SSSR, AQSh, Buyuk Britaniya) va “O‘q” davlatlari (Germaniya, Italiya, Yaponiya). Natijada 70-85 million kishi halok bo‘lgan.";
      }
      if (q.includes('amir temur') || q.includes('tamerlan')) {
        return "Amir Temur (1336-1405) – buyuk sarkarda va davlat arbobi. Markaziy Osiyoda Temuriylar imperiyasiga asos solgan. Poytaxti Samarqand. Uzoq yurishlar natijasida Eron, Kavkaz, Hindiston, Turkiyani bosib olgan. Ilm-fan va madaniyat homiysi.";
      }
      if (q.includes('sovet') || q.includes('sssr')) {
        return "Sovet Ittifoqi (1922-1991) – sotsialistik davlat. 1917 yil oktyabr inqilobidan keyin tuzilgan. Iqtisodiyot markazlashtirilgan, bir partiyali tuzum. Ikkinchi jahon urushida katta rol o‘ynagan. 1991 yilda parchalandi.";
      }
      return "History AI: Qiziqarli mavzu tanlang. Masalan: 'Qadimgi Misr', 'Buyuk Ipak yo‘li', 'Jaloliddin Manguberdi' – yozing, sodda tilda tushuntiraman.";
    }
    return "Salom! Men AI yordamchi. Iltimos, savolingizni aniqroq yozing.";
  }

  // mobil menyu (ixtiyoriy)
  const mobileIcon = document.querySelector('.mobile-menu-icon');
  if (mobileIcon) {
    mobileIcon.addEventListener('click', () => {
      alert('📱 Mobil menyu ishlab chiqilmoqda. Iltimos, kompyuter versiyasidan foydalaning.');
    });
  }
});