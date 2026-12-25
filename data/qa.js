// "ถามตอบ": hear a question the way a coworker asks it, answer out loud within a few seconds.
// The point is not to freeze: every question has two ready answers made of learned chunks.
// q = what you hear (English), qth = what it means; a = two ways to answer, each with the chunks it uses (exact `chunk` strings).
window.QA = [
  // ---------- small talk ----------
  { id: "q01", kind: "talk", q: "Hey, how's it going?", qth: "เป็นไงบ้าง", a: [
    { en: "Can't complain. How've you been?", use: ["can't complain", "how've you been"] },
    { en: "Not much, just a long day.", use: ["not much", "long day"] } ] },
  { id: "q02", kind: "talk", q: "How was your weekend?", qth: "วันหยุดเสาร์อาทิตย์เป็นไงบ้าง", a: [
    { en: "Pretty good. I just took it easy.", use: ["took it easy"] },
    { en: "I just wanted to stay in and sleep in.", use: ["stay in", "sleep in"] } ] },
  { id: "q03", kind: "talk", q: "Any plans for the weekend?", qth: "เสาร์อาทิตย์นี้มีแผนอะไรมั้ย", a: [
    { en: "Not really. I'll just run some errands.", use: ["run some errands"] },
    { en: "I'm going on a day trip with friends.", use: ["a day trip"] } ] },
  { id: "q04", kind: "talk", q: "Where are you originally from?", qth: "จริงๆ เป็นคนที่ไหน", a: [
    { en: "I'm originally from Bangkok.", use: ["originally from"] },
    { en: "Bangkok. I used to work at a company there.", use: ["used to work at"] } ] },
  { id: "q05", kind: "talk", q: "How long have you been here?", qth: "มาอยู่ที่นี่นานแค่ไหนแล้ว", a: [
    { en: "Just a few weeks. I'm still new here.", use: ["still new here"] },
    { en: "Not long. I'm still learning the ropes.", use: ["learning the ropes"] } ] },
  { id: "q06", kind: "talk", q: "Wanna grab lunch with us?", qth: "ไปกินข้าวเที่ยงด้วยกันมั้ย", a: [
    { en: "Sure, count me in!", use: ["count me in"] },
    { en: "I'm crazy busy today. Can I take a rain check?", use: ["crazy busy", "take a rain check"] } ] },
  { id: "q07", kind: "talk", q: "We're doing a coffee run. Want anything?", qth: "จะไปซื้อกาแฟ เอาอะไรมั้ย", a: [
    { en: "I'm good, thanks a lot though.", use: ["i'm good", "thanks a lot"] },
    { en: "Yes please, a latte, less sweet. I owe you one.", use: ["less sweet", "owe you one"] } ] },
  { id: "q08", kind: "talk", q: "You look tired. Are you okay?", qth: "ดูเหนื่อยๆ นะ โอเคมั้ย", a: [
    { en: "I'm fine, I just barely slept last night.", use: ["barely slept"] },
    { en: "Just worn out. It's been a long week.", use: ["worn out", "a long week"] } ] },
  { id: "q09", kind: "talk", q: "How's the new job so far?", qth: "งานใหม่เป็นไงบ้าง", a: [
    { en: "So far so good. I'm getting the hang of it.", use: ["so far so good", "getting the hang of"] },
    { en: "It's good. I'm still getting up to speed.", use: ["getting up to speed"] } ] },
  { id: "q10", kind: "talk", q: "Do you want to join us for dinner Friday?", qth: "ศุกร์นี้ไปกินข้าวเย็นด้วยกันมั้ย", a: [
    { en: "Sounds good! I'm down.", use: ["sounds good", "i'm down"] },
    { en: "I can't make it this time. Maybe next time!", use: ["can't make it", "maybe next time"] } ] },
  { id: "q11", kind: "talk", q: "Sorry, I'm a bit late!", qth: "ขอโทษนะ มาช้าไปหน่อย", a: [
    { en: "No worries, we just started.", use: ["no worries"] },
    { en: "It's all good. Don't worry about it.", use: ["it's all good", "don't worry about it"] } ] },
  { id: "q12", kind: "talk", q: "Thanks so much for your help!", qth: "ขอบคุณมากที่ช่วยนะ", a: [
    { en: "No worries, happy to help.", use: ["no worries", "happy to help"] },
    { en: "Anytime. I've got your back.", use: ["got your back"] } ] },
  { id: "q13", kind: "talk", q: "Can you tell us a bit about yourself?", qth: "ช่วยเล่าเกี่ยวกับตัวเองหน่อย", a: [
    { en: "Sure. I'm joining as a test development engineer.", use: ["joining as"] },
    { en: "I used to work at a software company in Bangkok.", use: ["used to work at"] } ] },

  // ---------- meetings and calls ----------
  { id: "q14", kind: "meet", q: "So, what are you working on today?", qth: "วันนี้ทำอะไรอยู่", a: [
    { en: "I worked on the script. Now I'm planning to test it.", use: ["worked on", "planning to"] },
    { en: "I'm working on the new test station. No blockers.", use: ["i'm working on", "no blockers"] } ] },
  { id: "q15", kind: "meet", q: "Any blockers?", qth: "ติดอะไรมั้ย", a: [
    { en: "No blockers. That's it from me.", use: ["no blockers", "that's it from me"] },
    { en: "I'm blocked on the fixture. I'm waiting on the parts.", use: ["blocked on", "waiting on"] } ] },
  { id: "q16", kind: "meet", q: "When do you think it'll be done?", qth: "คิดว่าจะเสร็จเมื่อไหร่", a: [
    { en: "It should be done by Friday.", use: ["should be done by"] },
    { en: "It's almost done. By end of day.", use: ["almost done", "by end of day"] } ] },
  { id: "q17", kind: "meet", q: "Can you hear me okay?", qth: "ได้ยินชัดมั้ย", a: [
    { en: "Yes, loud and clear. Can you see my screen?", use: ["see my screen"] },
    { en: "Sorry, you're breaking up. Can you say that again?", use: ["breaking up", "say that again"] } ] },
  { id: "q18", kind: "meet", q: "Does that make sense?", qth: "เข้าใจมั้ย", a: [
    { en: "Yes, makes sense. Thanks for explaining.", use: ["makes sense", "thanks for explaining"] },
    { en: "Just to clarify, you mean the second station?", use: ["just to clarify"] } ] },
  { id: "q19", kind: "meet", q: "Any questions before we wrap up?", qth: "มีคำถามมั้ยก่อนจบ", a: [
    { en: "No, I think we're on the same page.", use: ["on the same page"] },
    { en: "Just one small thing. Can we go back to the yield?", use: ["one small thing", "go back to"] } ] },
  { id: "q20", kind: "meet", q: "Does Thursday at two work for you?", qth: "พฤหัสบ่ายสองสะดวกมั้ย", a: [
    { en: "That works for me. I'll send you an invite.", use: ["that works for me", "send you an invite"] },
    { en: "Sorry, I'm double-booked then. What time works for you?", use: ["double-booked", "what time works"] } ] },
  { id: "q21", kind: "meet", q: "Could you share your screen?", qth: "แชร์จอหน่อยได้มั้ย", a: [
    { en: "Sure, let me share my screen. Can you see my screen?", use: ["share my screen", "see my screen"] },
    { en: "Sure thing. Give me a sec.", use: ["sure thing"] } ] },
  { id: "q22", kind: "meet", q: "What do you think?", qth: "คุณคิดว่าไง", a: [
    { en: "I think so too. Good point.", use: ["i think so", "good point"] },
    { en: "To be honest, I'm not sure about the timeline.", use: ["to be honest", "not sure about"] } ] },
  { id: "q23", kind: "meet", q: "Can you give us a quick update?", qth: "อัปเดตสั้นๆ หน่อยได้มั้ย", a: [
    { en: "Sure. We're on track and made some progress.", use: ["on track", "made some progress"] },
    { en: "We're a bit behind schedule. I'll keep you posted.", use: ["behind schedule", "keep you posted"] } ] },
  { id: "q24", kind: "meet", q: "Are you still there? You're on mute.", qth: "ยังอยู่มั้ย ปิดไมค์อยู่นะ", a: [
    { en: "Sorry about that! Can you hear me now?", use: ["sorry about that", "can you hear me"] },
    { en: "My bad. Sorry, can you say that again?", use: ["my bad", "say that again"] } ] },
  { id: "q25", kind: "meet", q: "Could you confirm the test schedule?", qth: "ช่วยยืนยันตารางเทสหน่อย", a: [
    { en: "Sure, it's scheduled for next Monday.", use: ["scheduled for"] },
    { en: "Let me check and get back to you.", use: ["let me check", "get back to you"] } ] },
  { id: "q26", kind: "meet", q: "What are the next steps?", qth: "ขั้นต่อไปคืออะไร", a: [
    { en: "I'll send you the report and follow up on that.", use: ["send you the report", "follow up on that"] },
    { en: "Let's go over the action items.", use: ["go over", "action items"] } ] },
  { id: "q27", kind: "meet", q: "Do we have full test coverage?", qth: "เทสครอบคลุมครบมั้ย", a: [
    { en: "Not yet. There's a risk of missing some failures.", use: ["a risk of"] },
    { en: "Yes, we have full test coverage now.", use: ["full test coverage"] } ] },
  { id: "q28", kind: "meet", q: "Can we take this offline?", qth: "เรื่องนี้ไปคุยกันทีหลังได้มั้ย", a: [
    { en: "Sure, let's hop on a call later.", use: ["hop on a call"] },
    { en: "Sounds good. Ping me after the meeting.", use: ["sounds good", "ping me"] } ] },

  // ---------- test station, debug, the line ----------
  { id: "q29", kind: "line", q: "Is station three back up?", qth: "สถานีสามใช้ได้แล้วหรือยัง", a: [
    { en: "Yes, it's up and running.", use: ["up and running"] },
    { en: "Not yet. It's still acting up.", use: ["acting up"] } ] },
  { id: "q30", kind: "line", q: "Why is this unit failing?", qth: "ทำไมตัวนี้เทสไม่ผ่าน", a: [
    { en: "It's probably the fixture. Let me check.", use: ["it's probably", "let me check"] },
    { en: "I'm not sure yet. I'll look into it.", use: ["i'm not sure", "look into it"] } ] },
  { id: "q31", kind: "line", q: "Can you take a look at this failure?", qth: "ช่วยดูของเสียตัวนี้หน่อย", a: [
    { en: "Sure, on it. Send me the logs.", use: ["on it", "send me the logs"] },
    { en: "Sure thing. Where did it fail?", use: ["sure thing"] } ] },
  { id: "q32", kind: "line", q: "What's the yield today?", qth: "yield วันนี้เท่าไหร่", a: [
    { en: "First pass yield dropped a lot this morning.", use: ["first pass yield", "dropped a lot"] },
    { en: "It's good. Most failures passed on retest.", use: ["most failures", "passed on retest"] } ] },
  { id: "q33", kind: "line", q: "Did you find the root cause?", qth: "เจอต้นเหตุหรือยัง", a: [
    { en: "Yes, I figured out the root cause.", use: ["figured out", "the root cause"] },
    { en: "Not yet. It's an intermittent issue.", use: ["intermittent issue"] } ] },
  { id: "q34", kind: "line", q: "Is the new test program ready?", qth: "โปรแกรมเทสใหม่พร้อมหรือยัง", a: [
    { en: "Yes, it's ready for testing.", use: ["ready for testing"] },
    { en: "Almost. I pushed a fix, it should be good now.", use: ["pushed a fix", "should be good now"] } ] },
  { id: "q35", kind: "line", q: "Should we stop the line?", qth: "ควรหยุดไลน์มั้ย", a: [
    { en: "Yes, stop the line and set aside the failed units.", use: ["stop the line", "set aside"] },
    { en: "No, resume testing. It only happens with one fixture.", use: ["resume testing", "only happens with"] } ] },
  { id: "q36", kind: "line", q: "What should I do if it happens again?", qth: "ถ้าเกิดอีกให้ทำไง", a: [
    { en: "Take a photo of the screen and ping me.", use: ["take a photo of", "ping me"] },
    { en: "If it happens again, plug it back in and retest.", use: ["if it happens again", "plug it back in"] } ] },
  { id: "q37", kind: "line", q: "Why is it failing at the same step?", qth: "ทำไมพังที่ขั้นเดิมตลอด", a: [
    { en: "Maybe it's not seated properly. Let me check.", use: ["seated properly", "let me check"] },
    { en: "It needs to be calibrated. I'll fix it for now.", use: ["needs to be calibrated", "for now"] } ] },
  { id: "q38", kind: "line", q: "Did it pass?", qth: "ผ่านมั้ย", a: [
    { en: "Yes, it passed all the tests.", use: ["passed all the tests"] },
    { en: "No, it failed at the power test.", use: ["failed at"] } ] },
  { id: "q39", kind: "line", q: "Got a sec? I need some help.", qth: "ว่างมั้ย ขอให้ช่วยหน่อย", a: [
    { en: "Sure, what's up?", use: ["what's up"] },
    { en: "I'm in a meeting. Can I get back to you?", use: ["in a meeting", "get back to you"] } ] },
  { id: "q40", kind: "line", q: "Any idea why it works fine on my station?", qth: "รู้มั้ยทำไมที่สถานีเราใช้ได้ปกติ", a: [
    { en: "I'm not sure. Let's look at the trend.", use: ["i'm not sure", "look at the trend"] },
    { en: "Let me check. I'll get to the bottom of it.", use: ["let me check", "get to the bottom of"] } ] },
  { id: "q41", kind: "line", q: "Can you cover the shift change for me?", qth: "ช่วยดูช่วงเปลี่ยนกะแทนหน่อยได้มั้ย", a: [
    { en: "Sure, I'll handle it. No worries.", use: ["i'll handle", "no worries"] },
    { en: "Sorry, I can't make it. I'm heading out early.", use: ["can't make it", "heading out"] } ] },
  { id: "q42", kind: "line", q: "Did you get my message?", qth: "ได้รับข้อความหรือยัง", a: [
    { en: "Yes, just saw this. Thanks for letting me know.", use: ["just saw this", "thanks for letting me know"] },
    { en: "Sorry for the late reply. I'm on it.", use: ["sorry for the late reply", "on it"] } ] },
  { id: "q43", kind: "line", q: "Can you double-check these results?", qth: "ช่วยเช็กผลพวกนี้อีกรอบหน่อย", a: [
    { en: "Sure, I'll double-check and keep you posted.", use: ["double-check", "keep you posted"] },
    { en: "Will do. As soon as I can.", use: ["will do", "as soon as i can"] } ] },
  { id: "q44", kind: "line", q: "Is this doable by tomorrow?", qth: "พรุ่งนี้ทันมั้ย", a: [
    { en: "It's a tight deadline, but I'll try.", use: ["tight deadline"] },
    { en: "I need a bit more time. A lot on my plate.", use: ["a bit more time", "a lot on my plate"] } ] },
  { id: "q45", kind: "line", q: "Can you walk me through the setup?", qth: "ช่วยอธิบายการตั้งเครื่องทีละขั้นหน่อย", a: [
    { en: "Sure, happy to help. Let's go over it.", use: ["happy to help", "go over"] },
    { en: "Sure. First, put on your ESD strap.", use: ["ESD strap"] } ] },
  // ---------- more small talk ----------
  { id: "q46", kind: "talk", q: "What have you been up to?", qth: "ช่วงนี้ทำอะไรอยู่บ้าง", a: [
    { en: "Not much. Just getting up to speed at work.", use: ["not much", "getting up to speed"] },
    { en: "I've been crazy busy with the new job.", use: ["crazy busy"] } ] },
  { id: "q47", kind: "talk", q: "Long time no see! How've you been?", qth: "ไม่เจอกันนานเลย ช่วงนี้เป็นไงบ้าง", a: [
    { en: "Good to see you! Can't complain.", use: ["good to see you", "can't complain"] },
    { en: "Long time no see! I've been crazy busy.", use: ["long time no see", "crazy busy"] } ] },
  { id: "q48", kind: "talk", q: "Are you free after work?", qth: "เลิกงานแล้วว่างมั้ย", a: [
    { en: "Sure, I'm down. What time works?", use: ["i'm down", "what time works"] },
    { en: "Sorry, I can't make it today. Maybe next time.", use: ["can't make it", "maybe next time"] } ] },
  { id: "q49", kind: "talk", q: "How are you feeling today?", qth: "วันนี้รู้สึกเป็นไงบ้าง", a: [
    { en: "I don't feel well. I have a headache.", use: ["i don't feel well", "a headache"] },
    { en: "Better, thanks. I'll get some rest tonight.", use: ["get some rest"] } ] },
  { id: "q50", kind: "talk", q: "Happy Friday! Any plans for tonight?", qth: "สุขสันต์วันศุกร์ คืนนี้มีแพลนอะไรมั้ย", a: [
    { en: "Happy Friday! I'm just gonna stay in.", use: ["happy Friday", "stay in"] },
    { en: "I'll hang out with friends. It's been a long week.", use: ["hang out", "a long week"] } ] },
  { id: "q51", kind: "talk", q: "Want to grab a bite later?", qth: "เดี๋ยวไปหาอะไรกินกันมั้ย", a: [
    { en: "Count me in!", use: ["count me in"] },
    { en: "I'll pass. I'm beat today.", use: ["i'll pass", "i'm beat"] } ] },
  { id: "q52", kind: "talk", q: "Do you like spicy food?", qth: "ชอบกินเผ็ดมั้ย", a: [
    { en: "To be honest, I'm not a big fan.", use: ["to be honest", "not a big fan"] },
    { en: "For sure. It's my cup of tea.", use: ["for sure", "my cup of tea"] } ] },
  { id: "q53", kind: "talk", q: "Have you tried the place across the street?", qth: "เคยลองร้านฝั่งตรงข้ามรึยัง", a: [
    { en: "Not yet. Wanna grab lunch there?", use: ["wanna grab"] },
    { en: "Yeah, it's pretty cool but a bit pricey.", use: ["pretty cool", "a bit pricey"] } ] },
  { id: "q54", kind: "talk", q: "You seem stressed. Everything okay?", qth: "ดูเครียดๆ นะ โอเคมั้ย", a: [
    { en: "I'm a bit stressed out. A lot on my plate.", use: ["stressed out", "a lot on my plate"] },
    { en: "I'm okay. It's just been a long day.", use: ["long day"] } ] },
  { id: "q55", kind: "talk", q: "Did you sleep okay?", qth: "เมื่อคืนนอนหลับดีมั้ย", a: [
    { en: "Not really. I barely slept.", use: ["barely slept"] },
    { en: "I stayed up late, so I'm worn out.", use: ["stayed up late", "worn out"] } ] },
  { id: "q56", kind: "talk", q: "Guess what? I got the promotion!", qth: "รู้มั้ย ได้เลื่อนตำแหน่งแล้ว", a: [
    { en: "No way! You deserve it.", use: ["no way", "you deserve it"] },
    { en: "Way to go! I'm so proud of you.", use: ["way to go", "proud of you"] } ] },
  { id: "q57", kind: "talk", q: "I'm so nervous about my presentation.", qth: "ตื่นเต้นเรื่องพรีเซนต์มากเลย", a: [
    { en: "You got this. Hang in there.", use: ["you got this", "hang in there"] },
    { en: "Don't worry about it. It's a piece of cake for you.", use: ["don't worry about it", "piece of cake"] } ] },
  { id: "q58", kind: "talk", q: "How do you get to work?", qth: "มาทำงานยังไง", a: [
    { en: "I usually grab a taxi.", use: ["grab a taxi"] },
    { en: "It's within walking distance, so I walk.", use: ["within walking distance"] } ] },
  { id: "q59", kind: "talk", q: "How long does it take you to get here?", qth: "มาถึงที่นี่ใช้เวลานานมั้ย", a: [
    { en: "About thirty minutes if I'm not stuck in traffic.", use: ["stuck in traffic"] },
    { en: "It depends. Sometimes it's an hour.", use: ["it depends"] } ] },
  { id: "q60", kind: "talk", q: "Do you want me to pick you up?", qth: "ให้ไปรับมั้ย", a: [
    { en: "That'd be great. I owe you one.", use: ["owe you one"] },
    { en: "I'm good, thanks. I'm on my way.", use: ["i'm good", "on my way"] } ] },
  { id: "q61", kind: "talk", q: "Have a good weekend!", qth: "เสาร์อาทิตย์นี้ขอให้สนุกนะ", a: [
    { en: "Thanks, you too. Have a good one!", use: ["have a good one"] },
    { en: "Thanks! Get some rest, see you Monday.", use: ["get some rest"] } ] },
  { id: "q62", kind: "talk", q: "What do you do for fun?", qth: "ว่างๆ ชอบทำอะไร", a: [
    { en: "I like to hang out with friends.", use: ["hang out"] },
    { en: "Honestly, I like to stay in and sleep in.", use: ["stay in", "sleep in"] } ] },
  { id: "q63", kind: "talk", q: "Did you watch the game last night?", qth: "เมื่อคืนดูบอลมั้ย", a: [
    { en: "Nah, it's not my thing.", use: ["not my thing"] },
    { en: "Yeah! It was pretty cool.", use: ["pretty cool"] } ] },
  { id: "q64", kind: "talk", q: "Can you do me a favor?", qth: "ช่วยอะไรหน่อยได้มั้ย", a: [
    { en: "Sure thing. What do you need?", use: ["sure thing"] },
    { en: "Happy to help. What is it?", use: ["happy to help"] } ] },
  { id: "q65", kind: "talk", q: "Sorry, I forgot to reply to your message.", qth: "ขอโทษนะ ลืมตอบข้อความ", a: [
    { en: "No worries. It's all good.", use: ["no worries", "it's all good"] },
    { en: "No big deal. Don't worry about it.", use: ["no big deal", "don't worry about it"] } ] },
  { id: "q66", kind: "talk", q: "Thanks for covering for me yesterday.", qth: "ขอบคุณที่เมื่อวานทำงานแทนให้นะ", a: [
    { en: "No worries. I've got your back.", use: ["no worries", "got your back"] },
    { en: "Happy to help. You'd do the same.", use: ["happy to help"] } ] },
  { id: "q67", kind: "talk", q: "How long have you worked in testing?", qth: "ทำงานเทสมานานแค่ไหนแล้ว", a: [
    { en: "I'm still new here, but I'm learning the ropes.", use: ["still new here", "learning the ropes"] },
    { en: "About three years. I used to work at another factory.", use: ["used to work at"] } ] },
  { id: "q68", kind: "talk", q: "Let's grab coffee and catch up sometime.", qth: "ไว้ไปกินกาแฟคุยอัปเดตกันนะ", a: [
    { en: "Sounds good! Are you free Friday?", use: ["sounds good", "are you free"] },
    { en: "I'm down. Let's say Friday?", use: ["i'm down", "let's say"] } ] },
  { id: "q69", kind: "talk", q: "Are you getting used to the new job?", qth: "เริ่มชินกับงานใหม่รึยัง", a: [
    { en: "Yes, I'm getting the hang of it.", use: ["getting the hang of"] },
    { en: "Kind of. So far so good.", use: ["kind of", "so far so good"] } ] },
  { id: "q70", kind: "talk", q: "Something came up. Can we push it back?", qth: "มีธุระเข้ามา ขอเลื่อนได้มั้ย", a: [
    { en: "No worries. What time works for you?", use: ["no worries", "what time works"] },
    { en: "Sure, let's take a rain check.", use: ["take a rain check"] } ] },
  // ---------- more meetings ----------
  { id: "q71", kind: "meet", q: "Can you say that again? You're breaking up.", qth: "พูดอีกทีได้มั้ย เสียงขาดๆ", a: [
    { en: "Sorry about that. Can you hear me now?", use: ["sorry about that", "can you hear me"] },
    { en: "Let me turn off my camera. Is that better?", use: ["turn off my camera"] } ] },
  { id: "q72", kind: "meet", q: "Sorry, can I jump in here?", qth: "ขอโทษ ขอพูดแทรกหน่อยได้มั้ย", a: [
    { en: "Sure thing, go ahead.", use: ["sure thing"] },
    { en: "Of course. Feel free to jump in anytime.", use: ["feel free to"] } ] },
  { id: "q73", kind: "meet", q: "Sorry, you lost me. Can you explain again?", qth: "ขอโทษ ตามไม่ทัน อธิบายอีกทีได้มั้ย", a: [
    { en: "Sure. Let me go back to the last slide.", use: ["go back to"] },
    { en: "No problem. Just to clarify, the test failed twice.", use: ["just to clarify"] } ] },
  { id: "q74", kind: "meet", q: "Are we on track for the release?", qth: "งานจะทันกำหนดปล่อยมั้ย", a: [
    { en: "So far so good. We're on track.", use: ["so far so good", "on track"] },
    { en: "We're behind schedule. I need a bit more time.", use: ["behind schedule", "a bit more time"] } ] },
  { id: "q75", kind: "meet", q: "Do you have a ballpark figure for the cost?", qth: "พอมีตัวเลขค่าใช้จ่ายคร่าวๆ มั้ย", a: [
    { en: "Off the top of my head, two dollars per unit.", use: ["off the top of my head", "per unit"] },
    { en: "It's still up in the air. I'll get back to you.", use: ["up in the air", "get back to you"] } ] },
  { id: "q76", kind: "meet", q: "Can you give us a quick recap?", qth: "ช่วยสรุปสั้นๆ ให้หน่อย", a: [
    { en: "Sure. In a nutshell, the yield dropped a lot.", use: ["in a nutshell", "dropped a lot"] },
    { en: "So basically, most failures passed on retest.", use: ["so basically", "most failures", "passed on retest"] } ] },
  { id: "q77", kind: "meet", q: "Who's in charge of the new fixture?", qth: "ใครดูแลฟิกซ์เจอร์ตัวใหม่", a: [
    { en: "I'm in charge of it. I'll handle it.", use: ["in charge of", "i'll handle"] },
    { en: "It's not my area, but let me check.", use: ["not my area", "let me check"] } ] },
  { id: "q78", kind: "meet", q: "Can you send me the report by end of day?", qth: "ส่งรายงานให้ภายในวันนี้ได้มั้ย", a: [
    { en: "Will do. I'll send you the report.", use: ["will do", "send you the report"] },
    { en: "I'll try, but it's a tight deadline.", use: ["tight deadline"] } ] },
  { id: "q79", kind: "meet", q: "Should we loop in the engineering team?", qth: "ควรดึงทีมวิศวกรมาร่วมด้วยมั้ย", a: [
    { en: "Yes, let's loop in their lead.", use: ["loop in"] },
    { en: "Not yet. Let's circle back next week.", use: ["circle back"] } ] },
  { id: "q80", kind: "meet", q: "Just so you know, I have a hard stop at three.", qth: "บอกไว้ก่อนนะ บ่ายสามต้องออกตรงเวลา", a: [
    { en: "No worries. Let's get down to business.", use: ["no worries", "get down to business"] },
    { en: "Got it. Let's go over the action items first.", use: ["got it", "go over", "action items"] } ] },
  { id: "q81", kind: "meet", q: "Let's go around the room. Any updates?", qth: "ไล่ทีละคนนะ มีอัปเดตอะไรบ้าง", a: [
    { en: "I worked on the fixture. No blockers.", use: ["worked on", "no blockers"] },
    { en: "I'm blocked on the parts. That's it from me.", use: ["blocked on", "that's it from me"] } ] },
  { id: "q82", kind: "meet", q: "Are we all aligned on the plan?", qth: "ทุกคนเห็นตรงกันเรื่องแผนนะ", a: [
    { en: "Yes, I think we're on the same page.", use: ["on the same page"] },
    { en: "Mostly. One small thing about the schedule.", use: ["one small thing"] } ] },
  { id: "q83", kind: "meet", q: "Any feedback on my test plan?", qth: "มีคอมเมนต์เรื่องแผนเทสของเรามั้ย", a: [
    { en: "Looks good to me. Nice work.", use: ["looks good to me", "nice work"] },
    { en: "A couple of comments. You might want to add tests.", use: ["a couple of comments", "you might want to"] } ] },
  { id: "q84", kind: "meet", q: "Can we meet tomorrow to go over this?", qth: "พรุ่งนี้มาคุยไล่เรื่องนี้กันได้มั้ย", a: [
    { en: "Sure thing. I'll send you an invite now.", use: ["sure thing", "send you an invite"] },
    { en: "Will do. What time works for you?", use: ["will do", "what time works"] } ] },
  { id: "q85", kind: "meet", q: "We're running over. Should we stop here?", qth: "เกินเวลาแล้ว พอแค่นี้ก่อนมั้ย", a: [
    { en: "Let's call it a day and table this.", use: ["call it a day", "table this"] },
    { en: "Sorry, I have to drop off. Ping me later.", use: ["drop off", "ping me"] } ] },
  { id: "q86", kind: "meet", q: "Can you be a second pair of eyes on this?", qth: "ช่วยดูเรื่องนี้อีกแรงได้มั้ย", a: [
    { en: "Sure, I'll take a look this afternoon.", use: ["take a look"] },
    { en: "Happy to help. Send me the logs.", use: ["happy to help", "send me the logs"] } ] },
  { id: "q87", kind: "meet", q: "When can you get back to me?", qth: "จะตอบกลับได้เมื่อไหร่", a: [
    { en: "First thing tomorrow. Does that work for you?", use: ["first thing tomorrow", "work for you"] },
    { en: "As soon as I can. Probably by end of day.", use: ["as soon as i can", "by end of day"] } ] },
  { id: "q88", kind: "meet", q: "Is there any chance we miss the date?", qth: "มีโอกาสไม่ทันกำหนดมั้ย", a: [
    { en: "Yes, there's a risk of delay from the parts.", use: ["a risk of"] },
    { en: "I don't think so. We're on track.", use: ["i don't think so", "on track"] } ] },
  { id: "q89", kind: "meet", q: "Do we have a date for the build yet?", qth: "รอบผลิตกำหนดวันรึยัง", a: [
    { en: "Not yet. It's still TBD.", use: ["tbd"] },
    { en: "Yes, it's scheduled for next Monday.", use: ["scheduled for"] } ] },
  { id: "q90", kind: "meet", q: "Who can take care of the test report?", qth: "ใครจัดการรายงานเทสได้บ้าง", a: [
    { en: "Leave it to me.", use: ["leave it to me"] },
    { en: "I'll take care of it by EOD.", use: ["take care of", "eod"] } ] },
  { id: "q91", kind: "meet", q: "So, what's the bottom line?", qth: "สรุปแล้วใจความคืออะไร", a: [
    { en: "The bottom line is we need more fixtures.", use: ["the bottom line"] },
    { en: "In a nutshell, it's a no-brainer.", use: ["in a nutshell", "a no-brainer"] } ] },
  { id: "q92", kind: "meet", q: "Can you walk us through the results?", qth: "ช่วยอธิบายผลให้ฟังทีละขั้นหน่อย", a: [
    { en: "Sure. Let me share my screen.", use: ["share my screen"] },
    { en: "Sure. At first, it failed at boot.", use: ["at first", "failed at"] } ] },
  { id: "q93", kind: "meet", q: "Should we try the new idea?", qth: "ควรลองไอเดียใหม่มั้ย", a: [
    { en: "It's a long shot, but worth a try.", use: ["a long shot"] },
    { en: "Let's not jump the gun. Let's sleep on it.", use: ["jump the gun", "sleep on it"] } ] },
  { id: "q94", kind: "meet", q: "Do you have any questions for me?", qth: "มีคำถามอะไรอยากถามเรามั้ย", a: [
    { en: "Just one quick question about the schedule.", use: ["quick question"] },
    { en: "No, it makes sense. Thanks for explaining.", use: ["makes sense", "thanks for explaining"] } ] },
  { id: "q95", kind: "meet", q: "Thanks everyone for joining.", qth: "ขอบคุณทุกคนที่เข้าประชุม", a: [
    { en: "Thanks for your time. Have a good one.", use: ["thanks for your time", "have a good one"] },
    { en: "Thanks! I'll follow up on that today.", use: ["follow up on that"] } ] },
  // ---------- more on the line ----------
  { id: "q96", kind: "line", q: "Station two is acting up again.", qth: "สเตชันสองรวนอีกแล้ว", a: [
    { en: "Let me check. Is the cable seated properly?", use: ["let me check", "seated properly"] },
    { en: "I think it needs to be calibrated.", use: ["needs to be calibrated"] } ] },
  { id: "q97", kind: "line", q: "Why did this unit fail?", qth: "เครื่องนี้เสียเพราะอะไร", a: [
    { en: "It failed at the power test.", use: ["failed at"] },
    { en: "Not sure yet. I'll get to the bottom of it.", use: ["get to the bottom of"] } ] },
  { id: "q98", kind: "line", q: "Is the tester down?", qth: "เครื่องเทสล่มเหรอ", a: [
    { en: "Yes, the tester is down. I'm on it.", use: ["is down", "on it"] },
    { en: "No, it's up and running again.", use: ["up and running"] } ] },
  { id: "q99", kind: "line", q: "What happened to the yield?", qth: "yield เป็นอะไรไป", a: [
    { en: "First pass yield dropped a lot today.", use: ["first pass yield", "dropped a lot"] },
    { en: "It's probably the new fixture.", use: ["it's probably"] } ] },
  { id: "q100", kind: "line", q: "Did you flash the new firmware?", qth: "ลงเฟิร์มแวร์ใหม่รึยัง", a: [
    { en: "Yes, and it passed all the tests.", use: ["passed all the tests"] },
    { en: "Not yet. I haven't gotten to it.", use: ["gotten to"] } ] },
  { id: "q101", kind: "line", q: "Is the fix in production?", qth: "ตัวแก้ขึ้นไลน์ผลิตจริงรึยัง", a: [
    { en: "Yes, we pushed a fix this morning.", use: ["pushed a fix"] },
    { en: "We're rolling it out with the next build.", use: ["rolling it out", "the next build"] } ] },
  { id: "q102", kind: "line", q: "Can I resume testing now?", qth: "เทสต่อได้รึยัง", a: [
    { en: "Yes, you're unblocked. Good to go.", use: ["you're unblocked", "good to go"] },
    { en: "Not yet. Sit tight for now.", use: ["sit tight", "for now"] } ] },
  { id: "q103", kind: "line", q: "What should I do with these failed units?", qth: "เครื่องที่ไม่ผ่านพวกนี้ต้องทำยังไง", a: [
    { en: "Set aside the failed units for now.", use: ["set aside", "for now"] },
    { en: "Take a photo of the label first.", use: ["take a photo of"] } ] },
  { id: "q104", kind: "line", q: "Is it an intermittent issue?", qth: "เป็นปัญหาที่เกิดเป็นพักๆ เหรอ", a: [
    { en: "Yes, it only happens with the old cables.", use: ["only happens with"] },
    { en: "I think so. I can't reproduce it.", use: ["i think so", "can't reproduce"] } ] },
  { id: "q105", kind: "line", q: "Are you still getting that error?", qth: "ยังขึ้น error นั้นอยู่มั้ย", a: [
    { en: "Yes, I'm getting an error at boot.", use: ["getting an error"] },
    { en: "No, I got it working now.", use: ["got it working"] } ] },
  { id: "q106", kind: "line", q: "Can I see the logs from last night?", qth: "ขอดู log เมื่อคืนได้มั้ย", a: [
    { en: "Sure thing. Give me a few minutes.", use: ["sure thing"] },
    { en: "Will do. I'll send them after this test.", use: ["will do"] } ] },
  { id: "q107", kind: "line", q: "Are you wearing your ESD strap?", qth: "ใส่สายรัดข้อมือกันไฟฟ้าสถิตรึยัง", a: [
    { en: "Yes, my ESD strap is on.", use: ["ESD strap"] },
    { en: "Good catch. Let me double-check.", use: ["good catch", "double-check"] } ] },
  { id: "q108", kind: "line", q: "When will the test program be ready?", qth: "โปรแกรมเทสจะพร้อมเมื่อไหร่", a: [
    { en: "Almost done. It should be done by Friday.", use: ["almost done", "should be done by"] },
    { en: "It's ready for testing now.", use: ["ready for testing"] } ] },
  { id: "q109", kind: "line", q: "Who can sign off on this change?", qth: "ใครอนุมัติการเปลี่ยนนี้ได้", a: [
    { en: "My lead can sign off on it.", use: ["sign off on"] },
    { en: "I'm not sure about that. Let me check.", use: ["not sure about", "let me check"] } ] },
  { id: "q110", kind: "line", q: "Did you follow the steps exactly?", qth: "ทำตามขั้นตอนเป๊ะๆ มั้ย", a: [
    { en: "Yes, I followed the work instruction.", use: ["work instruction"] },
    { en: "Yes, I did everything by the book.", use: ["by the book"] } ] },
  { id: "q111", kind: "line", q: "Line four has a problem. Did you know?", qth: "ไลน์สี่มีปัญหา รู้รึยัง", a: [
    { en: "Yes, we're aware of the issue.", use: ["aware of the issue"] },
    { en: "Thanks for the heads-up. I'll look into it.", use: ["thanks for the heads-up", "look into it"] } ] },
  { id: "q112", kind: "line", q: "Can you come down to the line?", qth: "ลงมาที่ไลน์หน่อยได้มั้ย", a: [
    { en: "Sure, I'm on my way.", use: ["on my way"] },
    { en: "I'm in a meeting. I'll be there in ten.", use: ["in a meeting", "be there in"] } ] },
  { id: "q113", kind: "line", q: "What have you tried so far?", qth: "ลองอะไรไปแล้วบ้าง", a: [
    { en: "I tried everything. I'm stuck on the same step.", use: ["tried everything", "stuck on"] },
    { en: "I tried to plug it back in. No luck.", use: ["plug it back in"] } ] },
  { id: "q114", kind: "line", q: "Where should I start looking?", qth: "ควรเริ่มหาจากตรงไหน", a: [
    { en: "Start with the logs and look at the trend.", use: ["look at the trend"] },
    { en: "You might want to check the fixture first.", use: ["you might want to"] } ] },
  { id: "q115", kind: "line", q: "Can you do a sanity check on my script?", qth: "ช่วยดูสคริปต์ให้หน่อยว่าไม่ได้พลาด", a: [
    { en: "Sure, I'll take a look.", use: ["take a look"] },
    { en: "Happy to help. Send it when you get a chance.", use: ["happy to help", "when you get a chance"] } ] },
  { id: "q116", kind: "line", q: "Did they find anything wrong with these units?", qth: "เจออะไรเสียในเครื่องพวกนี้มั้ย", a: [
    { en: "No, it's no fault found on all of them.", use: ["no fault found"] },
    { en: "Not really. Most failures passed on retest.", use: ["most failures", "passed on retest"] } ] },
  { id: "q117", kind: "line", q: "Can you tell the next shift about this?", qth: "ช่วยบอกกะถัดไปเรื่องนี้หน่อย", a: [
    { en: "Sure, I'll pass this on at shift change.", use: ["pass this on", "shift change"] },
    { en: "Will do. I'll keep you posted.", use: ["will do", "keep you posted"] } ] },
  { id: "q118", kind: "line", q: "How can we make the test faster?", qth: "ทำให้เทสเร็วขึ้นได้ยังไง", a: [
    { en: "We can cut down the retests.", use: ["cut down"] },
    { en: "Let's start with the low-hanging fruit.", use: ["low-hanging fruit"] } ] },
  { id: "q119", kind: "line", q: "Can we just use the quick fix?", qth: "ใช้วิธีแก้ขัดไปก่อนได้มั้ย", a: [
    { en: "Okay, but only as a quick fix for now.", use: ["a quick fix", "for now"] },
    { en: "Let's not cut corners. Let's find the root cause.", use: ["cut corners", "the root cause"] } ] },
  { id: "q120", kind: "line", q: "Did the new firmware break anything?", qth: "เฟิร์มแวร์ใหม่ทำอะไรพังมั้ย", a: [
    { en: "Not sure. We may need to roll back.", use: ["roll back"] },
    { en: "Nope. It works fine on all stations.", use: ["works fine on"] } ] },
  // ---------- first day ----------
  { id: "q121", kind: "first", q: "Welcome! Where did you work before?", qth: "ยินดีต้อนรับ ก่อนหน้านี้ทำงานที่ไหนมา", a: [
    { en: "I used to work at a software company.", use: ["used to work at"] },
    { en: "I worked on web apps. I'm joining as a test engineer.", use: ["worked on", "joining as"] } ] },
  { id: "q122", kind: "first", q: "How's your first day going?", qth: "วันแรกเป็นไงบ้าง", a: [
    { en: "So far so good. I'm still new here.", use: ["so far so good", "still new here"] },
    { en: "Pretty good. I'm getting the hang of it.", use: ["getting the hang of"] } ] },
  { id: "q123", kind: "first", q: "Do you need any help getting set up?", qth: "ต้องการให้ช่วยตั้งค่าเครื่องมั้ย", a: [
    { en: "Yes please. Where can I find the wifi password?", use: ["where can i find", "the wifi password"] },
    { en: "I'm good, thanks. Mind if I ask later?", use: ["i'm good", "mind if i ask"] } ] },
  { id: "q124", kind: "first", q: "Are you excited to start?", qth: "ตื่นเต้นที่จะเริ่มงานมั้ย", a: [
    { en: "Yes! I'm excited to work with the team.", use: ["excited to work with"] },
    { en: "Can't wait. Looking forward to it.", use: ["can't wait", "looking forward to"] } ] },
  { id: "q125", kind: "first", q: "Let me introduce you to the team.", qth: "เดี๋ยวพาไปแนะนำให้รู้จักทีมนะ", a: [
    { en: "Thanks! It's great to meet you all.", use: ["meet you all"] },
    { en: "Sure. Mind if I ask your names again?", use: ["mind if i ask"] } ] },
  { id: "q126", kind: "first", q: "Do you know who to ask about the test station?", qth: "รู้มั้ยว่าต้องถามใครเรื่องสเตชันเทส", a: [
    { en: "Not yet. Who should I ask?", use: ["who should i ask"] },
    { en: "I'm not sure about that. Let me check.", use: ["not sure about", "let me check"] } ] },
  { id: "q127", kind: "first", q: "Tell us a bit about yourself.", qth: "เล่าเรื่องตัวเองให้ฟังหน่อย", a: [
    { en: "Sure. I used to work at a startup in Bangkok.", use: ["used to work at"] },
    { en: "A bit about myself: I'm joining as a test engineer.", use: ["a bit about myself", "joining as"] } ] },
];
