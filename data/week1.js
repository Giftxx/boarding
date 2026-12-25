window.DAYS = window.DAYS || [];
window.DAYS.push(
  { day: 1, title: "ทักทาย ถามข่าว", items: [
    { th: "(เจอเพื่อนร่วมงานตอนเช้า) เป็นไงบ้าง", en: "How's it going?", alts: ["Hey, how's it going?"], chunk: "how's it going", mean: "เป็นไงบ้าง", note: "ทักเพื่อนร่วมงานทั่วไป ใช้ได้ทุกวัน" },
    { th: "(ทักใน Slack) เฮ้ ว่าไง", en: "Hey, what's up?", alts: ["What's up?"], chunk: "what's up", short: "sup", mean: "ว่าไง / มีไรป่าว", note: "ทักคนที่สนิทแล้ว ไม่ต้องตอบละเอียด" },
    { th: "(ตอบที่เขาทักว่าไง) ก็ไม่มีอะไรมาก แล้วคุณล่ะ", en: "Not much, you?", alts: ["Not much. What about you?", "Not much, how about you?"], chunk: "not much", mean: "ก็ไม่มีอะไรมาก", note: "คำตอบมาตรฐานของ what's up อย่าตอบ I'm fine" },
    { th: "(วันแรกที่ออฟฟิศ) ยินดีที่ได้รู้จักนะ", en: "Nice to meet you.", alts: ["It's nice to meet you."], chunk: "nice to meet you", mean: "ยินดีที่ได้รู้จัก", note: "ใช้ตอนเจอกันครั้งแรกเท่านั้น ครั้งต่อไปใช้ see" },
    { th: "(เจอคนที่ทำงานรีโมตมานาน) ไม่ได้เจอกันนานเลย", en: "Hey, long time no see!", alts: ["Long time no see!"], chunk: "long time no see", mean: "ไม่เจอกันนานเลย", note: "เจอคนที่ไม่ได้เจอนาน ฟังเป็นกันเอง" },
    { th: "(เจอตัวจริงหลังคุยแต่ในคอล) ดีใจจังที่ได้เจอ", en: "It's so good to see you!", alts: ["Good to see you!", "It's good to see you in person."], chunk: "good to see you", mean: "ดีใจที่ได้เจอ", note: "ใช้กับคนที่รู้จักแล้ว ไม่ใช่ meet" },
    { th: "(เขาถามว่างานเป็นไง) ก็โอเคนะ ไม่มีอะไรให้บ่น", en: "Can't complain.", alts: ["I can't complain.", "Can't complain, really."], chunk: "can't complain", mean: "ก็โอเคนะ ไม่มีอะไรบ่น", note: "ตอบว่าทุกอย่างโอเค ฟังเป็นธรรมชาติกว่า I'm fine" },
    { th: "(เพื่อนร่วมงานกลับจากลาพักร้อน) เป็นไงบ้างช่วงที่ผ่านมา", en: "So how've you been?", alts: ["How've you been?", "How've you been lately?"], chunk: "how've you been", mean: "ช่วงนี้เป็นไงบ้าง", note: "ถามข่าวคนที่ไม่ได้เจอสักพัก" },
    { th: "(คุยตอนพักกินกาแฟ) ช่วงนี้ทำอะไรอยู่บ้าง", en: "What have you been up to?", alts: ["So what have you been up to lately?", "What've you been up to?"], chunk: "been up to", mean: "ช่วงนี้ทำอะไรอยู่", note: "ถามว่าช่วงนี้ยุ่งอะไรอยู่ ชวนคุยต่อได้ยาว" },
    { th: "ว่างๆ ไปกินข้าวเที่ยงคุยกันหน่อยนะ", en: "We should catch up over lunch.", alts: ["Let's catch up over lunch sometime.", "We should catch up sometime."], chunk: "catch up", mean: "คุยอัปเดตกัน", note: "ชวนคุยอัปเดตกัน ใช้สร้างความสนิทกับทีมใหม่" }
  ]},
  { day: 2, title: "นัด มาสาย เลื่อน", items: [
    { th: "(ชวนเพื่อนร่วมงาน) พรุ่งนี้เที่ยงว่างไหม", en: "Are you free for lunch tomorrow?", alts: ["Are you free tomorrow for lunch?"], chunk: "are you free", mean: "ว่างไหม", note: "ชวนแบบตรงๆ ง่ายที่สุด" },
    { th: "(แชตบอกทีม) ออกมาแล้ว กำลังไป", en: "I'm on my way.", alts: ["On my way!", "I'm on my way now."], chunk: "on my way", short: "omw", mean: "กำลังไป / อยู่ระหว่างทาง", note: "แชตบอกว่ากำลังเดินทาง พิมพ์ omw ก็ได้" },
    { th: "โอเค เจอกันที่ร้านนะ", en: "Cool, see you there.", alts: ["See you there!", "Okay, see you there."], chunk: "see you there", short: "cu there", mean: "เจอกันที่นั่น", note: "ปิดแชตตอนนัดเสร็จ" },
    { th: "(Slack หาทีม) โทษที จะเข้าออฟฟิศสายหน่อย", en: "Sorry, I'm running late.", alts: ["I'm running late, sorry.", "Sorry, running late!"], chunk: "running late", mean: "มาสาย / กำลังจะไปสาย", note: "บอกก่อนว่าจะสาย ไม่ใช่ I will late" },
    { th: "รถติดอยู่เลย", en: "I'm stuck in traffic.", alts: ["Sorry, I'm stuck in traffic."], chunk: "stuck in traffic", mean: "รถติดอยู่", note: "ข้ออ้างยอดฮิตในกรุงเทพ ใช้ stuck ไม่ใช่ jam" },
    { th: "อีกสิบนาทีถึงออฟฟิศ", en: "I'll be there in ten minutes.", alts: ["I'll be there in 10.", "Be there in 10 minutes."], chunk: "be there in", mean: "อีก...จะถึง", note: "บอกเวลาถึง ใช้ in + เวลา ไม่ใช่ after" },
    { th: "(นัดคุยกับเพื่อนร่วมงาน) สะดวกกี่โมง", en: "What time works for you?", alts: ["What time works best for you?"], chunk: "what time works", mean: "สะดวกกี่โมง", note: "ถามเวลาแบบสุภาพ ใช้ได้ทั้งเพื่อนและงาน" },
    { th: "โทษที มีเรื่องด่วนเข้ามา ไปไม่ได้แล้ว", en: "Sorry, something came up.", alts: ["Something came up, sorry.", "Sorry, something came up. I can't go."], chunk: "something came up", mean: "มีธุระด่วนเข้ามา", note: "ยกเลิกแบบไม่ต้องอธิบายละเอียด" },
    { th: "ขอเลื่อนคอลออกไปอีกชั่วโมงได้ไหม", en: "Can we push it back an hour?", alts: ["Could we push it back an hour?", "Can we push it back a bit?"], chunk: "push it back", mean: "เลื่อนออกไป", note: "push back = เลื่อนให้ช้าลง ไม่ใช่ผลักกลับ" },
    { th: "(ทีมชวนไปกินหลังเลิกงาน) วันนี้ไม่สะดวก ขอยกไปคราวหน้านะ", en: "Can I take a rain check?", alts: ["Mind if I take a rain check?", "I'll have to take a rain check."], chunk: "take a rain check", mean: "ขอติดไว้ก่อน (ไว้คราวหน้า)", note: "ปฏิเสธคำชวนแต่บอกว่ายังอยากไปวันอื่น" }
  ]},
  { day: 3, title: "ความรู้สึก", items: [
    { th: "(ประชุมยาวมาก) เบื่อมากเลย", en: "I'm so bored.", alts: ["I'm so bored right now."], chunk: "so bored", mean: "เบื่อมาก", note: "อย่าพูด I'm boring ถ้าหมายถึงเบื่อ (แปลว่าเราน่าเบื่อ)" },
    { th: "ตื่นเต้นมาก อยากให้ถึงวันเริ่มงานเร็วๆ", en: "I can't wait to start!", alts: ["I can't wait!", "I just can't wait to start."], chunk: "can't wait", mean: "รอไม่ไหวแล้ว / ตื่นเต้น", note: "ตื่นเต้นรอสิ่งที่จะเกิด ไม่ได้แปลว่ารอไม่ไหว" },
    { th: "(เดโมผ่านแล้ว) โล่งอกไปที", en: "I'm so relieved.", alts: ["Oh, I'm so relieved."], chunk: "so relieved", mean: "โล่งอกมาก", note: "หลังเรื่องที่กังวลผ่านไปด้วยดี" },
    { th: "ช่วงนี้เครียดมาก", en: "I'm so stressed out.", alts: ["I've been so stressed out lately.", "I'm really stressed out."], chunk: "stressed out", mean: "เครียดมาก", note: "เติม out ให้ฟังเหมือนคนพูดจริง" },
    { th: "(บ่นกับเพื่อนร่วมงานตอนเที่ยง) เบื่อฝนแล้ว ตกทุกวันเลย", en: "I'm sick of this rain.", alts: ["I'm so sick of the rain."], chunk: "sick of", mean: "เบื่อ...เต็มทน", note: "sick of = เบื่อจนทนไม่ไหว ไม่ได้แปลว่าป่วย" },
    { th: "ช่วงนี้รู้สึกดาวน์ๆ เศร้าๆ", en: "I've been feeling down lately.", alts: ["I'm feeling down today.", "I've been feeling down."], chunk: "feeling down", mean: "รู้สึกแย่ / ดาวน์", note: "เศร้าแบบเบาๆ ไม่หนักเท่า depressed" },
    { th: "(ทีมชวนไปปาร์ตี้) วันนี้ไม่มีอารมณ์จะออกไปไหนเลย", en: "I'm not in the mood today.", alts: ["I'm not in the mood to go out."], chunk: "not in the mood", mean: "ไม่มีอารมณ์จะ...", note: "ไม่อยากทำอะไรตอนนี้ ปฏิเสธแบบนุ่มๆ" },
    { th: "(หัวหน้าชมงาน) ข้อความนี้ทำให้วันนี้ดีขึ้นเลย", en: "Your message made my day.", alts: ["That made my day!", "You made my day."], chunk: "made my day", mean: "ทำให้วันนี้ดีขึ้นเลย", note: "ขอบคุณเรื่องเล็กๆ ที่ทำให้ดีใจมาก" },
    { th: "(เว็บล่มก่อนเดโม) ตอนนี้ลนมาก ทำไงดี", en: "I'm kind of freaking out.", alts: ["I'm freaking out right now.", "I'm totally freaking out."], chunk: "freaking out", mean: "ตกใจ / ลนลานมาก", note: "ตื่นตระหนก ลน พูดกับเพื่อนร่วมงานที่สนิท" },
    { th: "เสียงเจาะผนังข้างออฟฟิศทำเอาจะบ้าแล้ว", en: "The drilling next door is driving me crazy.", alts: ["This noise is driving me crazy."], chunk: "driving me crazy", mean: "ทำให้ปวดหัว / ประสาทจะกิน", note: "สิ่งที่น่ารำคาญต่อเนื่องจนทนไม่ไหว" }
  ]},
  { day: 4, title: "ขอบคุณ ขอโทษ ไม่เป็นไร", items: [
    { th: "(เพื่อนร่วมงานซื้อกาแฟมาให้) ขอบคุณมากนะ", en: "Thanks a lot!", alts: ["Thanks a lot for the coffee."], chunk: "thanks a lot", short: "thx a lot", mean: "ขอบคุณมาก", note: "ขอบคุณทั่วไป ระวังน้ำเสียงประชดได้" },
    { th: "ไม่เป็นไร ไม่ต้องคิดมาก", en: "No worries.", alts: ["Oh, no worries!", "No worries at all."], chunk: "no worries", short: "nw", mean: "ไม่เป็นไร", note: "ตอบคำขอบคุณหรือคำขอโทษได้ทั้งคู่" },
    { th: "(ส่งลิงก์ผิดใน Slack) อุ๊ย ผิดเองแหละ", en: "Oops, my bad.", alts: ["My bad!", "Sorry, my bad."], chunk: "my bad", mean: "ขอโทษ ฉันผิดเอง", note: "ยอมรับผิดเรื่องเล็กๆ กับทีม ไม่ใช้กับลูกค้า" },
    { th: "(พูดแทรกในประชุม) ขอโทษทีนะเรื่องเมื่อกี้", en: "Sorry about that.", alts: ["Sorry about that earlier."], chunk: "sorry about that", short: "sry about that", mean: "ขอโทษด้วยนะ", note: "ขอโทษเรื่องที่เพิ่งเกิด ใช้ได้ทั้งแชตงานและเพื่อน" },
    { th: "(เพื่อนร่วมงานขอโทษที่ตอบช้า) ไม่ต้องห่วงเลย ไม่เป็นไร", en: "Don't worry about it.", alts: ["Oh, don't worry about it."], chunk: "don't worry about it", mean: "ไม่ต้องคิดมาก", note: "บอกให้อีกฝ่ายสบายใจหลังเขาขอโทษ" },
    { th: "ซึ้งใจมากจริงๆ ที่ช่วยรีวิวโค้ดให้", en: "I really appreciate it.", alts: ["Appreciate it!", "Thanks, I appreciate it."], chunk: "appreciate it", mean: "ขอบคุณนะ ซึ้งใจ", note: "ขอบคุณจริงจังกว่า thanks นิดนึง" },
    { th: "(เขาช่วยแก้บั๊กให้) ขอบใจนะ ติดไว้ก่อน เดี๋ยวตอบแทน", en: "Thanks, I owe you one.", alts: ["I owe you one!"], chunk: "owe you one", mean: "ติดหนี้บุญคุณครั้งนึง", note: "ขอบคุณที่ช่วย และสัญญาว่าจะช่วยคืน" },
    { th: "ไม่เป็นไรเลย โอเคหมด", en: "It's all good.", alts: ["Hey, it's all good."], chunk: "it's all good", mean: "ไม่เป็นไร โอเคหมด", note: "บอกว่าไม่ได้โกรธ ไม่มีปัญหา" },
    { th: "(เผลอปิดไฟล์ที่เขาแชร์) ขอโทษนะ ไม่ได้ตั้งใจ", en: "Sorry, I didn't mean to.", alts: ["I didn't mean to, sorry."], chunk: "didn't mean to", mean: "ไม่ได้ตั้งใจ", note: "ขอโทษเรื่องที่ทำพลาดโดยไม่ตั้งใจ" },
    { th: "(ตอบ Slack ตอนบ่าย) ขอโทษที่ตอบช้านะ", en: "Sorry for the late reply.", alts: ["Sorry for the late reply!"], chunk: "sorry for the late reply", short: "sry for the late reply", mean: "ขอโทษที่ตอบช้า", note: "ขึ้นต้นแชต/อีเมลที่ตอบช้า ไม่ใช่ sorry for late" }
  ]},
  { day: 5, title: "ขอให้ช่วย และปฏิเสธ", items: [
    { th: "ช่วยดูเรื่องนี้หน่อยได้ไหม", en: "Can you help me with this?", alts: ["Could you help me with this?"], chunk: "help me with", mean: "ช่วย...หน่อย", note: "help me with + สิ่งของ/เรื่อง ไม่ใช่ help me this" },
    { th: "(ยกจอใหม่ที่โต๊ะ) มาช่วยยกหน่อยสิ", en: "Can you give me a hand?", alts: ["Could you give me a hand?", "Give me a hand?"], chunk: "give me a hand", mean: "ช่วยหน่อยได้ไหม", note: "ขอให้ช่วยงานที่ใช้แรงหรือใช้มือ" },
    { th: "ขอให้ช่วยอะไรอย่างนึงได้ไหม", en: "Can you do me a favor?", alts: ["Could you do me a favor?"], chunk: "do me a favor", mean: "ช่วยอะไรหน่อยได้ไหม", note: "เกริ่นก่อนขอความช่วยเหลือ" },
    { th: "รบกวนช่วยรีวิว PR ให้หน่อยได้ไหม", en: "Would you mind reviewing my PR?", alts: ["Would you mind taking a look at my PR?"], chunk: "would you mind", mean: "รบกวน...ได้ไหม", note: "ตามด้วย -ing ถ้าเขาตอบ No แปลว่ายินดีช่วย" },
    { th: "(ขอแชร์จอในคอล) ถ้าไม่รบกวนนะ", en: "Only if you don't mind.", alts: ["If you don't mind."], chunk: "if you don't mind", mean: "ถ้าไม่รบกวน", note: "ต่อท้ายคำขอให้ฟังสุภาพขึ้น" },
    { th: "(เพื่อนร่วมงานยื่นขนมให้) ไม่เป็นไร พอแล้ว ขอบคุณ", en: "I'm good, thanks.", alts: ["I'm good, but thanks!", "No, I'm good."], chunk: "i'm good", mean: "ไม่เป็นไร ไม่ต้อง (ปฏิเสธ)", note: "ปฏิเสธของที่เขายื่นให้ ไม่ได้แปลว่าฉันเก่ง" },
    { th: "(ชวนไปดื่มหลังเลิกงาน) ขอบใจที่ชวน แต่ขอผ่านนะ", en: "Thanks, but I'll pass.", alts: ["I think I'll pass.", "I'll pass this time."], chunk: "i'll pass", mean: "ขอผ่าน / ไม่เอาดีกว่า", note: "ปฏิเสธคำชวนแบบสั้นๆ ไม่แรง" },
    { th: "(งานเลี้ยงทีมวันศุกร์) ขอโทษนะ ไปไม่ได้จริงๆ", en: "Sorry, I can't make it.", alts: ["I can't make it, sorry.", "Sorry, I can't make it Friday."], chunk: "can't make it", mean: "ไปไม่ได้", note: "ปฏิเสธนัดหรืองานเลี้ยง ฟังสุภาพกว่า I can't go" },
    { th: "(ถูกชวนขึ้นพูดหน้าห้อง) ไม่ดีกว่า ไม่ค่อยอยาก", en: "I'd rather not.", alts: ["I'd rather not, sorry."], chunk: "i'd rather not", mean: "ไม่ค่อยอยาก...", note: "ปฏิเสธสุภาพ ไม่ต้องให้เหตุผล" },
    { th: "(ทีมชวนไปคาราโอเกะ) คาราโอเกะไม่ใช่แนวเราเลย", en: "Sorry, karaoke's just not my thing.", alts: ["Karaoke's not my thing."], chunk: "not my thing", mean: "ไม่ใช่แนวฉัน", note: "ปฏิเสธโดยบอกว่าไม่ชอบแนวนี้ ไม่ได้ว่าใคร" }
  ]},
  { day: 6, title: "กิจวัตร เหนื่อย ยุ่ง", items: [
    { th: "(เขาถามว่าเข้างานเช้าไหม) ปกติตื่นเจ็ดโมง", en: "I usually get up at seven.", alts: ["I get up at seven."], chunk: "get up", mean: "ตื่นนอน / ลุกขึ้น", note: "get up = ลุกจากเตียง ส่วน wake up = ลืมตาตื่น" },
    { th: "(ตอนเลิกงาน) วันนี้เหนื่อยมาก วันยาวสุดๆ", en: "It's been a long day.", alts: ["It's been such a long day.", "Long day."], chunk: "long day", mean: "วันนี้เหนื่อยมาก", note: "บ่นว่าเหนื่อยแบบสุภาพ ใช้ได้กับทุกคน" },
    { th: "ช่วงนี้ยุ่งมากกก", en: "I've been crazy busy.", alts: ["I've been crazy busy lately.", "I'm crazy busy this week."], chunk: "crazy busy", mean: "ยุ่งสุดๆ", note: "ยุ่งมาก ฟังเป็นกันเองกว่า very busy" },
    { th: "หมดแรงสุดๆ", en: "I'm totally worn out.", alts: ["I'm worn out.", "I'm so worn out."], chunk: "worn out", mean: "หมดแรง", note: "เหนื่อยล้าหมดแรง หนักกว่า tired" },
    { th: "เมื่อคืนนอนดึกอีกแล้ว", en: "I stayed up late again.", alts: ["I stayed up late last night."], chunk: "stayed up late", mean: "นอนดึก", note: "นอนดึก ไม่ใช่ sleep late (นั่นคือตื่นสาย)" },
    { th: "(เพื่อนร่วมงานทักว่าดูง่วง) เมื่อคืนแทบไม่ได้นอน", en: "I barely slept last night.", alts: ["I barely slept."], chunk: "barely slept", mean: "แทบไม่ได้นอน", note: "barely = แทบจะไม่ ไม่ใช่ไม่ได้นอนเลย" },
    { th: "(คุยกันวันศุกร์) พรุ่งนี้จะนอนตื่นสาย", en: "I'm going to sleep in tomorrow.", alts: ["I'm gonna sleep in tomorrow.", "I'll sleep in tomorrow."], chunk: "sleep in", mean: "นอนตื่นสาย", note: "ตั้งใจนอนต่อให้สาย ไม่ใช่นอนในบ้าน" },
    { th: "คืนนี้อยู่บ้านดีกว่า ไม่ออกไปไหน", en: "I'm just going to stay in tonight.", alts: ["I'm gonna stay in tonight.", "I'll just stay in tonight."], chunk: "stay in", mean: "อยู่บ้าน ไม่ออกไปไหน", note: "ตรงข้ามกับ go out ใช้ปฏิเสธคำชวนก็ได้" },
    { th: "(ขอออกช่วงพักเที่ยง) ต้องออกไปทำธุระนิดหน่อย", en: "I have to run some errands.", alts: ["I need to run some errands.", "I've got to run some errands."], chunk: "run some errands", mean: "ออกไปทำธุระ", note: "ธุระเล็กๆ เช่น ไปไปรษณีย์ ซื้อของ จ่ายบิล" },
    { th: "(เพื่อนร่วมงานไม่สบาย) ไปพักผ่อนเถอะ", en: "You should get some rest.", alts: ["Go get some rest.", "Try to get some rest."], chunk: "get some rest", mean: "พักผ่อนบ้าง", note: "บอกให้คนที่เหนื่อยหรือป่วยไปพัก" }
  ]},
  { day: 7, title: "ตอบรับ เห็นด้วย ไม่แน่ใจ", items: [
    { th: "(ทีมเสนอเวลาประชุม) โอเค ฟังดูดี", en: "Sounds good!", alts: ["That sounds good.", "Okay, sounds good."], chunk: "sounds good", short: "sg", mean: "ฟังดูดี / โอเค", note: "ตอบรับแผนหรือนัด ใช้บ่อยที่สุดในแชต" },
    { th: "อืม ไม่แน่ใจนะ", en: "Hmm, I'm not sure.", alts: ["I'm not sure.", "I'm not sure yet."], chunk: "i'm not sure", mean: "ไม่แน่ใจ", note: "ตอบตรงๆ ว่าไม่รู้ ดีกว่าเดาแล้วผิด" },
    { th: "(หลังเขาอธิบายเหตุผล) อ๋อ เข้าใจละ", en: "That makes sense.", alts: ["Oh, that makes sense.", "Makes sense."], chunk: "makes sense", mean: "เข้าใจละ / สมเหตุสมผล", note: "บอกว่าเข้าใจเหตุผลแล้ว ใช้ make ไม่ใช่ have" },
    { th: "ก็คงงั้นมั้ง", en: "I guess so.", alts: ["Yeah, I guess so."], chunk: "i guess so", mean: "คงงั้นมั้ง", note: "ตอบรับแบบไม่ค่อยมั่นใจหรือไม่ค่อยเต็มใจ" },
    { th: "เห็นด้วยสุดๆ", en: "I totally agree.", alts: ["I totally agree with you.", "Totally agree."], chunk: "totally agree", mean: "เห็นด้วยสุดๆ", note: "อย่าพูด I'm agree ไม่มี be" },
    { th: "(ได้ข่าวว่าหัวหน้าจะลาออก) ไม่จริงน่า! จริงดิ", en: "No way! Really?", alts: ["No way!", "No way, seriously?"], chunk: "no way", mean: "ไม่จริงน่า / ไม่มีทาง", note: "ตกใจหรือไม่อยากเชื่อ ไม่ได้แปลว่าไม่มีทาง" },
    { th: "(ถามว่าจะเข้าออฟฟิศไหม) แล้วแต่อากาศนะ", en: "It depends on the weather.", alts: ["It depends.", "Well, it depends on the weather."], chunk: "it depends", mean: "แล้วแต่", note: "ตอบว่ายังไม่แน่ ขึ้นกับอะไรบางอย่าง ใช้ on" },
    { th: "ก็มีเหตุผลนะ โอเค ยอมรับ", en: "Fair enough.", alts: ["Okay, fair enough.", "Yeah, fair enough."], chunk: "fair enough", mean: "ก็จริง / ยุติธรรมดี", note: "ยอมรับเหตุผลอีกฝ่าย แม้ไม่ได้เห็นด้วยทั้งหมด" },
    { th: "(ในประชุม) จริงด้วย ประเด็นดีเลย", en: "That's a good point.", alts: ["Good point.", "Yeah, that's a good point."], chunk: "good point", mean: "ประเด็นดี", note: "ยอมรับว่าอีกฝ่ายพูดถูก ใช้ได้ทั้งงานและเพื่อน" },
    { th: "(ทีมชวนไปกินหมูกระทะ) เอาด้วย ไปๆ", en: "I'm down!", alts: ["I'm down for that.", "Yeah, I'm down."], chunk: "i'm down", mean: "เอาด้วย / โอเคเลย", note: "I'm down = เอาด้วย ไม่ได้แปลว่าเศร้า" }
  ]}
);
