const questions = [
  { q: "คุณเป็นคนแบบไหน?", a: [
    { text: "เป็นผู้นำ", type: "lion" },
    { text: "ใจร้อน", type: "tiger" },
    { text: "ใจดี", type: "dog" },
    { text: "เงียบ ๆ", type: "owl" }
  ]},

  { q: "เวลาว่างคุณชอบอะไร?", a: [
    { text: "นอน", type: "cat" },
    { text: "เที่ยว", type: "dolphin" },
    { text: "ทำงาน", type: "elephant" },
    { text: "อ่านหนังสือ", type: "owl" }
  ]},

  { q: "คุณชอบอยู่แบบไหน?", a: [
    { text: "คนเยอะ", type: "dog" },
    { text: "เงียบ", type: "cat" },
    { text: "อิสระ", type: "fox" },
    { text: "โดดเด่น", type: "lion" }
  ]},

  { q: "นิสัยคุณเป็นยังไง?", a: [
    { text: "ฉลาด", type: "dolphin" },
    { text: "แข็งแรง", type: "elephant" },
    { text: "ดุ", type: "tiger" },
    { text: "ขี้เล่น", type: "dog" }
  ]},

  { q: "คุณแก้ปัญหาแบบไหน?", a: [
    { text: "คิดก่อน", type: "owl" },
    { text: "ลุยเลย", type: "tiger" },
    { text: "ขอความช่วยเหลือ", type: "dog" },
    { text: "เอาตัวรอด", type: "fox" }
  ]},

  { q: "ความฝันของคุณคือ?", a: [
    { text: "ความสำเร็จ", type: "lion" },
    { text: "อิสระ", type: "dolphin" },
    { text: "ครอบครัว", type: "elephant" },
    { text: "ชีวิตสบาย ๆ", type: "cat" }
  ]}
];

let index = 0;
let score = {};
let selectedAnswers = [];

// แสดงคำถาม
function showQuestion() {

  let q = questions[index];

  document.getElementById("question").innerText = q.q;

  let html = "";

  q.a.forEach(item => {
    html += `
      <button onclick="selectAnswer('${item.type}', this)">
        ${item.text}
      </button>
    `;
  });

  document.getElementById("answers").innerHTML = html;

  // ถ้าเคยเลือกไว้แล้วให้แสดงสีเดิม
  if (selectedAnswers[index]) {

    const buttons =
      document.querySelectorAll("#answers button");

    q.a.forEach((item, i) => {

      if (item.type === selectedAnswers[index]) {
        buttons[i].classList.add("selected");
      }

    });
  }
}

// เลือกคำตอบ
function selectAnswer(type, btn) {

  // ถ้าเคยตอบข้อนี้แล้ว
  if (selectedAnswers[index]) {

    let oldType = selectedAnswers[index];

    score[oldType]--;

  }

  // บันทึกคำตอบใหม่
  selectedAnswers[index] = type;

  // เพิ่มคะแนน
  score[type] = (score[type] || 0) + 1;

  // ลบ selected เก่า
  document.querySelectorAll("#answers button")
    .forEach(b => b.classList.remove("selected"));

  // ใส่ selected ใหม่
  btn.classList.add("selected");
}

// ไปข้อถัดไป
function nextQuestion() {

  // ถ้ายังไม่ได้ตอบ
  if (!selectedAnswers[index]) {
    alert("กรุณาเลือกคำตอบก่อน");
    return;
  }

  index++;

  if (index < questions.length) {

    showQuestion();

  } else {

    showResult();

  }
}

