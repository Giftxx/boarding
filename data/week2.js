window.DAYS = window.DAYS || [];
window.DAYS.push(
  { day: 8, title: "อัปเดตความคืบหน้างาน", items: [
    { th: "(หัวหน้าสั่งงานในแชต) ได้ เดี๋ยวจัดการเลย", en: "On it!", alts: ["I'm on it.", "Sure, I'm on it."], chunk: "on it", mean: "กำลังทำให้อยู่", note: "ตอบรับงานสั้นๆ ใน Slack ดูกระตือรือร้น" },
    { th: "หน้า login ใกล้เสร็จแล้ว", en: "I'm almost done with the login page.", alts: ["The login page is almost done."], chunk: "almost done", mean: "ใกล้เสร็จแล้ว", note: "อัปเดตสั้นๆ ตอน standup" },
    { th: "(standup) ตอนนี้ทำ API อยู่", en: "I'm working on the API right now.", alts: ["Right now I'm working on the API."], chunk: "i'm working on", mean: "กำลังทำ...อยู่", note: "ประโยคเปิด standup ใช้ working on ไม่ใช่ doing" },
    { th: "บอกไว้ก่อนนะ คืนนี้จะ deploy", en: "Just a heads-up, we're deploying tonight.", alts: ["Just a heads-up, the deploy is tonight."], chunk: "just a heads-up", mean: "แจ้งไว้ก่อนนะ", note: "เตือนทีมล่วงหน้า ไม่ใช่ข่าวร้าย" },
    { th: "ย้ายระบบตอนนี้ยังไม่มีปัญหาอะไร", en: "So far so good with the migration.", alts: ["The migration is so far so good."], chunk: "so far so good", mean: "ตอนนี้ยังไปได้ดี", note: "ตอบตอนถูกถามว่างานเป็นไง ยังไม่จบแต่ราบรื่น" },
    { th: "งานยังเป็นไปตามแผน ส่งศุกร์ได้", en: "We're on track for Friday.", alts: ["We're still on track for Friday."], chunk: "on track", mean: "ตามแผน / ทันกำหนด", note: "คำมาตรฐานเวลาบอกว่าไม่หลุดแผน" },
    { th: "วันนี้ dashboard คืบไปเยอะพอสมควร", en: "I made some progress on the dashboard today.", alts: ["I made some progress on the dashboard."], chunk: "made some progress", mean: "คืบหน้าไปบ้างแล้ว", note: "อย่าพูด I did progress ใช้ make progress" },
    { th: "เซิร์ฟเวอร์ใหม่ใช้งานได้แล้ว", en: "The new server is up and running.", alts: ["The new server's up and running."], chunk: "up and running", mean: "ใช้งานได้แล้ว", note: "ระบบ/เว็บพร้อมใช้งานแล้ว ใช้บ่อยมากในทีม dev" },
    { th: "งานช้ากว่าแผนไปนิดหน่อย", en: "We're a bit behind schedule.", alts: ["We're a little behind schedule.", "I'm a bit behind schedule."], chunk: "behind schedule", mean: "ช้ากว่ากำหนด", note: "บอกตรงๆ แต่สุภาพว่างานล่าช้า" },
    { th: "วันนี้จะปิดงานเทสให้จบ", en: "I'll wrap up the tests today.", alts: ["I'm going to wrap up the tests today."], chunk: "wrap up", mean: "ปิดงาน / สรุปจบ", note: "wrap up = เก็บงานให้จบ ใช้กับประชุมก็ได้" }
  ]},
  { day: 9, title: "ประชุม ขอพูด ไม่เข้าใจ ขอให้พูดซ้ำ", items: [
    { th: "ได้ยินเสียงไหม", en: "Can you hear me okay?", alts: ["Can you hear me?"], chunk: "can you hear me", mean: "ได้ยินไหม", note: "ประโยคแรกของทุกคอล" },
    { th: "เหมือนคุณยังปิดไมค์อยู่นะ", en: "I think you're on mute.", alts: ["You're on mute."], chunk: "you're on mute", mean: "คุณปิดไมค์อยู่", note: "บอกคนที่พูดแต่ไม่มีเสียง" },
    { th: "เดี๋ยวแชร์จอให้ดูนะ", en: "Let me share my screen.", alts: ["I'll share my screen."], chunk: "share my screen", mean: "แชร์จอ", note: "ใช้ share my screen ไม่ใช่ share my monitor" },
    { th: "ขอโทษ พูดอีกทีได้ไหม", en: "Sorry, can you say that again?", alts: ["Could you say that again?", "Can you say that again?"], chunk: "say that again", mean: "พูดอีกทีได้ไหม", note: "สุภาพกว่าพูดแค่ What?" },
    { th: "เสียงขาดๆ หายๆ นะ", en: "You're breaking up a little.", alts: ["Sorry, you're breaking up."], chunk: "breaking up", mean: "เสียงขาดๆ หายๆ", note: "เน็ตกระตุก เสียงขาด ไม่ได้แปลว่าเลิกกัน" },
    { th: "ขอแทรกตรงนี้หน่อยได้ไหม", en: "Can I jump in here?", alts: ["Sorry, can I jump in here?", "Can I jump in for a sec?"], chunk: "can i jump in", mean: "ขอพูดแทรกหน่อย", note: "ขอพูดกลางประชุมแบบไม่เสียมารยาท" },
    { th: "ขอโทษ ตรงนั้นตามไม่ทัน งงเลย", en: "Sorry, you lost me there.", alts: ["You lost me there."], chunk: "you lost me", mean: "ตามไม่ทันแล้ว / งง", note: "บอกว่าไม่เข้าใจโดยไม่ต้องพูด I don't understand" },
    { th: "ขอเช็กให้ชัวร์ ส่งวันจันทร์ใช่ไหม", en: "Just to clarify, it's due Monday?", alts: ["Just to clarify, is it due Monday?"], chunk: "just to clarify", mean: "ขอทวนให้ชัดหน่อย", note: "ทวนความเข้าใจก่อนจบประชุม" },
    { th: "ย้อนกลับไปสไลด์ที่แล้วได้ไหม", en: "Can we go back to the last slide?", alts: ["Could we go back to the last slide?"], chunk: "go back to", mean: "ย้อนกลับไปที่...", note: "ใช้ the last slide ไม่ใช่ the before slide" },
    { th: "เรื่องนี้เดี๋ยวคุยกันนอกรอบนะ", en: "Let's take this offline.", alts: ["Maybe we can take this offline."], chunk: "take this offline", mean: "ไว้คุยกันต่อนอกรอบ", note: "ตัดเรื่องยาวออกจากประชุมใหญ่ ไม่ได้แปลว่าปิดเน็ต" }
  ]},
  { day: 10, title: "ขอเวลา เดดไลน์", items: [
    { th: "งานนี้ต้องส่งเมื่อไหร่", en: "When's the deadline for this?", alts: ["When's the deadline?"], chunk: "when's the deadline", mean: "ต้องเสร็จเมื่อไหร่", note: "ถามก่อนรับงานทุกครั้ง" },
    { th: "ไม่รีบนะ ค่อยๆ ทำ", en: "No rush, take your time.", alts: ["No rush."], chunk: "no rush", mean: "ไม่รีบ", note: "บอกเพื่อนร่วมงานว่าไม่ต้องกดดัน" },
    { th: "เดี๋ยวส่งให้ภายในวันนี้", en: "I'll send it by end of day.", alts: ["I'll have it done by end of day."], chunk: "by end of day", short: "by EOD", mean: "ภายในวันนี้ (เลิกงาน)", note: "ในแชตมักย่อว่า EOD" },
    { th: "ขอเวลาเพิ่มอีกนิดได้ไหม", en: "Can I get a bit more time?", alts: ["I need a bit more time.", "Could I have a bit more time?"], chunk: "a bit more time", mean: "ขอเวลาอีกหน่อย", note: "ขอเวลาแบบนุ่มๆ ไม่ดูโยนงาน" },
    { th: "พรุ่งนี้เช้ามาส่งให้เป็นอย่างแรกเลย", en: "I'll send it first thing tomorrow.", alts: ["I'll get it to you first thing tomorrow."], chunk: "first thing tomorrow", short: "first thing tmr", mean: "พรุ่งนี้เช้าเลย", note: "= เช้าพรุ่งนี้ทันทีที่เริ่มงาน" },
    { th: "เดี๋ยวรีบแก้ให้เร็วที่สุดเท่าที่ทำได้", en: "I'll fix it as soon as I can.", alts: ["I'll get to it as soon as I can."], chunk: "as soon as i can", mean: "เร็วที่สุดเท่าที่ทำได้", note: "นุ่มกว่า ASAP ที่ฟังเหมือนสั่ง" },
    { th: "เดดไลน์งานนี้กระชั้นมาก", en: "We're on a tight deadline.", alts: ["It's a tight deadline."], chunk: "tight deadline", mean: "เวลากระชั้น", note: "tight ไม่ใช่ short deadline" },
    { th: "ศุกร์นี้ทำทันไหม ไหวหรือเปล่า", en: "Is that doable by Friday?", alts: ["Is that doable for you?"], chunk: "is that doable", mean: "ทำทันไหม / ทำได้ไหม", note: "ถามแบบเปิดให้อีกฝ่ายปฏิเสธได้" },
    { th: "เลื่อนวันปล่อยออกไปได้ไหม", en: "Can we push back the release?", alts: ["Could we push back the release date?"], chunk: "push back", mean: "เลื่อน / ขอค้าน", note: "push back = เลื่อนออกไป ไม่ใช่ผลักกลับ" },
    { th: "ช่วงนี้งานล้นมือมาก", en: "I have a lot on my plate right now.", alts: ["I've got a lot on my plate."], chunk: "a lot on my plate", mean: "งานล้นมือ", note: "ปฏิเสธงานเพิ่มแบบสุภาพ ไม่เกี่ยวกับอาหาร" }
  ]},
  { day: 11, title: "ปัญหา บั๊ก การแก้", items: [
    { th: "ปุ่ม login กดแล้วไม่ทำงาน", en: "The login button isn't working.", alts: ["The login button still isn't working."], chunk: "isn't working", mean: "ใช้ไม่ได้ / ไม่ทำงาน", note: "อย่าพูด not work ต้องเป็น isn't working" },
    { th: "เว็บล่มอีกแล้ว", en: "The site is down again.", alts: ["Our site is down.", "The site is down."], chunk: "is down", mean: "ล่ม / ใช้ไม่ได้", note: "down = ล่ม ใช้กับเว็บ/เซิร์ฟเวอร์" },
    { th: "เดี๋ยวขอเช็กแป๊บนึง", en: "Let me check.", alts: ["Let me check real quick.", "Hold on, let me check."], chunk: "let me check", mean: "ขอเช็กก่อน", note: "ซื้อเวลาตอนโดนถามแล้วยังไม่รู้คำตอบ" },
    { th: "เดี๋ยวลองไล่หาสาเหตุให้นะ", en: "I'll look into it.", alts: ["Let me look into it."], chunk: "look into it", mean: "จะลองดูให้", note: "ตอบตอนมีคนแจ้งบั๊ก ยังไม่รับปากว่าแก้ได้" },
    { th: "ลองทำตามแล้ว บั๊กไม่ขึ้นเลย", en: "I can't reproduce the bug.", alts: ["I can't reproduce it."], chunk: "can't reproduce", mean: "ทำให้เกิดซ้ำไม่ได้", note: "ศัพท์ dev = ทำให้เกิดซ้ำ ไม่ใช่สืบพันธุ์" },
    { th: "หาเจอแล้วว่าพังเพราะอะไร", en: "I figured out what's wrong.", alts: ["I figured out the problem."], chunk: "figured out", mean: "หาทางออกได้แล้ว", note: "figure out = คิดจนเข้าใจ ใช้บ่อยกว่า solve" },
    { th: "แก้แบบเฉพาะหน้าไปก่อนแล้ว", en: "I pushed a quick fix.", alts: ["I did a quick fix for now."], chunk: "a quick fix", mean: "แก้ขัดไปก่อน", note: "บอกว่ายังไม่ใช่วิธีแก้ถาวร" },
    { th: "ย้อน deploy ล่าสุดกลับไปก่อน", en: "Let's roll back the last deploy.", alts: ["We should roll back the last deploy."], chunk: "roll back", mean: "ย้อนกลับเวอร์ชันเดิม", note: "ใช้ตอน release พังแล้วต้องถอย" },
    { th: "ยังไม่รู้ต้นเหตุจริงๆ เลย", en: "We still don't know the root cause.", alts: ["We haven't found the root cause yet."], chunk: "the root cause", mean: "ต้นเหตุของปัญหา", note: "ใช้ใน postmortem/รายงานบั๊ก" },
    { th: "มีอะไรคืบหน้าจะบอกเรื่อยๆ นะ", en: "I'll keep you posted.", alts: ["I'll keep you posted on this."], chunk: "keep you posted", mean: "จะอัปเดตเรื่อยๆ", note: "ปิดแชตเรื่องบั๊กให้อีกฝ่ายสบายใจ" }
  ]},
  { day: 12, title: "ขอความเห็น ให้ฟีดแบ็ก", items: [
    { th: "ช่วยดูอันนี้ให้หน่อย", en: "Can you take a look at this?", alts: ["Could you take a look at this?"], chunk: "take a look", mean: "ลองดู / ช่วยดูหน่อย", note: "ขอให้ช่วยดูงาน/โค้ด ใช้บ่อยที่สุด" },
    { th: "(รีวิวโค้ด) ดูโอเคแล้ว ผ่าน", en: "Looks good to me!", alts: ["Looks good to me."], chunk: "looks good to me", mean: "ดูแล้วโอเค", note: "ใน PR มักย่อว่า LGTM" },
    { th: "หน้าใหม่ทำดีมาก", en: "Nice work on the new page!", alts: ["Nice work on the new page."], chunk: "nice work", mean: "เยี่ยมเลย", note: "ชมงานเพื่อนร่วมทีมสั้นๆ" },
    { th: "PR เรามีอะไรอยากติไหม", en: "Any feedback on my PR?", alts: ["Do you have any feedback on my PR?"], chunk: "any feedback", mean: "มีคอมเมนต์ไหม", note: "feedback นับไม่ได้ ไม่ต้องเติม s" },
    { th: "ตาดีมาก เราไม่ทันเห็นเลย เดี๋ยวแก้", en: "Good catch, I'll fix it.", alts: ["Good catch, thanks!"], chunk: "good catch", mean: "ตาไวมาก ดีที่เจอ", note: "ตอบตอนคนรีวิวเจอจุดผิด" },
    { th: "ทิ้งคอมเมนต์ไว้สองสามอันนะ", en: "I left a couple of comments.", alts: ["I left a couple of comments on your PR."], chunk: "a couple of comments", mean: "มีคอมเมนต์นิดหน่อย", note: "a couple of = สองสามอัน ไม่ต้องเป๊ะว่าสอง" },
    { th: "มีจุดเล็กๆ แค่จุดเดียว ปุ่มเล็กไปหน่อย", en: "Just one small thing, the button's too small.", alts: ["One small thing, the button is too small."], chunk: "one small thing", mean: "ขอติงนิดนึง", note: "เปิดคำติให้นุ่มลง" },
    { th: "ลองใส่ loading ไว้ด้วยก็ดีนะ", en: "You might want to add a loading state.", alts: ["You might want to add a loader."], chunk: "you might want to", mean: "อาจจะลอง...ดูนะ", note: "แนะนำแบบสุภาพ ไม่ใช่สั่ง You must" },
    { th: "ใครมีไอเดียอะไรเสนอได้เลยนะ", en: "I'm open to suggestions.", alts: ["I'm totally open to suggestions."], chunk: "open to suggestions", mean: "ยินดีรับคำแนะนำ", note: "บอกทีมว่าพร้อมรับฟังความเห็น" },
    { th: "ขอใครช่วยดูอีกคนหน่อย กลัวพลาด", en: "Can I get a second pair of eyes?", alts: ["I could use a second pair of eyes."], chunk: "second pair of eyes", mean: "ช่วยดูอีกแรง", note: "ขอให้คนอื่นช่วยเช็กซ้ำ" }
  ]},
  { day: 13, title: "แชตและอีเมลงาน", items: [
    { th: "ขอถามอะไรนิดนึงเรื่อง API", en: "Quick question about the API.", alts: ["Quick question about the API?", "Hey, quick question about the API."], chunk: "quick question", short: "qq", mean: "ขอถามอะไรหน่อย", note: "เปิดแชตใน Slack แบบไม่รบกวนมาก" },
    { th: "มีคำถามอะไรบอกได้เลยนะ", en: "Let me know if you have questions.", alts: ["Let me know if you have any questions."], chunk: "let me know if", short: "lmk if", mean: "ถ้า...บอกได้เลย", note: "ปิดท้ายอีเมล/แชตแบบเป็นมิตร" },
    { th: "เดี๋ยวพรุ่งนี้ตอบกลับนะ", en: "I'll get back to you tomorrow.", alts: ["Let me get back to you tomorrow."], chunk: "get back to you", mean: "เดี๋ยวตอบกลับนะ", note: "ซื้อเวลาตอนยังไม่มีคำตอบ" },
    { th: "ขอบคุณที่บอกนะ เดี๋ยวจัดการ", en: "Thanks for letting me know.", alts: ["Thanks for letting me know, I'll handle it."], chunk: "thanks for letting me know", short: "thx for letting me know", mean: "ขอบคุณที่บอก", note: "ตอบตอนมีคนแจ้งเรื่อง ใช้บ่อยมากใน Slack" },
    { th: "ดีไซน์ไปถึงไหนแล้ว มีอัปเดตไหม", en: "Any update on the design?", alts: ["Is there any update on the design?"], chunk: "any update on", mean: "มีอัปเดตเรื่อง...ไหม", note: "ทวงงานแบบสุภาพ" },
    { th: "ว่างๆ ช่วยดูอันนี้ทีนะ ไม่รีบ", en: "Can you check this when you get a chance?", alts: ["Take a look when you get a chance."], chunk: "when you get a chance", mean: "ถ้าว่างเมื่อไหร่", note: "ขอแบบไม่กดดัน อีกฝ่ายตอบช้าได้" },
    { th: "รายละเอียดอยู่ในไฟล์แนบ", en: "Please see attached for details.", alts: ["Please see attached."], chunk: "see attached", mean: "ตามไฟล์แนบ", note: "สำนวนอีเมล ไม่ต้องมี file ต่อท้าย" },
    { th: "ขอตามเรื่องอีเมลที่ส่งไปคราวก่อน", en: "Just following up on my last email.", alts: ["I'm following up on my last email."], chunk: "following up on", mean: "ขอตามเรื่อง...", note: "ทวงอีเมลแบบมืออาชีพ" },
    { th: "เดี๋ยวดึง designer เข้ามาในเธรดด้วย", en: "I'll loop in the designer.", alts: ["Let me loop in the designer."], chunk: "loop in", mean: "ดึง...มาร่วมด้วย", note: "= ดึงคนเข้ามาในแชต/อีเมล" },
    { th: "เรื่องนี้อาทิตย์หน้าค่อยกลับมาคุยกัน", en: "Let's circle back next week.", alts: ["Can we circle back next week?"], chunk: "circle back", mean: "ไว้ค่อยกลับมาคุย", note: "พักเรื่องไว้ก่อนแล้วค่อยกลับมาคุย" }
  ]},
  { day: 14, title: "ทำงานกับทีม มอบหมาย ช่วยกัน", items: [
    { th: "ศุกร์นี้ลา ช่วยดูงานแทนหน่อยได้ไหม", en: "Can you cover for me on Friday?", alts: ["Could you cover for me on Friday?"], chunk: "cover for me", mean: "ช่วยทำแทนหน่อย", note: "ขอให้ทำงานแทนตอนเราไม่อยู่" },
    { th: "ฝากเทสด้วยนะ", en: "Can you take care of the tests?", alts: ["Could you take care of the tests?"], chunk: "take care of", mean: "จัดการ / ดูแล", note: "มอบหมายงานแบบเป็นกันเอง" },
    { th: "ฝั่ง front end เดี๋ยวเราจัดการเอง", en: "I'll handle the front end.", alts: ["I'll handle the front end part."], chunk: "i'll handle", mean: "เดี๋ยวจัดการเอง", note: "รับงานไปทำเอง ฟังมั่นใจ" },
    { th: "ใครดูแลหน้า payment อยู่", en: "Who's in charge of the payment page?", alts: ["Who's in charge of payments?"], chunk: "in charge of", mean: "รับผิดชอบ / ดูแล", note: "ถามหาคนรับผิดชอบ" },
    { th: "ยินดีช่วยเสมอ มีอะไรเรียกได้", en: "Happy to help anytime.", alts: ["Happy to help!"], chunk: "happy to help", mean: "ยินดีช่วย", note: "ตอบตอนเพื่อนขอบคุณที่ช่วยงาน" },
    { th: "แบ่งงานกันทำดีกว่า", en: "Let's split the work.", alts: ["Why don't we split the work?"], chunk: "split the work", mean: "แบ่งงานกัน", note: "เสนอแบ่งงานในทีม" },
    { th: "(พนักงานใหม่) ยังเรียนรู้ระบบอยู่ ยังไม่คล่อง", en: "I'm still getting up to speed.", alts: ["I'm still getting up to speed on the codebase."], chunk: "getting up to speed", mean: "กำลังเรียนรู้ให้ตามทัน", note: "ประโยคทองช่วงเข้างานใหม่ ไม่ได้แปลว่าเร่งความเร็ว" },
    { th: "ช่วยอธิบายโค้ดส่วนนี้ทีละขั้นให้หน่อยได้ไหม", en: "Could you walk me through this code?", alts: ["Can you walk me through this code?", "Could you walk me through it?"], chunk: "walk me through", mean: "ช่วยอธิบายทีละขั้น", note: "ขอให้อธิบายทีละสเต็ป ไม่เกี่ยวกับการเดิน" },
    { th: "ขอเช็กว่าเราเข้าใจตรงกันนะ", en: "Let's make sure we're on the same page.", alts: ["Just making sure we're on the same page."], chunk: "on the same page", mean: "เข้าใจตรงกัน", note: "ไม่เกี่ยวกับหน้ากระดาษ = เข้าใจตรงกัน" },
    { th: "ไม่ต้องห่วง มีอะไรเราช่วยเอง", en: "Don't worry, I've got your back.", alts: ["I've got your back."], chunk: "got your back", mean: "มีอะไรฉันช่วยเอง", note: "ให้กำลังใจเพื่อนร่วมทีมว่าไม่ได้สู้คนเดียว" }
  ]}
);
