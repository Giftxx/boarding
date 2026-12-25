window.DAYS = window.DAYS || [];
window.DAYS.push(
  { day: 15, title: "สั่งอาหาร ร้านอาหาร คาเฟ่", items: [
    { th: "ขอลาเต้เย็นสามแก้ว ซื้อไปฝากทีม", en: "Can I get three iced lattes?", alts: ["Can I get three iced lattes, please?", "Hi, can I get three iced lattes?"], chunk: "can i get", mean: "ขอ...หน่อย (ตอนสั่ง)", note: "สั่งของที่เคาน์เตอร์ ฝรั่งพูดแบบนี้ ไม่ใช่ I want" },
    { th: "(พนักงานถาม) ทานที่ร้านหรือเอากลับ", en: "For here or to go?", alts: ["Is that for here or to go?"], chunk: "for here or to go", mean: "ทานที่นี่หรือกลับบ้าน", note: "ตอบสั้นๆ ได้ว่า For here / To go ไม่ต้องพูด take home" },
    { th: "ขอหวานน้อยนะ", en: "Less sweet, please.", alts: ["Can you make it less sweet?", "Can I get it less sweet?"], chunk: "less sweet", mean: "หวานน้อย", note: "สั่งชาไข่มุก กาแฟ ใช้ได้ทุกร้าน" },
    { th: "มากันห้าคนกับทีม มีโต๊ะว่างไหม", en: "Can we get a table for five?", alts: ["A table for five, please.", "Do you have a table for five?"], chunk: "a table for", mean: "ขอโต๊ะสำหรับ...คน", note: "พูดตอนเดินเข้าร้าน เปลี่ยนตัวเลขตามจำนวนคน" },
    { th: "ร้านนี้มีเมนูไหนแนะนำบ้าง", en: "What do you recommend here?", alts: ["What do you recommend?", "So what do you recommend?"], chunk: "what do you recommend", mean: "มีอะไรแนะนำบ้าง", note: "ถามพนักงาน หรือถามเพื่อนร่วมงานที่เคยมาร้านนี้" },
    { th: "เอาผัดไทยจานนึง", en: "I'll have the pad thai.", alts: ["I'll have the pad thai, please.", "I think I'll have the pad thai."], chunk: "i'll have the", mean: "เอา...อันนี้", note: "สั่งจากเมนู ใช้ I'll have the... ฟังสุภาพกว่า give me" },
    { th: "ที่เหลือขอห่อกลับได้ไหม", en: "Can you box this up for me?", alts: ["Could you box this up?", "Can you box this up?"], chunk: "box this up", mean: "ห่อกลับบ้าน", note: "กินไม่หมดอยากห่อกลับ ไม่ต้องพูด take away" },
    { th: "เช็คบิลด้วย", en: "Can we get the check?", alts: ["Could we get the check, please?", "Can I get the check?"], chunk: "get the check", mean: "เก็บเงิน / ขอบิล", note: "อเมริกันใช้ check อังกฤษใช้ bill อย่าพูด check bill" },
    { th: "(กินข้าวกับเพื่อนร่วมงาน) หารกันไหม", en: "Wanna split the bill?", alts: ["Do you want to split the bill?", "Let's split the bill."], chunk: "split the bill", mean: "หารกันจ่าย", note: "ชวนหารค่าอาหาร ปกติมากในออฟฟิศฝรั่ง" },
    { th: "มื้อนี้พี่เลี้ยงเอง ไม่ต้องจ่าย", en: "Don't worry, it's on me.", alts: ["It's on me today.", "This time it's on me."], chunk: "it's on me", mean: "มื้อนี้ฉันเลี้ยง", note: "เลี้ยงข้าวน้องในทีม อย่าพูด I treat you เฉยๆ" }
  ]},
  { day: 16, title: "ซื้อของ ราคา ลอง/คืนของ", items: [
    { th: "อันนี้เท่าไหร่", en: "How much is this?", alts: ["How much is this one?"], chunk: "how much is", mean: "...ราคาเท่าไร", note: "ของชิ้นเดียวใช้ is หลายชิ้นใช้ How much are these" },
    { th: "(พนักงานถามว่าให้ช่วยไหม) แค่ดูเฉยๆ", en: "I'm just looking, thanks.", alts: ["Just looking, thanks.", "I'm just looking for now."], chunk: "just looking", mean: "ดูเฉยๆ", note: "ปฏิเสธพนักงานแบบสุภาพ ไม่ต้องพูด no need" },
    { th: "ขอลองใส่ได้ไหม", en: "Can I try it on?", alts: ["Is it okay if I try it on?", "Could I try it on?"], chunk: "try it on", mean: "ลองใส่", note: "ลองเสื้อผ้า รองเท้า ใช้ try on ไม่ใช่ test" },
    { th: "ตัวนี้มีไซซ์เล็กกว่านี้ไหม", en: "Do you have this in a smaller size?", alts: ["Does this come in a smaller size?", "Do you have it in a smaller size?"], chunk: "in a smaller size", mean: "ไซซ์เล็กลง", note: "เปลี่ยนเป็น bigger ได้ หรือสีอื่น in black" },
    { th: "อันนี้ลดราคาอยู่ป่ะ", en: "Is this on sale?", alts: ["Is this one on sale?", "Are these on sale?"], chunk: "on sale", mean: "ลดราคาอยู่", note: "on sale = ลดราคา ส่วน for sale = มีขาย" },
    { th: "จ่ายบัตรได้ไหม", en: "Can I pay by card?", alts: ["Is it okay to pay by card?", "Can I just pay by card?"], chunk: "pay by card", mean: "จ่ายด้วยบัตร", note: "จ่ายเงินสดพูดว่า pay in cash" },
    { th: "ราคานี้ถือว่าคุ้มนะ", en: "That's a good deal.", alts: ["Wow, that's a good deal."], chunk: "a good deal", mean: "คุ้ม ราคาดี", note: "ชมว่าราคาคุ้ม ไม่ใช่ worth price" },
    { th: "แพงไปนิดนึงอะ", en: "It's a bit pricey.", alts: ["Hmm, it's a bit pricey.", "That's a bit pricey for me."], chunk: "a bit pricey", mean: "แพงไปหน่อย", note: "นุ่มกว่าพูดว่า too expensive" },
    { th: "ขอคืนของชิ้นนี้ได้ไหม ยังไม่ได้ใช้", en: "Can I return this? I haven't used it.", alts: ["I'd like to return this.", "Could I return this?"], chunk: "return this", mean: "คืนของชิ้นนี้", note: "เอาไปคืนร้าน ไม่ต้องพูด give back" },
    { th: "ไม่เอาแลกของ ขอเป็นเงินคืนได้ไหม", en: "Can I get a refund instead?", alts: ["Could I get a refund instead?", "I'd rather get a refund."], chunk: "get a refund", mean: "ขอเงินคืน", note: "refund = เงินคืน, exchange = เปลี่ยนของ" }
  ]},
  { day: 17, title: "ถามทาง การเดินทาง", items: [
    { th: "ไปสถานีรถไฟฟ้าไปทางไหน", en: "How do I get to the BTS station?", alts: ["How do I get to the station?", "Sorry, how do I get to the BTS station?"], chunk: "how do i get to", mean: "ไป...ยังไง", note: "ถามทางทุกแบบ ไม่ต้องใช้ Where is the way to" },
    { th: "จากตรงนี้ไกลไหม", en: "Is it far from here?", alts: ["Is it far?", "Is it far to walk?"], chunk: "is it far", mean: "ไกลไหม", note: "ถามคนแถวนั้นก่อนตัดสินใจเดินหรือนั่งรถ" },
    { th: "ถึงไฟแดงแล้วเลี้ยวซ้าย", en: "Turn left at the lights.", alts: ["Turn left at the traffic light.", "Just turn left at the lights."], chunk: "turn left", mean: "เลี้ยวซ้าย", note: "บอกทางคนขับ Grab ก็ใช้ประโยคนี้" },
    { th: "เดี๋ยวจะเห็นอยู่ขวามือ", en: "It's on your right.", alts: ["You'll see it on your right."], chunk: "on your right", mean: "อยู่ทางขวามือ", note: "ใช้ on ไม่ใช่ at your right" },
    { th: "ฉันว่าหลงทางแล้วอะ", en: "I think I'm lost.", alts: ["I'm lost. Can you help me?", "Sorry, I'm lost."], chunk: "i'm lost", mean: "หลงทาง", note: "อย่าพูด I lost (= ฉันแพ้ / ทำหาย)" },
    { th: "ลงที่สถานีสยามนะ", en: "Get off at Siam station.", alts: ["You need to get off at Siam.", "Just get off at Siam station."], chunk: "get off at", mean: "ลงที่ (ป้าย/สถานี)", note: "ลงรถ/รถไฟ = get off ขึ้น = get on" },
    { th: "จากบ้านไปออฟฟิศใช้เวลานานแค่ไหน", en: "How long does it take to get to the office?", alts: ["How long does it take by train?", "How long does it take to get there?"], chunk: "how long does it take", mean: "ใช้เวลานานเท่าไร", note: "ถามระยะเวลาเดินทางหรือทำอะไรก็ได้" },
    { th: "ร้านนั้นเดินไปถึงไหม หรือต้องนั่งรถ", en: "Is it within walking distance?", alts: ["Is that within walking distance?"], chunk: "within walking distance", mean: "เดินไปถึงได้", note: "ถามว่าใกล้พอเดินได้ไหม" },
    { th: "เรียกแท็กซี่ไปเลยดีกว่า", en: "Let's just grab a taxi.", alts: ["We should just grab a taxi.", "Let's grab a taxi instead."], chunk: "grab a taxi", mean: "เรียกแท็กซี่", note: "grab ในที่นี้ = เรียก/ขึ้น ใช้กับ Grab ได้ด้วย" },
    { th: "จอดส่งตรงนี้ได้เลย", en: "You can drop me off here.", alts: ["Can you drop me off here?", "Just drop me off here."], chunk: "drop me off", mean: "ส่งฉันลงที่...", note: "บอกคนขับ Grab/แท็กซี่ ไม่ต้องพูด stop the car" }
  ]},
  { day: 18, title: "โรงแรม สนามบิน", items: [
    { th: "สวัสดี มาเช็คอิน", en: "Hi, I'd like to check in.", alts: ["Hi, I'm here to check in.", "Can I check in, please?"], chunk: "check in", mean: "เช็กอิน", note: "ใช้ได้ทั้งโรงแรมและเคาน์เตอร์สายการบิน" },
    { th: "(ตม.ถามว่ามาทำอะไร) มาทำงาน", en: "I'm here on business.", alts: ["I'm just here on business."], chunk: "here on business", mean: "มาทำงาน (ไม่ได้มาเที่ยว)", note: "มาเที่ยวพูดว่า I'm here on vacation" },
    { th: "จองห้องไว้ในนามบริษัท สามคืน", en: "I have a reservation under my company.", alts: ["Hi, I have a reservation for three nights."], chunk: "i have a reservation", mean: "จองไว้แล้ว", note: "บอกชื่อที่จองต่อท้ายด้วย under..." },
    { th: "รหัสไวไฟคืออะไร", en: "What's the wifi password?", alts: ["Can I get the wifi password?", "What's the wifi password here?"], chunk: "the wifi password", mean: "รหัสไวไฟ", note: "ใช้ได้ทั้งโรงแรม คาเฟ่ ออฟฟิศลูกค้า" },
    { th: "ต้องเช็คเอาท์กี่โมง", en: "What time is checkout?", alts: ["What time is checkout tomorrow?"], chunk: "what time is checkout", mean: "เช็กเอาต์กี่โมง", note: "ถามตอนเช็คอินจะได้ไม่พลาด" },
    { th: "ประชุมเสร็จบ่าย ขอเช็คเอาท์ช้าได้ไหม", en: "Can I get a late checkout?", alts: ["Is a late checkout possible?", "Could I get a late checkout?"], chunk: "late checkout", mean: "ขอเช็กเอาต์ช้า", note: "โรงแรมส่วนใหญ่ให้ถึงบ่ายโมงถ้าถาม" },
    { th: "ขอที่นั่งริมหน้าต่าง", en: "Can I get a window seat?", alts: ["I'd like a window seat, please.", "Could I get a window seat?"], chunk: "window seat", mean: "ที่นั่งริมหน้าต่าง", note: "ริมทางเดิน = aisle seat (อ่าน ไอล์)" },
    { th: "จะโหลดกระเป๋าใบนึง", en: "I'd like to check a bag.", alts: ["I just need to check a bag.", "I need to check a bag."], chunk: "check a bag", mean: "โหลดกระเป๋า", note: "โหลดใต้เครื่อง = check ถือขึ้น = carry-on" },
    { th: "(ทักทีม) ไฟลท์ดีเลย์อีกแล้ว", en: "Ugh, my flight got delayed again.", alts: ["My flight got delayed.", "Our flight got delayed again."], chunk: "got delayed", mean: "ดีเลย์ / ล่าช้า", note: "อย่าพูด my flight is delay" },
    { th: "ตกเครื่องต่อแล้ว ทำไงดี", en: "I missed my connecting flight.", alts: ["I think I missed my connecting flight."], chunk: "missed my connecting flight", mean: "ตกเที่ยวบินต่อ", note: "แจ้งเคาน์เตอร์สายการบินตอนต่อเครื่องไม่ทัน" }
  ]},
  { day: 19, title: "ชวนเพื่อนไปเที่ยว วางแผน", items: [
    { th: "เสาร์นี้ไปกินข้าวกันป่ะ", en: "Wanna grab dinner on Saturday?", alts: ["Do you wanna grab dinner on Saturday?"], chunk: "wanna grab", mean: "ไป...กันไหม (ชวน)", note: "ชวนกินข้าว/กาแฟแบบสบายๆ wanna = want to" },
    { th: "ไปทะเลกันไหม สนใจป่ะ", en: "Are you down for a beach trip?", alts: ["You down for a beach trip this weekend?", "Anyone down for a beach trip?"], chunk: "down for", mean: "เอาด้วย / โอเคกับ...", note: "ภาษาแชทเพื่อน แปลว่าเอาด้วยไหม ไม่ใช้กับหัวหน้า" },
    { th: "ไปด้วยๆ นับฉันด้วย", en: "Count me in!", alts: ["Sounds fun, count me in.", "Count me in for sure."], chunk: "count me in", mean: "นับฉันด้วย ไปด้วย", note: "ตอบรับคำชวน ไม่ไป = count me out" },
    { th: "จะไปเจอกันตรงไหนดี", en: "Where should we meet up?", alts: ["Where do you wanna meet up?", "Where should we meet up on Saturday?"], chunk: "meet up", mean: "นัดเจอกัน", note: "นัดเจอเพื่อน meet up ฟังเป็นกันเองกว่า meet" },
    { th: "งั้นเอาหกโมงละกัน", en: "Let's say six, then.", alts: ["Let's say six o'clock."], chunk: "let's say", mean: "สมมติว่า / เอาเป็น...", note: "เสนอเวลาหรือตัวเลขแบบสบายๆ" },
    { th: "เดี๋ยวไปรับที่บ้านตอนแปดโมง", en: "I'll pick you up at eight.", alts: ["I can pick you up at eight.", "I'll pick you up at your place."], chunk: "pick you up", mean: "ไปรับ", note: "ไปรับ = pick up, ไปส่ง = drop off" },
    { th: "ไปเช้าเย็นกลับก็ได้ ไม่ต้องค้าง", en: "Let's just make it a day trip.", alts: ["We could just do a day trip.", "How about a day trip?"], chunk: "a day trip", mean: "เที่ยวไปเช้าเย็นกลับ", note: "ทริปไปกลับวันเดียว" },
    { th: "เรื่องที่พักปล่อยให้ฉันจัดการ", en: "Leave it to me, I'll book the place.", alts: ["Just leave it to me.", "Leave it to me, I got this."], chunk: "leave it to me", mean: "ปล่อยให้ฉันจัดการ", note: "รับอาสาจัดการเรื่องให้เพื่อน" },
    { th: "จองตอนนี้กระชั้นไปป่ะ", en: "Isn't it kind of last minute?", alts: ["It's a bit last minute, no?", "That's pretty last minute."], chunk: "last minute", mean: "กะทันหัน นาทีสุดท้าย", note: "เรื่องที่ทำตอนใกล้เวลามากๆ ใช้ได้ทั้งจองและงาน" },
    { th: "รอบนี้ขอผ่านก่อน ไว้คราวหน้านะ", en: "Maybe next time!", alts: ["Sorry, maybe next time."], chunk: "maybe next time", mean: "ไว้คราวหน้านะ", note: "ปฏิเสธนุ่มๆ ไม่ต้องอธิบายยาว" }
  ]},
  { day: 20, title: "ไม่สบาย หาหมอ ร้านยา", items: [
    { th: "วันนี้รู้สึกไม่ค่อยสบาย", en: "I don't feel well today.", alts: ["I don't feel well.", "Sorry, I don't feel well today."], chunk: "i don't feel well", mean: "รู้สึกไม่สบาย", note: "อย่าพูด I'm not good (ฟังเหมือนบอกว่าไม่เก่ง)" },
    { th: "ปวดหัวมาก", en: "I have a headache.", alts: ["I've got a headache.", "Ugh, I have a headache."], chunk: "a headache", mean: "ปวดหัว", note: "ต้องมี a ข้างหน้า ปวดท้อง = a stomachache" },
    { th: "เจ็บคอตั้งแต่เมื่อวาน", en: "I've had a sore throat since yesterday.", alts: ["I've got a sore throat.", "I have a sore throat."], chunk: "a sore throat", mean: "เจ็บคอ", note: "เจ็บคอใช้ sore ไม่ใช่ hurt throat" },
    { th: "ตัวร้อนๆ น่าจะมีไข้", en: "I think I'm running a fever.", alts: ["I'm running a fever.", "I might be running a fever."], chunk: "running a fever", mean: "มีไข้", note: "พูดง่ายๆ ว่า I have a fever ก็ได้" },
    { th: "(ทักหัวหน้า) ขอลาป่วยวันนี้นะ", en: "I need to call in sick today.", alts: ["I'm gonna have to call in sick today.", "Sorry, I have to call in sick today."], chunk: "call in sick", mean: "โทรลาป่วย", note: "แจ้งลาป่วยกับหัวหน้า ไม่ใช่ I take sick leave" },
    { th: "มียาแก้ไอไหม", en: "Do you have something for a cough?", alts: ["Can I get something for a cough?"], chunk: "something for", mean: "ยาสำหรับ (อาการ)...", note: "ร้านยา: something for + อาการ ไม่ต้องรู้ชื่อยา" },
    { th: "ฉันแพ้เพนิซิลลินนะ", en: "I'm allergic to penicillin.", alts: ["I think I'm allergic to penicillin."], chunk: "i'm allergic to", mean: "แพ้...", note: "บอกหมอ ร้านยา หรือร้านอาหารว่าแพ้อะไร" },
    { th: "ยานี้กินวันละกี่ครั้ง", en: "How many times a day do I take this?", alts: ["How many times a day should I take it?"], chunk: "how many times a day", mean: "วันละกี่ครั้ง", note: "กินยา = take medicine ไม่ใช่ eat medicine" },
    { th: "อยากนัดหมอวันนี้ ได้ไหม", en: "Can I make an appointment for today?", alts: ["I'd like to make an appointment.", "Could I make an appointment for today?"], chunk: "make an appointment", mean: "นัดหมอ / ทำนัด", note: "นัดหมอ/คลินิก ส่วนนัดเพื่อนไม่ใช้ appointment" },
    { th: "(หัวหน้าตอบ) หายไวๆ นะ", en: "Feel better soon!", alts: ["Hope you feel better soon."], chunk: "feel better soon", mean: "หายไวๆ นะ", note: "ตอบคนที่ลาป่วย ใช้ได้ทั้งหัวหน้าและเพื่อน" }
  ]},
  { day: 21, title: "โทรติดต่อร้าน/บริการ ร้องเรียน", items: [
    { th: "วันอาทิตย์ร้านเปิดไหม", en: "Are you open on Sunday?", alts: ["Are you open this Sunday?"], chunk: "are you open", mean: "ร้านเปิดไหม", note: "โทรถามร้าน ถามเวลาปิดใช้ What time do you close" },
    { th: "อยากจองโต๊ะเย็นนี้ ไปกับทีมแปดคน", en: "I'd like to make a reservation for eight.", alts: ["Can I make a reservation for eight tonight?"], chunk: "make a reservation", mean: "จอง (โต๊ะ/ห้อง)", note: "จองโต๊ะร้านอาหารทางโทรศัพท์" },
    { th: "สวัสดี โทรมาเรื่องออเดอร์เมื่อวาน", en: "Hi, I'm calling about my order yesterday.", alts: ["Hi, I'm calling about yesterday's order."], chunk: "i'm calling about", mean: "โทรมาเรื่อง...", note: "เปิดสายบอกเหตุผลที่โทร ฟังมืออาชีพ" },
    { th: "รอสักครู่นะ (ในสาย)", en: "Hold on a sec.", alts: ["Can you hold on a sec?", "Hold on a sec, please."], chunk: "hold on a sec", mean: "รอแป๊บนึง", note: "ขอให้อีกฝ่ายรอในสาย sec = second" },
    { th: "ขอโทษนะ อันนี้ไม่ใช่ที่สั่ง", en: "Sorry, this isn't what I ordered.", alts: ["Excuse me, this isn't what I ordered."], chunk: "this isn't what i ordered", mean: "ไม่ใช่ที่สั่งไว้", note: "ร้องเรียนแบบสุภาพ เริ่มด้วย Sorry ก่อน" },
    { th: "สั่งไปสามวันแล้ว ของยังไม่มาเลย", en: "My package still hasn't arrived.", alts: ["My order still hasn't arrived.", "It still hasn't arrived."], chunk: "still hasn't arrived", mean: "ยังไม่มาส่งเลย", note: "ตามพัสดุ ใช้ hasn't arrived ไม่ใช่ don't come" },
    { th: "แอร์ในห้องเสีย ไม่เย็นแล้ว", en: "The AC stopped working.", alts: ["The AC in my room stopped working."], chunk: "stopped working", mean: "เสีย / ใช้ไม่ได้แล้ว", note: "ของจู่ๆ เสีย ใช้ stopped working ฟังธรรมชาติ" },
    { th: "ส่งช่างขึ้นมาดูได้ไหม", en: "Can you send someone to fix it?", alts: ["Could you send someone up?", "Can you send someone to take a look?"], chunk: "send someone", mean: "ส่งคนมาดู", note: "โทรแจ้งฟรอนต์โรงแรมหรือนิติบุคคล" },
    { th: "ประมาณเมื่อไหร่จะซ่อมเสร็จ", en: "When can you get it fixed?", alts: ["How soon can you get it fixed?"], chunk: "get it fixed", mean: "เอาไปซ่อม / ให้ซ่อม", note: "get it + กริยาช่อง 3 = ให้คนอื่นทำให้" },
    { th: "ขอคุยกับผู้จัดการหน่อย", en: "Can I speak to a manager?", alts: ["I'd like to speak to a manager.", "Could I speak to a manager, please?"], chunk: "speak to a manager", mean: "ขอคุยกับผู้จัดการ", note: "ใช้เมื่อพนักงานแก้ไม่ได้ พูดเรียบๆ ไม่ต้องโวยวาย" }
  ]}
);
