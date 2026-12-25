window.DAYS = window.DAYS || [];
window.DAYS.push(
  { day: 22, title: "ให้ความเห็น", items: [
    { th: "(หัวหน้าถามว่าน่าจะเสร็จวันนี้มั้ย) เราว่าน่าจะได้นะ", en: "Yeah, I think so.", alts: ["I think so."], chunk: "i think so", mean: "คิดว่าใช่", note: "ตอบรับแบบไม่ฟันธง ใช้ได้ทั้งในประชุมและแชต" },
    { th: "ดีไซน์ใหม่มันแอบรกๆ นะ", en: "It's kind of messy.", alts: ["It looks kind of messy."], chunk: "kind of", mean: "ประมาณนั้น นิดหน่อย", note: "ใส่ kind of ให้คำติฟังนุ่มลง ไม่แรงเกิน" },
    { th: "รู้สึกว่าหน้านี้โหลดช้าไปนะ", en: "I feel like this page is too slow.", alts: ["I feel like this page loads too slowly."], chunk: "i feel like", mean: "รู้สึกว่า / อยาก...", note: "ตามด้วยประโยคเต็มได้เลย ไม่ต้องมี that" },
    { th: "พูดตรงๆ นะ เราไม่ชอบสีนี้เลย", en: "To be honest, I don't like this color.", alts: ["To be honest, I don't really like this color."], chunk: "to be honest", short: "tbh", mean: "พูดตรงๆ นะ", note: "ใช้ก่อนพูดสิ่งที่อีกฝ่ายอาจไม่อยากฟัง แชตย่อ tbh" },
    { th: "แล้วแต่นะ ขึ้นอยู่กับว่าลูกค้าอยากได้อะไร", en: "It depends on what the client wants.", alts: ["I guess it depends on what the client wants."], chunk: "depends on what", mean: "แล้วแต่ว่า...", note: "depends ต้องตามด้วย on ไม่ใช่ of" },
    { th: "ไม่ค่อยชอบประชุมเช้าๆ เท่าไหร่", en: "I'm not a big fan of morning meetings.", alts: ["I'm not a big fan of early meetings."], chunk: "not a big fan", mean: "ไม่ค่อยชอบ", note: "บอกว่าไม่ชอบแบบสุภาพกว่า I don't like" },
    { th: "ความเห็นเรานะ แบบแรกดีกว่า", en: "In my opinion, the first one is better.", alts: ["In my opinion, the first one's better."], chunk: "in my opinion", short: "imo", mean: "ในความเห็นฉัน", note: "ค่อนข้างทางการ ใช้ในประชุมได้ แชตใช้ imo" },
    { th: "ถ้าถามเรานะ ฟีเจอร์นี้ไม่จำเป็น", en: "If you ask me, we don't need this feature.", alts: ["If you ask me, this feature isn't needed."], chunk: "if you ask me", mean: "ถ้าให้ฉันว่านะ", note: "ออกความเห็นตรงๆ แบบกันเอง กับเพื่อนร่วมทีม" },
    { th: "ไม่แน่ใจกับไอเดียนี้เท่าไหร่", en: "I'm not sure about this idea.", alts: ["I'm not sure about that idea."], chunk: "not sure about", mean: "ไม่แน่ใจเรื่อง...", note: "ค้านอ้อมๆ ในประชุม ไม่ต้องพูดว่า bad idea" },
    { th: "ในมุมเรานะ งานนี้ไม่ได้ยากเลย", en: "The way I see it, it's not that hard.", alts: ["The way I see it, this isn't hard at all."], chunk: "the way i see it", mean: "ในมุมฉัน", note: "เปิดประโยคเพื่อเล่ามุมมองตัวเอง ฟังเป็นธรรมชาติ" }
  ]},
  { day: 23, title: "เห็นด้วย / ไม่เห็นด้วยแบบสุภาพ", items: [
    { th: "จริงด้วย พี่พูดถูก", en: "Yeah, you're right.", alts: ["You're right."], chunk: "you're right", mean: "คุณพูดถูก", note: "พิมพ์ใน Slack อย่าสับสน your กับ you're" },
    { th: "อันนี้จริง", en: "That's true.", alts: ["Yeah, that's true."], chunk: "that's true", mean: "จริงด้วย", note: "รับว่าอีกฝ่ายพูดถูก ใช้บ่อยมากในประชุม" },
    { th: "เห็นด้วยกับที่พี่เสนอนะ", en: "I agree with you.", alts: ["I totally agree with you."], chunk: "agree with you", mean: "เห็นด้วยกับคุณ", note: "อย่าพูด I'm agree ใช้ I agree เฉยๆ" },
    { th: "(มีคนถามว่าบั๊กมาจาก API มั้ย) เราว่าไม่ใช่นะ", en: "I don't think so.", alts: ["Hmm, I don't think so."], chunk: "i don't think so", mean: "ไม่น่าใช่ ไม่คิดงั้น", note: "ปฏิเสธนุ่มกว่า No หรือ You're wrong มาก" },
    { th: "ประเด็นดีนะ ไม่เคยคิดมุมนี้มาก่อนเลย", en: "Good point, I never thought of that.", alts: ["Huh, I never thought of that."], chunk: "never thought of that", mean: "ไม่เคยคิดมุมนี้เลย", note: "ชมความเห็นคนอื่นในประชุม ทำให้บรรยากาศดี" },
    { th: "พี่ก็มีส่วนถูกนะ", en: "You have a point.", alts: ["I guess you have a point.", "Okay, you have a point."], chunk: "you have a point", mean: "ก็มีเหตุผลนะ", note: "ยอมรับบางส่วน แม้ยังไม่เห็นด้วยทั้งหมด" },
    { th: "เข้าใจที่พี่จะสื่อนะ แต่ว่า...", en: "I see what you mean, but...", alts: ["I get what you mean, but..."], chunk: "what you mean", mean: "เข้าใจที่คุณหมายถึง", note: "รับฟังก่อนแย้ง จะได้ไม่ฟังดูเถียงหัวหน้า" },
    { th: "เรื่องนี้เราเห็นด้วยกับแกเต็มที่", en: "I'm with you on that.", alts: ["I'm totally with you on that."], chunk: "with you on that", mean: "เห็นด้วยเรื่องนี้", note: "แปลว่าเห็นด้วย ไม่ได้แปลว่าอยู่ด้วยกัน" },
    { th: "เรามองต่างนิดนึงนะ", en: "I see it differently.", alts: ["I kind of see it differently."], chunk: "see it differently", mean: "มองต่างออกไป", note: "แย้งแบบสุภาพ ไม่ต้องพูด I disagree ตรงๆ" },
    { th: "งั้นต่างคนต่างคิดละกัน ไม่ต้องเถียงแล้ว", en: "Let's agree to disagree.", alts: ["Let's just agree to disagree."], chunk: "agree to disagree", mean: "ต่างคนต่างคิด จบแค่นี้", note: "จบการเถียงแบบไม่มีใครเสียหน้า" }
  ]},
  { day: 24, title: "เล่าเรื่องที่เกิดขึ้น", items: [
    { th: "ตอนแรกนึกว่าหัวหน้าโกรธ", en: "At first, I thought my boss was mad.", alts: ["At first I thought my boss was angry."], chunk: "at first", mean: "ตอนแรก", note: "ใช้คู่กับ but then ตอนเรื่องพลิก" },
    { th: "สุดท้ายลูกค้าก็ไม่เอา", en: "In the end, the client said no.", alts: ["The client said no in the end."], chunk: "in the end", mean: "สุดท้ายแล้ว", note: "สรุปผลตอนจบ อย่าใช้ at the end แทน" },
    { th: "รู้มั้ยเมื่อเช้าเกิดอะไรขึ้น", en: "Guess what happened this morning?", alts: ["Guess what happened?"], chunk: "guess what", mean: "รู้อะไรไหม (เกริ่นข่าว)", note: "เปิดเรื่องเล่าตอนกินข้าวกับเพื่อนร่วมงาน" },
    { th: "อยู่ดีๆ เซิร์ฟเวอร์ก็ล่ม", en: "All of a sudden, the server went down.", alts: ["The server went down all of a sudden."], chunk: "all of a sudden", mean: "อยู่ดีๆ ก็...", note: "เล่าเหตุการณ์ที่เกิดแบบไม่ทันตั้งตัว" },
    { th: "บั๊กนี้โผล่มาไม่รู้มาจากไหน", en: "This bug came out of nowhere.", alts: ["The bug just came out of nowhere."], chunk: "out of nowhere", mean: "โผล่มาไม่ทันตั้งตัว", note: "เหมือน อยู่ดีๆ ก็โผล่มา" },
    { th: "ปรากฏว่าบั๊กมาจากไฟล์ config", en: "Turns out the bug was in the config file.", alts: ["It turns out the bug was in the config."], chunk: "turns out", mean: "กลายเป็นว่า", note: "ใช้ตอนเฉลยสิ่งที่เพิ่งรู้ ภาษาพูดตัด It ได้" },
    { th: "แกไม่เชื่อแน่ว่าเจอใครในลิฟต์", en: "You won't believe who I saw in the elevator.", alts: ["You won't believe who I ran into in the elevator."], chunk: "you won't believe", mean: "ไม่เชื่อแน่ว่า...", note: "เรียกความสนใจก่อนเล่าเรื่องเซอร์ไพรส์" },
    { th: "คือแบบ สรุปว่าต้องทำใหม่หมด", en: "So basically, I have to redo everything.", alts: ["So basically, we have to redo everything."], chunk: "so basically", mean: "สรุปง่ายๆ คือ", note: "สรุปเรื่องยาวให้เข้าใจง่าย พูดบ่อยมาก" },
    { th: "รู้ตัวอีกที ก็หนึ่งทุ่มแล้ว", en: "Next thing I know, it's 7 p.m.", alts: ["The next thing I know, it's 7 p.m."], chunk: "next thing i know", mean: "รู้ตัวอีกที", note: "เล่าว่าเวลาผ่านไปเร็วหรือเรื่องเกิดแบบงงๆ" },
    { th: "สรุปสั้นๆ คือเราเข้างานสาย", en: "Long story short, I was late for work.", alts: ["Long story short, I was late."], chunk: "long story short", mean: "เล่าสั้นๆ นะ", note: "ข้ามรายละเอียดไปตอนจบเลย" }
  ]},
  { day: 25, title: "ชม ให้กำลังใจ", items: [
    { th: "เก่งมาก ทำได้ดี", en: "Good job!", alts: ["Good job on that!"], chunk: "good job", mean: "ทำได้ดี", note: "ชมสั้นๆ ใช้ได้กับน้องในทีมหรือเพื่อน" },
    { th: "ดีไซน์นี้ดูดีมากเลย", en: "This design looks great.", alts: ["The design looks great."], chunk: "looks great", mean: "ดูดีมาก", note: "ชมงานคนอื่นใน Slack แบบสั้นๆ ได้ใจ" },
    { th: "ทำต่อไปนะ ดีมากเลย", en: "Keep it up!", alts: ["Keep it up, you're doing great."], chunk: "keep it up", mean: "ทำต่อไปแบบนี้", note: "ให้กำลังใจคนที่กำลังทำได้ดีอยู่แล้ว" },
    { th: "พรีเซนต์พรุ่งนี้ แกทำได้อยู่แล้ว", en: "You got this!", alts: ["Don't worry, you got this."], chunk: "you got this", mean: "เธอทำได้", note: "แทน สู้ๆ ได้ดีกว่า fighting" },
    { th: "ภูมิใจในตัวน้องมากนะ", en: "I'm so proud of you.", alts: ["I'm really proud of you."], chunk: "proud of you", mean: "ภูมิใจในตัวเธอ", note: "ใช้ of ไม่ใช่ for หลัง proud" },
    { th: "อย่าเพิ่งยอมแพ้นะ เกือบได้แล้ว", en: "Don't give up yet.", alts: ["Don't give up, you're almost there."], chunk: "don't give up", mean: "อย่ายอมแพ้", note: "ให้กำลังใจคนที่กำลังท้อ" },
    { th: "แกพรีเซนต์ได้เป๊ะมาก ปังเลย", en: "You nailed it!", alts: ["You totally nailed it."], chunk: "nailed it", mean: "เป๊ะ ทำได้เยี่ยม", note: "ชมว่าทำได้สมบูรณ์แบบ ใช้กับคนสนิท" },
    { th: "เยี่ยมไปเลย ปิดดีลได้แล้ว", en: "Way to go! You closed the deal!", alts: ["Way to go!"], chunk: "way to go", mean: "เยี่ยมไปเลย", note: "ยินดีกับความสำเร็จ อย่าสับสนกับถามทาง" },
    { th: "อดทนอีกนิดนะ ช่วงนี้งานหนักจริง", en: "Hang in there.", alts: ["Hang in there, it'll get better."], chunk: "hang in there", mean: "อดทนไว้ สู้ๆ", note: "ปลอบเพื่อนร่วมงานที่กำลังเจอช่วงยาก" },
    { th: "สมควรได้เลื่อนขั้นแล้ว แกทำงานหนักมาก", en: "You deserve it.", alts: ["You deserve it, seriously."], chunk: "you deserve it", mean: "สมควรได้แล้ว", note: "ใช้ตอนเพื่อนได้เลื่อนขั้นหรือได้รางวัล" }
  ]},
  { day: 26, title: "บ่น ระบาย", items: [
    { th: "วันนี้ประชุมทั้งวัน วันอะไรเนี่ย", en: "Ugh, what a day.", alts: ["What a day."], chunk: "what a day", mean: "วันนี้หนักจริง", note: "บ่นสั้นๆ หลังวันที่วุ่นวาย" },
    { th: "รถติดตอนเช้าแย่ที่สุด", en: "Morning traffic is the worst.", alts: ["The morning traffic was the worst."], chunk: "the worst", mean: "แย่ที่สุด", note: "แชตบ่นแบบนี้บ่อยมาก ไม่ต้องตามด้วยนาม" },
    { th: "ต้องแก้บั๊กเดิมซ้ำแล้วซ้ำเล่า", en: "I keep fixing the same bug over and over.", alts: ["I'm fixing the same bug over and over."], chunk: "over and over", mean: "ซ้ำแล้วซ้ำเล่า", note: "keep + -ing = ทำซ้ำไม่หยุด" },
    { th: "เน็ตออฟฟิศช้าจนจะบ้า", en: "The office Wi-Fi drives me crazy.", alts: ["The Wi-Fi here drives me crazy."], chunk: "drives me crazy", mean: "ทำฉันจะบ้า", note: "บ่นสิ่งที่ทำให้หงุดหงิดซ้ำๆ" },
    { th: "ทนคนไม่ปิดไมค์ในคอลไม่ได้จริงๆ", en: "I can't stand people who don't mute on calls.", alts: ["I can't stand it when people don't mute."], chunk: "can't stand", mean: "ทนไม่ได้", note: "ตามด้วยนามหรือ -ing ไม่ใช่ to" },
    { th: "ขอบ่นหน่อยนะ แค่อยากระบาย", en: "I just need to vent.", alts: ["I need to vent for a minute."], chunk: "need to vent", mean: "ขอระบายหน่อย", note: "บอกว่าไม่ได้ขอคำแนะนำ แค่อยากให้ฟัง" },
    { th: "คนที่ชอบกด reply all นี่น่ารำคาญมาก", en: "People who reply-all really get on my nerves.", alts: ["Reply-all people get on my nerves."], chunk: "on my nerves", mean: "กวนประสาท", note: "บ่นคนหรือนิสัยที่ทำให้รำคาญ" },
    { th: "เอือมกับระบบเก่าตัวนี้มาก", en: "I'm fed up with this old system.", alts: ["I'm so fed up with this old system."], chunk: "fed up with", mean: "เบื่อเต็มทน", note: "เบื่อจนทนไม่ไหว แรงกว่า tired of" },
    { th: "ไม่ไหวแล้วกับโปรเจกต์นี้", en: "I'm so done with this project.", alts: ["I'm so done with this."], chunk: "so done with", mean: "พอกันที เลิกสนแล้ว", note: "ภาษาพูด แปลว่าพอแล้ว ไม่เอาแล้ว พูดกับคนสนิท" },
    { th: "แก้ requirement อีกรอบ พอแล้ว ทนไม่ไหวแล้ว", en: "That's the last straw.", alts: ["This is the last straw."], chunk: "the last straw", mean: "ฟางเส้นสุดท้าย", note: "เรื่องสุดท้ายที่ทำให้ระเบิด" }
  ]},
  { day: 27, title: "ตัดสินใจ ลังเล เปลี่ยนใจ", items: [
    { th: "ขอคิดดูก่อนนะ", en: "Let me think about it.", alts: ["Let me think about it first."], chunk: "let me think", mean: "ขอคิดแป๊บ", note: "ยืดเวลาตอบแบบสุภาพ" },
    { th: "เปลี่ยนใจแล้ว ไม่ออกไปกินข้างนอกละ", en: "I changed my mind.", alts: ["Actually, I changed my mind."], chunk: "changed my mind", mean: "เปลี่ยนใจแล้ว", note: "ใช้ mind ไม่ใช่ heart" },
    { th: "เอาแบบนี้ละกัน", en: "I'll go with this one.", alts: ["Let's go with this one."], chunk: "go with this one", mean: "เลือกอันนี้", note: "ใช้ตอนเลือกตัวเลือกในประชุมหรือเลือกเมนู" },
    { th: "ยังเลือกไม่ได้เลยว่าจะใช้ framework ไหน", en: "I can't make up my mind on the framework.", alts: ["I still can't make up my mind."], chunk: "make up my mind", mean: "ตัดสินใจ", note: "ไม่เกี่ยวกับแต่งหน้า แปลว่าตัดสินใจ" },
    { th: "ไหนๆ ก็อยู่ออฟฟิศแล้ว ทำให้เสร็จเลยละกัน", en: "Might as well finish it now.", alts: ["I might as well finish it now."], chunk: "might as well", mean: "งั้น...ไปเลยดีกว่า", note: "ไหนๆ ก็... ทำไปเลยดีกว่า" },
    { th: "ลังเลระหว่างสองไลบรารีนี้มาก", en: "I'm torn between these two libraries.", alts: ["I'm torn between the two libraries."], chunk: "torn between", mean: "ลังเลระหว่าง...", note: "ลังเลระหว่างสองทางที่ดีพอๆ กัน" },
    { th: "ขอเก็บไปคิดคืนนึงก่อนนะ", en: "Let me sleep on it.", alts: ["I'll sleep on it."], chunk: "sleep on it", mean: "ขอคิดดูก่อนสักคืน", note: "ไม่ได้นอนทับ แปลว่าขอคิดข้ามคืน" },
    { th: "ตกลงไปแล้ว แต่เริ่มไม่แน่ใจละ", en: "I'm having second thoughts.", alts: ["I'm starting to have second thoughts."], chunk: "second thoughts", mean: "ชักลังเล เริ่มไม่แน่ใจ", note: "ตัดสินใจไปแล้วแต่เริ่มลังเล" },
    { th: "ยังกลางๆ อยู่ว่าจะเอาไอเดียนี้มั้ย", en: "I'm still on the fence about it.", alts: ["I'm on the fence about this idea."], chunk: "on the fence", mean: "ยังลังเล ไม่เลือกข้าง", note: "ยังไม่เลือกข้าง ยังกลางๆ อยู่" },
    { th: "ตัดสินใจแล้ว ไม่เปลี่ยนแล้วนะ", en: "That's my final decision.", alts: ["It's my final decision."], chunk: "final decision", mean: "ตัดสินใจขั้นสุดท้าย", note: "ปิดการต่อรอง บอกว่าไม่เปลี่ยนแล้ว" }
  ]},
  { day: 28, title: "สำนวนที่คนพูดบ่อยจริง", items: [
    { th: "งานนี้ง่ายมาก กล้วยๆ", en: "It was a piece of cake.", alts: ["That's a piece of cake."], chunk: "piece of cake", mean: "ง่ายมาก กล้วยๆ", note: "แปลว่าง่ายมาก ไม่เกี่ยวกับขนม" },
    { th: "พอแค่นี้ก่อน วันนี้เลิกละ", en: "Let's call it a day.", alts: ["Let's just call it a day."], chunk: "call it a day", mean: "พอแค่นี้ก่อน เลิกงาน", note: "เลิกงานหรือพอแค่นี้ พูดตอนเย็นในทีมบ่อย" },
    { th: "ง่วงละ ไปนอนก่อนนะ", en: "I'm gonna hit the sack.", alts: ["Time to hit the sack."], chunk: "hit the sack", mean: "ไปนอน", note: "แปลว่าไปนอน ไม่ใช่ต่อยกระสอบ" },
    { th: "แผนพังหมด ต้องเริ่มใหม่ตั้งแต่ต้น", en: "We're back to square one.", alts: ["Looks like we're back to square one."], chunk: "back to square one", mean: "กลับไปเริ่มใหม่", note: "= กลับไปจุดเริ่มต้น" },
    { th: "ไม่ได้ยากขนาดนั้นหรอก", en: "It's not rocket science.", alts: ["Come on, it's not rocket science."], chunk: "not rocket science", mean: "ไม่ได้ยากขนาดนั้น", note: "บอกว่าไม่ยาก แอบกวนนิดๆ ใช้กับคนสนิท" },
    { th: "อย่าหลุดปากเรื่องปาร์ตี้เซอร์ไพรส์หัวหน้านะ", en: "Don't spill the beans!", alts: ["Don't spill the beans about the party."], chunk: "spill the beans", mean: "เผลอปากโป้ง เผยความลับ", note: "แปลว่าเผลอบอกความลับ" },
    { th: "เล่นเกมละลายพฤติกรรมกับทีมก่อนดีมั้ย", en: "Let's play a game to break the ice.", alts: ["Let's do something to break the ice."], chunk: "break the ice", mean: "ละลายพฤติกรรม", note: "ทำให้บรรยากาศหายเกร็งตอนเจอกันครั้งแรก" },
    { th: "นานๆ ทีหัวหน้าจะเลี้ยงข้าว", en: "Our boss buys lunch once in a blue moon.", alts: ["The boss treats us once in a blue moon."], chunk: "once in a blue moon", mean: "นานๆ ที", note: "แปลว่านานๆ ครั้ง ไม่เกี่ยวกับพระจันทร์" },
    { th: "อย่าอ้อมค้อม พูดมาเลย", en: "Stop beating around the bush.", alts: ["Don't beat around the bush."], chunk: "around the bush", mean: "พูดอ้อมค้อม", note: "บอกให้พูดเข้าเรื่อง ไม่ต้องอ้อม" },
    { th: "ทีนี้ก็แล้วแต่ลูกค้าละ", en: "The ball's in their court.", alts: ["The ball is in their court now."], chunk: "in their court", mean: "ตาเขาตัดสินใจแล้ว", note: "ถึงตาอีกฝ่ายตัดสินใจหรือตอบแล้ว" }
  ]},
  { day: 29, title: "วันแรกที่ทำงานใหม่ แนะนำตัวกับทีม", items: [
    { th: "ยินดีที่ได้รู้จักทุกคนนะ", en: "Nice to meet you all.", alts: ["It's nice to meet you all.", "Great to meet you all."], chunk: "meet you all", mean: "ได้เจอทุกคน", note: "ทักทั้งทีมพร้อมกันวันแรก" },
    { th: "ขอเล่าเกี่ยวกับตัวเองนิดนึงนะ", en: "Let me tell you a bit about myself.", alts: ["I'll tell you a bit about myself."], chunk: "a bit about myself", mean: "เล่าเรื่องตัวเองนิดนึง", note: "เปิดก่อนแนะนำตัว ไม่ต้องใช้ introduce myself" },
    { th: "เราเข้ามาในตำแหน่งเว็บดีเวลอปเปอร์", en: "I'm joining as a web developer.", alts: ["I'm joining as a frontend developer."], chunk: "joining as", mean: "มาร่วมทีมในตำแหน่ง...", note: "บอกตำแหน่งในทีมใหม่ อย่าลืม a หน้าตำแหน่ง" },
    { th: "ก่อนหน้านี้เคยทำที่เอเจนซี่", en: "I used to work at an agency.", alts: ["I used to work at a digital agency."], chunk: "used to work at", mean: "เคยทำงานที่...", note: "เล่างานเก่า used to = เคยแต่ตอนนี้ไม่แล้ว" },
    { th: "ห้องประชุมอยู่ตรงไหนเหรอ", en: "Where can I find the meeting room?", alts: ["Sorry, where can I find the meeting room?"], chunk: "where can i find", mean: "...อยู่ตรงไหน", note: "ถามหาของหรือที่ทาง สุภาพกว่า Where is" },
    { th: "เรื่องนี้ควรไปถามใครดี", en: "Who should I ask about this?", alts: ["Who should I ask?"], chunk: "who should i ask", mean: "ควรถามใครดี", note: "ถามคนที่ดูแลเรื่องนั้น ใช้บ่อยช่วงแรก" },
    { th: "ขอโทษนะ เรายังใหม่อยู่เลย", en: "Sorry, I'm still new here.", alts: ["I'm still new here."], chunk: "still new here", mean: "ยังใหม่อยู่ที่นี่", note: "ขอให้อีกฝ่ายเข้าใจถ้ายังไม่รู้เรื่อง" },
    { th: "ขอถามอะไรหน่อยได้มั้ย", en: "Mind if I ask you something?", alts: ["Mind if I ask a quick question?"], chunk: "mind if i ask", mean: "ขอถามหน่อยได้ไหม", note: "ขัดจังหวะเพื่อนร่วมงานแบบสุภาพ" },
    { th: "ตื่นเต้นที่จะได้ทำงานกับทุกคน", en: "I'm excited to work with you all.", alts: ["I'm really excited to work with everyone."], chunk: "excited to work with", mean: "ตื่นเต้นที่จะได้ทำงานกับ...", note: "ปิดท้ายการแนะนำตัวให้ฟังเป็นมิตร" },
    { th: "ยังจับทางไม่ค่อยได้ แต่กำลังเรียนรู้อยู่", en: "I'm still getting the hang of it.", alts: ["I'm still getting the hang of things."], chunk: "getting the hang of", mean: "เริ่มจับทางได้", note: "บอกว่ากำลังปรับตัว ฟังดีกว่า I don't know" }
  ]}
);
