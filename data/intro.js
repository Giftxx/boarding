// "แนะนำตัว": build your own 30-second self-introduction out of chunks already learned.
// Each line is one step: the learner writes (or says) it about themselves; only the chunks are checked.
// en = a model line with a placeholder name/job, tip = what to put in it.
window.INTRO = [
  { id: "i1", kind: "intro", th: "ทักทายทุกคน บอกชื่อ และบอกว่าดีใจที่ได้เจอ", tip: "ใส่ชื่อของคุณ", en: "Hi everyone, I'm Alex. It's great to meet you all.", use: ["meet you all"] },
  { id: "i2", kind: "intro", th: "ขอเล่าเรื่องตัวเองนิดนึง และบอกว่ามาร่วมทีมในตำแหน่งอะไร", tip: "ใส่ตำแหน่งที่ได้", en: "Let me say a bit about myself. I'm joining as a test engineer.", use: ["a bit about myself", "joining as"] },
  { id: "i3", kind: "intro", th: "เล่าว่าเคยทำงานที่ไหน และเคยทำงานแนวไหน", tip: "ใส่ที่ทำงานเดิมและงานที่ทำ", en: "I used to work at a software company, and I worked on web apps.", use: ["used to work at", "worked on"] },
  { id: "i4", kind: "intro", th: "บอกว่ายังใหม่ที่นี่ แต่กำลังเริ่มจับทางได้", tip: "พูดถึงสิ่งที่กำลังเรียนอยู่", en: "I'm still new here, but I'm getting the hang of it.", use: ["still new here", "getting the hang of"] },
  { id: "i5", kind: "intro", th: "ขอถามหน่อยว่าถ้าติดปัญหาควรถามใคร", tip: "ถามเรื่องที่คุณอยากรู้จริง", en: "Mind if I ask a question? If I get stuck, who should I ask?", use: ["mind if i ask", "who should i ask"] },
  { id: "i6", kind: "intro", th: "ปิดท้าย บอกว่าตื่นเต้นที่จะได้ทำงานกับทุกคน", tip: "จบแบบเป็นกันเอง", en: "I'm excited to work with you all. Looking forward to it.", use: ["excited to work with", "looking forward to"] },
];