// แสดงผลลัพธ์
function showResult() {

  document.querySelector(".box").style.display = "none";

  let best = Object.keys(score).reduce((a, b) =>
    score[a] > score[b] ? a : b
  );

  const animals = {

    lion: {
      name: "🦁 สิงโต",
  img: "https://upload.wikimedia.org/wikipedia/commons/7/73/Lion_waiting_in_Namibia.jpg",
      desc: "คุณคือคนที่มีภาวะผู้นำอยู่ในตัวสูงมาก เป็นคนกล้าคิด กล้าตัดสินใจ และไม่กลัวความท้าทาย เวลามีปัญหาหรือสถานการณ์กดดัน คุณมักเป็นคนที่ยืนอยู่แถวหน้าและพยายามจัดการทุกอย่างให้ดีที่สุด คนรอบตัวมักมองว่าคุณเป็นคนเก่ง น่าเชื่อถือ และมีพลังบางอย่างที่ทำให้คนรู้สึกอุ่นใจเวลาอยู่ใกล้"
    },

    tiger: {
      name: "🐯 เสือ",
      img: "https://www.bgrimmpower.com/storage/content/sustainability/environment/biodiversity/highlight-project-1/20240402-bgrim-save-tigers-img.jpg",
      desc: "คุณเป็นคนที่เต็มไปด้วยพลัง ความมั่นใจ และความเด็ดขาด คุณไม่ชอบความลังเลและมักตัดสินใจรวดเร็วเมื่อรู้ว่าตัวเองต้องการอะไร คุณจริงจังกับเป้าหมาย และพร้อมลุยทุกสถานการณ์เพื่อให้ได้สิ่งที่ต้องการ"
    },

    elephant: {
      name: "🐘 ช้าง",
      img: "https://static.thairath.co.th/media/dFQROr7oWzulq5Fa5LRHTKqPygxVCZouHIfNNAelgtCS6itBmiAiLLhqS22wN1PBQPf.jpg",
      desc: "คุณเป็นคนใจดี อดทน และมีความรับผิดชอบสูงมาก คุณเป็นเหมือนเสาหลักที่คนรอบตัวสามารถพึ่งพาได้เสมอ ไม่ว่าจะเรื่องเล็กหรือเรื่องใหญ่ คุณให้ความสำคัญกับครอบครัวและความสัมพันธ์มาก"
    },

    dog: {
      name: "🐶 สุนัข",
      img: "https://thonglorpet.com/_content_images/petdiary/S0432.jpg.webp?vs=20250820105318",
      desc: "คุณเป็นคนซื่อสัตย์ จริงใจ และเข้ากับคนอื่นได้ง่ายมาก คุณทำให้คนรอบตัวรู้สึกสบายใจและอบอุ่นเสมอ และเป็นคนที่พร้อมอยู่เคียงข้างคนสำคัญในทุกช่วงเวลา"
    },

    cat: {
      name: "🐱 แมว",
      img: "https://static.thairath.co.th/media/dFQROr7oWzulq5Fa5K4BG1afANvfhsI0uwEO1wESf5Dm1X5LR7R5LlRAwXQ0J9ss3pz.jpg",
      desc: "คุณเป็นคนรักอิสระ มีโลกส่วนตัว และชอบใช้ชีวิตในแบบของตัวเอง ถึงแม้ภายนอกจะดูนิ่ง ๆ แต่จริง ๆ แล้วคุณเป็นคนที่ละเอียดอ่อนและมีเสน่ห์เฉพาะตัวมาก"
    },

    dolphin: {
      name: "🐬 โลมา",
      img: "https://res.klook.com/image/upload/w_750,h_469,c_fill,q_85/w_80,x_15,y_15,g_south_west,l_Klook_water_br_trans_yhcmh3/activities/bhaptlghpbxfx1etvrhq.jpg",
      desc: "คุณเป็นคนสดใส ฉลาด และเต็มไปด้วยพลังบวก คุณเข้ากับคนอื่นได้ง่าย มีเสน่ห์ในการพูดคุย และมักทำให้บรรยากาศรอบตัวสนุกขึ้นอยู่เสมอ"
    },

    owl: {
      name: "🦉 นกฮูก",
      img: "https://img.salehere.co.th/p/1200x0/2022/01/22/dzzepe2pwnie.jpg",
      desc: "คุณเป็นคนที่มีความคิดลึกซึ้ง สุขุม และรอบคอบมาก คุณมักคิดก่อนพูดและวิเคราะห์สถานการณ์ได้ดี ทำให้หลายคนมาขอคำปรึกษาจากคุณเสมอ"
    },

    fox: {
      name: "🦊 จิ้งจอก",
      img: "https://www.xinhuathai.com/wp-content/uploads/2023/03/CbkthzH007012_20230330_CBMFN0A007-scaled.jpg",
      desc: "คุณเป็นคนฉลาด มีไหวพริบ และปรับตัวเก่งมาก คุณรู้วิธีเอาตัวรอดในสถานการณ์ต่าง ๆ และมักมองเห็นทางออกที่คนอื่นไม่ทันสังเกต"
    }

  };

  document.getElementById("result").innerText =
    animals[best].name;

  document.getElementById("resultDetail").innerHTML = `
    <div class="result-card">

      <img src="${animals[best].img}">

      <div class="result-title">
        ${animals[best].name}
      </div>

      <div class="result-desc">
        ${animals[best].desc}
      </div>

      <button class="btn-restart"
        onclick="location.reload()">

        เล่นอีกครั้ง

      </button>

    </div>
  `;
}

// เริ่มต้น
showQuestion();