/* Listen – เนื้อหาเกม
   รูปแบบแต่ละข้อ: [อังกฤษ, ไทย, คำที่เว้นว่าง, ตัวลวง 1, ตัวลวง 2]
   คำที่เว้นว่างต้องอยู่ในประโยคอังกฤษ (ตัวพิมพ์ใหญ่/เล็กให้ตรงกับในประโยค) */
window.LISTEN_DATA = {
  stations: [
    { key: "air", title: "สนามบิน", icon: "plane" },
    { key: "hotel", title: "โรงแรม", icon: "bed" },
    { key: "food", title: "กินและช้อป", icon: "food" },
    { key: "work", title: "ทำงาน", icon: "work" }
  ],
  levels: [
    {
      id: "A1", name: "เริ่มต้น", en: "Beginner", color: "#00806B",
      blurb: "ประโยคสั้น คำพื้นฐานที่ใช้บ่อย",
      scenes: {
        air: "คุณเพิ่งมาถึงสนามบิน ต้องถามทางและเช็กอิน",
        hotel: "คุณเดินเข้าล็อบบี้โรงแรมเป็นครั้งแรก",
        food: "คุณหิวแล้ว และอยากซื้อของฝากด้วย",
        work: "วันแรกที่ออฟฟิศ ทักทายเพื่อนร่วมงานใหม่"
      },
      items: {
        air: [
          ["Where is my gate?", "ประตูขึ้นเครื่องของฉันอยู่ที่ไหน", "Where", "When", "Who"],
          ["This is my passport.", "นี่คือหนังสือเดินทางของฉัน", "passport", "window", "coffee"],
          ["I have one bag.", "ฉันมีกระเป๋าหนึ่งใบ", "bag", "hat", "car"],
          ["I want a window seat.", "ฉันต้องการที่นั่งริมหน้าต่าง", "window", "door", "table"],
          ["The flight is on time.", "เที่ยวบินตรงเวลา", "flight", "bus", "price"],
          ["Excuse me, where is the toilet?", "ขอโทษนะ ห้องน้ำอยู่ที่ไหน", "toilet", "bank", "train"]
        ],
        hotel: [
          ["I have a reservation.", "ฉันจองห้องไว้แล้ว", "reservation", "question", "garden"],
          ["My name is Tom.", "ผมชื่อทอม", "name", "bag", "room"],
          ["I need a room for two nights.", "ฉันต้องการห้องพักสองคืน", "nights", "dogs", "books"],
          ["What time is breakfast?", "อาหารเช้ากี่โมง", "breakfast", "airport", "weather"],
          ["The room is very clean.", "ห้องสะอาดมาก", "clean", "happy", "early"],
          ["Can I have the Wi-Fi password?", "ขอรหัสผ่านไวไฟได้ไหม", "password", "pillow", "window"]
        ],
        food: [
          ["A table for two, please.", "ขอโต๊ะสำหรับสองคนหน่อย", "table", "ticket", "phone"],
          ["I would like some water.", "ฉันขอน้ำหน่อย", "water", "bridge", "shoes"],
          ["How much is this?", "อันนี้ราคาเท่าไหร่", "much", "many", "old"],
          ["The food is delicious.", "อาหารอร่อยมาก", "delicious", "heavy", "late"],
          ["I don't eat meat.", "ฉันไม่กินเนื้อสัตว์", "meat", "chair", "paper"],
          ["Can I pay by card?", "จ่ายด้วยบัตรได้ไหม", "card", "bed", "door"]
        ],
        work: [
          ["Nice to meet you.", "ยินดีที่ได้รู้จัก", "meet", "eat", "read"],
          ["I work in an office.", "ฉันทำงานในออฟฟิศ", "office", "river", "sky"],
          ["This is my business card.", "นี่คือนามบัตรของฉัน", "business", "purple", "window"],
          ["The meeting is at nine.", "การประชุมเริ่มเก้าโมง", "meeting", "weather", "holiday"],
          ["Please send me an email.", "กรุณาส่งอีเมลให้ฉัน", "email", "moon", "apple"],
          ["I am sorry, I am late.", "ขอโทษ ฉันมาสาย", "late", "tall", "green"]
        ]
      }
    },
    {
      id: "A2", name: "พื้นฐาน", en: "Elementary", color: "#0073B8",
      blurb: "ถาม-ตอบในสถานการณ์ประจำวัน",
      scenes: {
        air: "เที่ยวบินของคุณมีเรื่องให้ต้องถามที่เคาน์เตอร์",
        hotel: "ห้องพักมีปัญหาเล็กน้อย ต้องแจ้งพนักงาน",
        food: "สั่งอาหารและลองเสื้อผ้าในร้านท้องถิ่น",
        work: "ประชุมเช้า ตารางงาน และอีเมลถึงหัวหน้า"
      },
      items: {
        air: [
          ["Where can I check in for this flight?", "ฉันเช็กอินเที่ยวบินนี้ได้ที่ไหน", "check", "sleep", "paint"],
          ["My flight to Tokyo leaves at seven thirty.", "เที่ยวบินไปโตเกียวของฉันออกเจ็ดโมงครึ่ง", "leaves", "cooks", "sings"],
          ["Please put your bag on the scale.", "กรุณาวางกระเป๋าบนเครื่องชั่ง", "scale", "cloud", "roof"],
          ["I lost my luggage at the airport.", "ฉันทำกระเป๋าเดินทางหายที่สนามบิน", "lost", "cooked", "sang"],
          ["The train to the city centre is on the left.", "รถไฟไปใจกลางเมืองอยู่ทางซ้าย", "left", "soup", "sky"],
          ["Do I need to show my boarding pass?", "ฉันต้องแสดงบัตรโดยสารไหม", "boarding", "birthday", "wedding"]
        ],
        hotel: [
          ["Could I have a quiet room, please?", "ขอห้องที่เงียบสงบได้ไหม", "quiet", "angry", "hungry"],
          ["The air conditioner in my room does not work.", "แอร์ในห้องของฉันไม่ทำงาน", "work", "cry", "swim"],
          ["I would like to check out at noon.", "ฉันขอเช็กเอาต์ตอนเที่ยง", "noon", "cheese", "kitchen"],
          ["Is there a pool in the hotel?", "ในโรงแรมมีสระว่ายน้ำไหม", "pool", "mountain", "lesson"],
          ["Can you call a taxi for me?", "ช่วยเรียกแท็กซี่ให้ฉันหน่อยได้ไหม", "taxi", "tomato", "cheese"],
          ["We need two more towels.", "เราต้องการผ้าเช็ดตัวเพิ่มอีกสองผืน", "towels", "doctors", "mountains"]
        ],
        food: [
          ["I am allergic to peanuts.", "ฉันแพ้ถั่วลิสง", "allergic", "famous", "angry"],
          ["Can we see the menu, please?", "ขอดูเมนูหน่อยได้ไหม", "menu", "moon", "coat"],
          ["I will have the chicken soup.", "ฉันขอซุปไก่", "chicken", "garden", "carpet"],
          ["Do you have this shirt in a larger size?", "เสื้อตัวนี้มีไซส์ใหญ่กว่านี้ไหม", "larger", "cheaper", "happier"],
          ["Could we have the bill, please?", "ขอบิลหน่อยได้ไหม", "bill", "bell", "bear"],
          ["This jacket is too expensive for me.", "แจ็กเก็ตตัวนี้แพงเกินไปสำหรับฉัน", "expensive", "delicious", "sleepy"]
        ],
        work: [
          ["I have a meeting with my manager at ten.", "ฉันมีประชุมกับผู้จัดการตอนสิบโมง", "manager", "sandwich", "mountain"],
          ["Could you repeat that, please?", "ช่วยพูดซ้ำอีกครั้งได้ไหม", "repeat", "cook", "paint"],
          ["I will call you back this afternoon.", "บ่ายนี้ฉันจะโทรกลับ", "afternoon", "yesterday", "tomorrow"],
          ["The printer is out of paper.", "เครื่องพิมพ์กระดาษหมด", "paper", "smile", "Monday"],
          ["Can you send me the schedule for next week?", "ช่วยส่งตารางงานสัปดาห์หน้าให้หน่อยได้ไหม", "schedule", "sandwich", "mountain"],
          ["I usually start work at eight thirty.", "ปกติฉันเริ่มงานตอนแปดโมงครึ่ง", "usually", "yesterday", "beautiful"]
        ]
      }
    },
    {
      id: "B1", name: "กลาง", en: "Intermediate", color: "#2F55D4",
      blurb: "เล่าเรื่อง ขอร้อง และแก้ปัญหาเฉพาะหน้า",
      scenes: {
        air: "เที่ยวบินล่าช้า ต้องคุยกับเจ้าหน้าที่ให้รู้เรื่อง",
        hotel: "จองห้องไม่ตรง ต้องขอเปลี่ยนอย่างสุภาพ",
        food: "อาหารมาช้า และอยากขอคืนสินค้า",
        work: "ประชุมออนไลน์และส่งรายงานให้ทันเวลา"
      },
      items: {
        air: [
          ["Could you tell me which gate the London flight leaves from?", "ช่วยบอกหน่อยได้ไหมว่าเที่ยวบินไปลอนดอนออกจากประตูไหน", "which", "whose", "why"],
          ["I'm afraid my flight has been delayed by two hours.", "เกรงว่าเที่ยวบินของฉันล่าช้าไปสองชั่วโมง", "delayed", "painted", "invited"],
          ["I'd like to change my seat to an aisle seat if possible.", "ฉันอยากเปลี่ยนเป็นที่นั่งริมทางเดินถ้าเป็นไปได้", "aisle", "ocean", "pocket"],
          ["Do I have to pay extra for an additional suitcase?", "ฉันต้องจ่ายเพิ่มสำหรับกระเป๋าเดินทางใบที่สองไหม", "extra", "empty", "proud"],
          ["We will be landing in about twenty minutes, so please fasten your seat belt.", "อีกประมาณยี่สิบนาทีเราจะลงจอด กรุณาคาดเข็มขัดนิรภัย", "fasten", "paint", "borrow"],
          ["I need to declare these items at customs.", "ฉันต้องสำแดงสิ่งของเหล่านี้ที่ศุลกากร", "customs", "cartoons", "cushions"]
        ],
        hotel: [
          ["I booked a double room, but you've given me a single.", "ฉันจองห้องเตียงคู่ แต่คุณให้ห้องเตียงเดี่ยวมา", "booked", "cooked", "looked"],
          ["Would it be possible to have a late checkout tomorrow?", "พรุ่งนี้ขอเช็กเอาต์สายได้ไหม", "late", "lake", "heavy"],
          ["The shower doesn't have any hot water.", "ฝักบัวไม่มีน้ำอุ่นเลย", "hot", "loud", "tiny"],
          ["Is breakfast included in the price?", "ราคานี้รวมอาหารเช้าหรือเปล่า", "included", "invented", "invited"],
          ["Could you recommend a good restaurant near here?", "แนะนำร้านอาหารดีๆ แถวนี้ได้ไหม", "recommend", "repair", "arrive"],
          ["I'd like to leave my luggage here until this evening.", "ขอฝากกระเป๋าไว้ที่นี่จนถึงเย็นนี้", "until", "because", "although"]
        ],
        food: [
          ["I'd like my steak medium, please.", "ขอสเต๊กมีเดียมหน่อย", "medium", "quickly", "yesterday"],
          ["Does this dish contain any dairy products?", "อาหารจานนี้มีผลิตภัณฑ์นมไหม", "contain", "complain", "continue"],
          ["I'm just looking, thank you.", "ฉันขอดูเฉยๆ ขอบคุณ", "looking", "sleeping", "crying"],
          ["Can I get a refund if it doesn't fit?", "ถ้าใส่ไม่พอดีขอคืนเงินได้ไหม", "refund", "relax", "recipe"],
          ["We've been waiting for twenty minutes, and nobody has taken our order.", "เรารอมายี่สิบนาทีแล้วและยังไม่มีใครรับออเดอร์", "waiting", "dancing", "winning"],
          ["Could you give me a discount if I buy two?", "ถ้าซื้อสองชิ้นลดให้หน่อยได้ไหม", "discount", "distance", "disease"]
        ],
        work: [
          ["I'm responsible for the marketing team.", "ฉันรับผิดชอบทีมการตลาด", "responsible", "impossible", "delicious"],
          ["Let's discuss this at tomorrow's meeting.", "เรามาคุยเรื่องนี้กันในที่ประชุมพรุ่งนี้", "discuss", "arrive", "borrow"],
          ["I'll send you the report by the end of the day.", "ฉันจะส่งรายงานให้คุณภายในสิ้นวัน", "report", "rabbit", "river"],
          ["Could we reschedule the call to Thursday?", "เลื่อนการโทรไปเป็นวันพฤหัสบดีได้ไหม", "reschedule", "recycle", "recover"],
          ["I'm sorry, but I can't make it to the meeting.", "ขอโทษด้วย แต่ฉันเข้าประชุมไม่ได้", "make", "take", "build"],
          ["Please find the attached file for your reference.", "โปรดดูไฟล์แนบเพื่อใช้อ้างอิง", "attached", "attacked", "arrived"]
        ]
      }
    },
    {
      id: "B2", name: "กลาง-สูง", en: "Upper-Intermediate", color: "#6B3FD6",
      blurb: "สนทนาคล่องขึ้น ให้เหตุผลและแสดงความเห็น",
      scenes: {
        air: "ตกเครื่องต่อ ต้องเรียกร้องสิทธิ์อย่างมั่นใจ",
        hotel: "ห้องไม่ตรงปก ต้องเจรจาให้ได้ข้อสรุป",
        food: "คุยเรื่องอาหารท้องถิ่น แยกบิล และคืนสินค้า",
        work: "ยกประเด็นในที่ประชุมและตัดสินใจให้ทันกำหนด"
      },
      items: {
        air: [
          ["Due to bad weather, all departures have been postponed until further notice.", "เนื่องจากสภาพอากาศแย่ เที่ยวบินขาออกทั้งหมดถูกเลื่อนออกไปจนกว่าจะมีประกาศ", "postponed", "promoted", "pronounced"],
          ["I missed my connecting flight because the first one landed late.", "ฉันตกเที่ยวบินต่อเครื่อง เพราะเที่ยวบินแรกลงจอดช้า", "connecting", "collecting", "correcting"],
          ["Could you check whether my baggage has been transferred to the next flight?", "ช่วยตรวจสอบได้ไหมว่ากระเป๋าของฉันถูกย้ายไปเที่ยวบินถัดไปหรือยัง", "transferred", "translated", "transformed"],
          ["Passengers travelling with infants may board first.", "ผู้โดยสารที่เดินทางกับทารกสามารถขึ้นเครื่องก่อนได้", "board", "bore", "bury"],
          ["I'd like to claim compensation for the cancelled flight.", "ฉันต้องการเรียกร้องค่าชดเชยสำหรับเที่ยวบินที่ถูกยกเลิก", "compensation", "competition", "conversation"],
          ["Make sure your carry-on fits under the seat in front of you.", "ตรวจดูให้แน่ใจว่ากระเป๋าถือขึ้นเครื่องใส่ใต้เบาะตรงหน้าได้", "fits", "fights", "feeds"]
        ],
        hotel: [
          ["The room I was given doesn't match the description on your website.", "ห้องที่ฉันได้ไม่ตรงกับคำอธิบายบนเว็บไซต์ของคุณ", "match", "march", "mind"],
          ["We'd appreciate it if you could upgrade us to a suite.", "เราจะขอบคุณมากถ้าคุณอัปเกรดห้องให้เราเป็นห้องสวีทได้", "upgrade", "update", "upload"],
          ["Is the airport shuttle complimentary, or is there a charge?", "รถรับส่งสนามบินฟรีหรือเสียค่าบริการ", "complimentary", "competitive", "complicated"],
          ["I'm calling to enquire about availability for the weekend of the fifteenth.", "ฉันโทรมาสอบถามห้องว่างสำหรับสุดสัปดาห์ที่สิบห้า", "availability", "avalanche", "apology"],
          ["The noise from the street kept us awake all night.", "เสียงดังจากถนนทำให้เราไม่ได้หลับทั้งคืน", "awake", "abroad", "ahead"],
          ["Please leave the key at reception when you check out.", "โปรดฝากกุญแจไว้ที่แผนกต้อนรับเมื่อเช็กเอาต์", "reception", "receipt", "recipe"]
        ],
        food: [
          ["Could you recommend something that's typical of this region?", "แนะนำอาหารที่เป็นเอกลักษณ์ของภูมิภาคนี้ได้ไหม", "typical", "topical", "tropical"],
          ["I'm afraid this dish isn't what I ordered.", "เกรงว่าจานนี้ไม่ใช่สิ่งที่ฉันสั่ง", "ordered", "ordinary", "ordeal"],
          ["Could we split the bill between the four of us?", "ขอแยกจ่ายค่าอาหารสำหรับพวกเราสี่คนได้ไหม", "split", "spit", "spoil"],
          ["This coat looks nice, but the sleeves are a bit too long.", "เสื้อโค้ทตัวนี้ดูดี แต่แขนเสื้อยาวไปหน่อย", "sleeves", "sleepers", "sleeps"],
          ["I'd like to return this item; I've kept the receipt.", "ฉันอยากคืนสินค้าชิ้นนี้ ฉันเก็บใบเสร็จไว้", "receipt", "rainbow", "recession"],
          ["They're out of stock, but they can order it for you.", "สินค้าหมด แต่เขาสั่งให้คุณได้", "stock", "stick", "stamp"]
        ],
        work: [
          ["I'd like to bring up a concern about the project timeline.", "ฉันอยากยกประเด็นที่กังวลเกี่ยวกับไทม์ไลน์ของโครงการ", "concern", "concert", "continent"],
          ["We need to reach a decision before the deadline.", "เราต้องตัดสินใจให้ได้ก่อนเส้นตาย", "deadline", "determine", "decrease"],
          ["Could you give me an update on the budget?", "ช่วยอัปเดตเรื่องงบประมาณให้หน่อยได้ไหม", "update", "upload", "uphill"],
          ["I'm in charge of coordinating the launch.", "ฉันรับผิดชอบการประสานงานการเปิดตัว", "coordinating", "coordinate", "coordinated"],
          ["Let me get back to you once I've checked with the team.", "ขอฉันกลับมาตอบเมื่อได้เช็กกับทีมแล้วนะ", "once", "ounce", "onion"],
          ["Unfortunately, the supplier failed to meet our requirements.", "น่าเสียดายที่ซัพพลายเออร์ไม่เป็นไปตามข้อกำหนดของเรา", "failed", "filled", "fainted"]
        ]
      }
    },
    {
      id: "C1", name: "ขั้นสูง", en: "Advanced", color: "#C42A6B",
      blurb: "ภาษาทางการ ซับซ้อน และแม่นยำ",
      scenes: {
        air: "สถานการณ์ซับซ้อน เส้นทางบินเปลี่ยนกะทันหัน",
        hotel: "เจรจาเรื่องบริการด้วยภาษาสุภาพแต่หนักแน่น",
        food: "ร้านหรูและการต่อรองอย่างมีชั้นเชิง",
        work: "นำเสนอ วิเคราะห์ และโต้แย้งอย่างมืออาชีพ"
      },
      items: {
        air: [
          ["Owing to an air traffic control strike, a number of services have been rerouted via Frankfurt.", "เนื่องจากการนัดหยุดงานของเจ้าหน้าที่ควบคุมจราจรทางอากาศ เที่ยวบินหลายเที่ยวจึงถูกเปลี่ยนเส้นทางผ่านแฟรงก์เฟิร์ต", "rerouted", "retired", "relaxed"],
          ["Should you wish to amend your booking, you will need to do so at least twenty-four hours in advance.", "หากต้องการแก้ไขการจอง คุณต้องดำเนินการล่วงหน้าอย่างน้อยยี่สิบสี่ชั่วโมง", "Should", "Would", "Had"],
          ["I was denied boarding despite having a confirmed reservation.", "ฉันถูกปฏิเสธไม่ให้ขึ้นเครื่อง ทั้งที่มีการจองที่ยืนยันแล้ว", "despite", "because", "however"],
          ["The airline has offered us vouchers in lieu of a cash refund.", "สายการบินเสนอบัตรกำนัลให้เราแทนการคืนเงินสด", "lieu", "lead", "lack"],
          ["Having been rebooked twice, we finally arrived a day behind schedule.", "หลังจากถูกจองตั๋วใหม่สองครั้ง ในที่สุดเราก็มาถึงช้ากว่ากำหนดหนึ่งวัน", "behind", "beneath", "besides"],
          ["Priority boarding is reserved for passengers holding business-class tickets.", "การขึ้นเครื่องก่อนสงวนไว้สำหรับผู้โดยสารที่ถือตั๋วชั้นธุรกิจ", "reserved", "reversed", "resolved"]
        ],
        hotel: [
          ["I wasn't expecting the room to be quite so cramped.", "ฉันไม่ได้คาดไว้ว่าห้องจะคับแคบขนาดนี้", "cramped", "crowned", "crashed"],
          ["Might it be possible to be moved to a room away from the lift?", "พอจะย้ายไปห้องที่อยู่ห่างจากลิฟต์ได้ไหม", "away", "along", "upon"],
          ["The hotel prides itself on its impeccable service.", "โรงแรมภูมิใจในการบริการที่ไร้ที่ติ", "prides", "prices", "prays"],
          ["We were assured that the issue would be resolved by morning, yet nothing has been done.", "เราได้รับคำยืนยันว่าปัญหาจะถูกแก้ไขภายในเช้า แต่ไม่มีอะไรเกิดขึ้นเลย", "assured", "assumed", "assisted"],
          ["I'd be grateful if you could arrange for a wake-up call at six.", "ฉันจะขอบคุณมากถ้าคุณช่วยจัดบริการปลุกตอนหกโมง", "grateful", "gradual", "grammatical"],
          ["Guests are kindly requested to refrain from smoking in the rooms.", "ขอความกรุณาแขกงดสูบบุหรี่ในห้องพัก", "refrain", "remain", "retain"]
        ],
        food: [
          ["I'd rather not have anything too spicy, if that's all right.", "ฉันไม่อยากได้อะไรที่เผ็ดเกินไป ถ้าไม่เป็นไร", "rather", "instead", "either"],
          ["The sommelier recommended a wine that complemented the dish perfectly.", "ซอมเมอลิเยร์แนะนำไวน์ที่เข้ากับอาหารจานนั้นอย่างลงตัว", "complemented", "completed", "complained"],
          ["Could you tell me what's in the sauce? I have a severe nut allergy.", "ช่วยบอกได้ไหมว่าซอสมีอะไรบ้าง ฉันแพ้ถั่วรุนแรง", "severe", "several", "sincere"],
          ["I'm afraid the garment has a small defect near the collar.", "เกรงว่าเสื้อผ้ามีตำหนิเล็กๆ ใกล้ปกเสื้อ", "defect", "defeat", "deficit"],
          ["Is there any room for negotiation on the price?", "ราคานี้พอต่อรองได้ไหม", "negotiation", "navigation", "nomination"],
          ["The service charge is already included, so there's no need to tip.", "ค่าบริการรวมไว้แล้ว จึงไม่จำเป็นต้องทิป", "charge", "change", "charm"]
        ],
        work: [
          ["I'd like to draw your attention to a discrepancy in the figures.", "ฉันขอให้คุณสังเกตความไม่สอดคล้องกันในตัวเลข", "discrepancy", "dispatch", "dispenser"],
          ["The proposal is promising; however, it lacks a clear implementation plan.", "ข้อเสนอนี้น่าสนใจ แต่ยังขาดแผนการดำเนินงานที่ชัดเจน", "lacks", "lakes", "lacquers"],
          ["We're aiming to streamline the onboarding process by the end of the quarter.", "เรามุ่งหวังจะปรับกระบวนการรับพนักงานใหม่ให้คล่องตัวภายในสิ้นไตรมาส", "aiming", "aimed", "aim"],
          ["Let's not jump to conclusions before we've seen the full data.", "อย่าเพิ่งด่วนสรุปก่อนที่เราจะเห็นข้อมูลทั้งหมด", "jump", "jam", "jog"],
          ["Her presentation was well received, particularly by the board.", "การนำเสนอของเธอได้รับการตอบรับดี โดยเฉพาะจากคณะกรรมการ", "particularly", "particular", "particle"],
          ["Could you walk me through the key assumptions behind these projections?", "ช่วยอธิบายทีละขั้นเกี่ยวกับสมมติฐานหลักเบื้องหลังการคาดการณ์เหล่านี้ได้ไหม", "assumptions", "assistants", "assemblies"]
        ]
      }
    },
    {
      id: "C2", name: "เชี่ยวชาญ", en: "Proficient", color: "#C2410C",
      blurb: "สำนวนและโครงสร้างพิเศษแบบเจ้าของภาษา",
      scenes: {
        air: "ภาษาระดับเจ้าของภาษา สำนวน และโครงสร้างซับซ้อน",
        hotel: "การพักที่ต้องใช้ภาษาละเอียดอ่อนและสำนวนเหมือนเจ้าของภาษา",
        food: "บทสนทนาไม่เป็นทางการที่เต็มไปด้วยสำนวน",
        work: "สำนวนในห้องประชุมระดับผู้บริหาร"
      },
      items: {
        air: [
          ["Had I known the flight would be delayed, I'd have taken the train.", "ถ้าฉันรู้ว่าเที่ยวบินจะล่าช้า ฉันคงขึ้นรถไฟไปแล้ว", "Had", "Have", "Has"],
          ["By the time we cleared security, the gate had already closed.", "พอเราผ่านการตรวจความปลอดภัย ประตูก็ปิดไปแล้ว", "cleared", "clearly", "clearing"],
          ["The carrier is liable for any damage sustained in transit.", "สายการบินต้องรับผิดชอบต่อความเสียหายใดๆ ที่เกิดขึ้นระหว่างการขนส่ง", "liable", "likable", "lovable"],
          ["Not only was our luggage lost, but we also received no apology.", "ไม่เพียงแต่กระเป๋าของเราจะหาย เรายังไม่ได้รับคำขอโทษเลยด้วย", "was", "were", "did"],
          ["We were bumped off the flight, which, frankly, was the last straw.", "เราถูกเตะออกจากเที่ยวบิน ซึ่งพูดตรงๆ มันคือฟางเส้นสุดท้าย", "straw", "stray", "strain"],
          ["Despite the turbulence, the captain's calm announcement put everyone at ease.", "แม้จะมีอากาศแปรปรวน ประกาศอย่างสงบของกัปตันก็ทำให้ทุกคนสบายใจ", "ease", "east", "ears"]
        ],
        hotel: [
          ["The suite, though undeniably lavish, left much to be desired in terms of soundproofing.", "สวีทนั้นหรูหราอย่างปฏิเสธไม่ได้ แต่เรื่องการป้องกันเสียงยังต้องปรับปรุงอีกมาก", "desired", "despised", "deserved"],
          ["I trust that the matter will be rectified at the earliest opportunity.", "ฉันเชื่อว่าเรื่องนี้จะได้รับการแก้ไขโดยเร็วที่สุด", "rectified", "rectangle", "rectory"],
          ["Were it not for the staff's kindness, our stay would have been unbearable.", "ถ้าไม่ใช่เพราะน้ำใจของพนักงาน การพักของเราคงทนไม่ไหว", "Were", "Did", "Is"],
          ["Rest assured that we will spare no effort to make your stay memorable.", "วางใจได้เลยว่าเราจะทุ่มเทเต็มที่เพื่อให้การพักของคุณน่าจดจำ", "spare", "spoil", "speak"],
          ["The hotel, which dates back to the 1800s, retains a certain old-world charm.", "โรงแรมซึ่งมีอายุย้อนไปถึงช่วงคริสต์ศตวรรษที่ 19 ยังคงมีเสน่ห์แบบโลกเก่า", "retains", "retires", "retorts"],
          ["It goes without saying that any complaints will be handled discreetly.", "ไม่ต้องพูดก็รู้ว่าข้อร้องเรียนใดๆ จะได้รับการจัดการอย่างรอบคอบ", "discreetly", "distantly", "dismally"]
        ],
        food: [
          ["The tasting menu was a culinary journey, each course more inventive than the last.", "เมนูชิมคือการเดินทางทางอาหาร แต่ละคอร์สสร้างสรรค์กว่าคอร์สก่อน", "than", "then", "that"],
          ["I'm inclined to think the dish is overpriced for what it is.", "ฉันค่อนข้างคิดว่าจานนี้แพงเกินกว่าคุณค่าของมัน", "inclined", "included", "inclusive"],
          ["Would you mind terribly if we sat by the window instead?", "รบกวนมากไหมถ้าเราขอนั่งริมหน้าต่างแทน", "mind", "matter", "bother"],
          ["That scarf is a steal at that price; I'd snap it up if I were you.", "ผ้าพันคอผืนนั้นถูกมากสำหรับราคานั้น ถ้าเป็นฉันจะรีบคว้าไว้", "steal", "stale", "steel"],
          ["The restaurant is booked solid, but they might squeeze us in around nine.", "ร้านจองเต็มหมด แต่เขาอาจแทรกให้เราได้ราวสามทุ่ม", "squeeze", "sneeze", "squeal"],
          ["He's got a sweet tooth, so dessert is non-negotiable.", "เขาชอบกินของหวาน ดังนั้นของหวานเป็นเรื่องที่ต่อรองไม่ได้", "tooth", "teeth", "tough"]
        ],
        work: [
          ["Let's table that discussion until we've got more clarity on the numbers.", "ขอพักประเด็นนั้นไว้ก่อนจนกว่าเราจะเห็นตัวเลขชัดเจนขึ้น", "table", "tablet", "tabloid"],
          ["Frankly, I think we're barking up the wrong tree here.", "พูดตรงๆ ฉันว่าเรากำลังมาผิดทาง", "tree", "three", "trace"],
          ["It's imperative that the contract be signed before the end of the fiscal year.", "จำเป็นอย่างยิ่งที่สัญญาจะต้องลงนามก่อนสิ้นปีงบประมาณ", "be", "been", "being"],
          ["She has a knack for turning a lukewarm lead into a signed deal.", "เธอมีพรสวรรค์ในการเปลี่ยนลูกค้าเป้าหมายที่ไม่ค่อยสนใจให้กลายเป็นดีลที่เซ็นแล้ว", "knack", "knock", "knife"],
          ["We'll have to take that with a pinch of salt until it's been independently verified.", "เราต้องฟังไว้ก่อนอย่าเพิ่งเชื่อ จนกว่าจะมีการตรวจสอบโดยอิสระ", "verified", "versioned", "varnished"],
          ["At the end of the day, the onus is on us to deliver on our promises.", "ท้ายที่สุดแล้ว เรามีหน้าที่ต้องทำตามสัญญา", "onus", "bonus", "ounce"]
        ]
      }
    }
  ]
};
