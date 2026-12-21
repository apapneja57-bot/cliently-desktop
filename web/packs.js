/* Cliently — per-business sample data, so every business type sees its own customers, chats, tasks, bills and campaigns.
   Every name and number here is made up. The online store uses data.js as is. */
window.PACKS = (() => {
  const K = {};
  // c: [name, city, channel, visits/orders, billed ₹, days since last, tags, note]
  // conv: wa/ig: [customerIndex or null, text, time, unread, owner, extra]; mail: [fromName, email, subject, text, time, unread]
  K.realty = {
    custWord: { visits: 'Deals', spent: 'Value', last: 'Last contact', one: 'deal', again: 'Bought or rented more than once', best: 'Serious buyers', bestSub: 'Visited, budget ready', bestTip: 'Offer a priority site visit', newSub: 'First enquiry this month', newTip: 'Share 3 matching listings' },
    rev: 17.4, today: 1250000, target: 1500000, todayOrders: 2, todayLabel: 'Bookings today', chartLabel: 'Bookings value · last 30 days', alt: 'Bookings',
    c: [
      ['Harpreet Sandhu', 'Jalandhar', 'wa', 2, 9800000, 0, ['Hot', '3BHK'], 'Wants Green Valley Tower B, east-facing. Loan pre-approved.'],
      ['Manpreet Kaur', 'Jalandhar', 'call', 1, 6200000, 1, ['Resale'], 'Looking for 2BHK resale in Model Town.'],
      ['Rajesh Khanna', 'Ludhiana', 'call', 3, 14500000, 3, ['Investor'], 'Buys commercial for rental income.'],
      ['Neeraj Bhalla', 'Jalandhar', 'web', 1, 8500000, 6, ['Plot'], 'Visited Urban Estate plot, no decision yet.'],
      ['Kavita Arora', 'Jalandhar', 'wa', 1, 264000, 0, ['Rental'], 'Needs a 3BHK on rent near DPS.'],
      ['Gaurav Mehra', 'Toronto (NRI)', 'mail', 1, 21000000, 8, ['NRI'], 'Wants video walkthroughs before visiting in March.'],
      ['Simrat Dhillon', 'Kapurthala', 'ig', 2, 6400000, 12, ['Booked'], 'Booked Tower A 702. Next payment due 10 Jan.'],
      ['Anil Chopra', 'Phagwara', 'wa', 4, 31000000, 20, ['Repeat buyer'], 'Has bought 4 units over the years.'],
      ['Ritika Sethi', 'Jalandhar', 'ig', 1, 5400000, 48, [], 'Went quiet after the first visit.'],
      ['Mohit Arora', 'Amritsar', 'web', 1, 7200000, 95, [], 'Bought elsewhere last year — keep in touch.']
    ],
    wa: [[0, 'Sunday ko site visit ho sakti hai? 3BHK dekhna hai', '9:41 AM', 2, 'You'], [1, 'Model Town mein 2BHK resale ka rate kya chal raha hai?', '9:29 AM', 1, 'Ravi'], [4, 'Rent wala 3BHK abhi available hai?', '8:35 AM', 0, 'Anjali'], [6, 'Possession date confirm kar do please', '6:52 AM', 0, 'You']],
    ig: [[8, 'Is the Skyline 3BHK still available?', '9:36 AM', 1, 'Anjali'], [null, 'Price list for Green Valley please', '9:19 AM', 1, 'Unassigned', ['Aditya Bedi', 'AB', '@aditya.bedi']], [3, 'Can I see the plot again on Saturday?', '7:48 AM', 0, 'You'], [6, 'Thanks for the quick booking!', '4:41 AM', 0, 'Anjali']],
    mail: [['99acres', 'leads@99acres.com', '9 new leads for Green Valley', 'You have 9 new buyer enquiries for Green Valley this week.', '9:12 AM', 1], ['HDFC Home Loans', 'loans@hdfc.example', 'Loan sanctioned — Simrat Dhillon', 'The home loan for Simrat Dhillon has been sanctioned.', '8:40 AM', 1], ['Gaurav Mehra', 'gaurav@mehra.ca', 'Enquiry — 4BHK villa', 'Hello, I am in Canada and want to buy a 4BHK villa. Please share a video walkthrough.', 'Yesterday', 0], ['MagicBricks', 'alerts@magicbricks.com', 'Your listing got 42 views', 'Skyline Heights 3BHK got 42 views yesterday.', 'Yesterday', 0]],
    tasks: [['Call Neeraj Bhalla — visited, no decision', 'call', 3, 'overdue', 'Yesterday'], ['Confirm Harpreet Sandhu\'s Sunday site visit', 'wa', 0, 'today', '10:30 AM'], ['Send floor plans to Gaurav Mehra', 'mail', 5, 'today', '11:00 AM'], ['Share rental yield sheet with Rajesh Khanna', 'wa', 2, 'today', '12:00 PM'], ['Collect token money for Tower B 1204', 'task', null, 'today', '3:00 PM'], ['Book cab for Saturday visits', 'task', null, 'today', '2:00 PM', true], ['Follow up Ritika Sethi after first visit', 'wa', 8, 'tomorrow', '11:00 AM'], ['Visit Skyline site with Anil Chopra', 'visit', 7, 'week', 'Thu']],
    inv: [[6, 640000, '13 Dec', '10 Jan', 'due', 'Booking amount · Tower A 702'], [7, 250000, '15 Dec', '15 Dec', 'paid'], [2, 180000, '17 Dec', '17 Dec', 'paid'], [4, 44000, '10 Dec', '17 Dec', 'overdue'], [1, 62000, '18 Dec', '18 Dec', 'paid'], [0, 980000, '19 Dec', '26 Dec', 'quote']],
    camp: [['New launch — Skyline Phase 2', 'Serious buyers', 'wa', 86, 92, 18, 1280000], ['Still looking? 3 new listings', 'Slipping away', 'wa', 64, 81, 9, 0], ['Site visit reminder', 'Booked visits', 'wa', 41, 95, 22, 0, 'Always on']],
    auto: { a1: ['Confirm every site visit on WhatsApp', 'Buyer taps Confirm or Reschedule the evening before.', 'Fewer no-shows'], a2: ['Send listings to new portal leads', 'Matching properties go out within 5 minutes of a 99acres or MagicBricks lead.', 'Faster first reply'], a3: ['Payment reminders for bookings', 'Instalment reminders 3 days before each due date.', 'Fewer late payments'] },
    notif: [['2 site visits not confirmed', 'special'], ['9 new portal leads', 'inbox'], ['Tower B 1204 blocked 9 days without token', 'products'], ['Neeraj Bhalla lead going cold — 6 days quiet', 'deals'], ['Kavita Arora rent invoice is overdue', 'billing']]
  };

  K.edu = {
    custWord: { visits: 'Courses', spent: 'Fees paid', last: 'Last class', one: 'course', again: 'Joined 2+ courses', best: 'Top students', bestSub: 'Regular, fees on time', bestTip: 'Ask for a referral', newSub: 'Joined this month', newTip: 'Check in after the first week' },
    rev: 1.17, today: 86000, target: 120000, todayOrders: 3, todayLabel: 'Fees collected today', chartLabel: 'Fees collected · last 30 days', alt: 'Admissions',
    c: [
      ['Arjun Mehta', 'Jalandhar', 'wa', 1, 82500, 1, ['NEET'], 'Parent: Mr. Mehta. Instalment 3 is overdue.'],
      ['Tanya Kapoor', 'Jalandhar', 'wa', 1, 22500, 0, ['JEE'], 'Crash course, fee due since 1 Dec.'],
      ['Aarav Gupta', 'Kapurthala', 'call', 1, 0, 0, ['Demo done'], 'Attended NEET demo class. Parent wants scholarship info.'],
      ['Riya Sharma', 'Jalandhar', 'ig', 2, 41000, 2, ['IELTS', 'Topper'], 'Scored 8.0 in the mock test.'],
      ['Kabir Singh', 'Phagwara', 'wa', 1, 36000, 0, ['Class 11'], 'Weak in calculus — extra class on Saturdays.'],
      ['Ishita Bansal', 'Jalandhar', 'web', 1, 0, 4, ['Enquiry'], 'Asked about the weekend IELTS batch.'],
      ['Rohan Batra', 'Nakodar', 'wa', 1, 14400, 1, ['Class 11'], 'Pays monthly.'],
      ['Sana Ali', 'Jalandhar', 'ig', 3, 96000, 3, ['Alumni'], 'Cleared JEE last year, now in the NEET batch.'],
      ['Dev Malhotra', 'Hoshiarpur', 'call', 1, 18000, 38, [], 'Missed classes for 2 weeks.'],
      ['Meher Gill', 'Jalandhar', 'web', 1, 12000, 96, [], 'Left after one term.']
    ],
    wa: [[0, 'Sir NEET batch ki fees kitni hai? Installment ho jayegi?', '9:41 AM', 2, 'You'], [2, 'Demo class kab hai?', '9:29 AM', 1, 'Ravi'], [4, 'Kal ki class cancel hai kya?', '8:35 AM', 0, 'Anjali'], [6, 'Fee jama kar di hai, receipt bhej do', '6:52 AM', 0, 'You']],
    ig: [[5, 'Is there a weekend batch for IELTS?', '9:36 AM', 1, 'Anjali'], [null, 'Do you offer online classes?', '9:19 AM', 1, 'Unassigned', ['Karan Dhir', 'KD', '@karan.dhir']], [3, 'Thank you for the mock test!', '7:48 AM', 0, 'You'], [7, 'Can my brother join the JEE batch?', '4:41 AM', 0, 'Anjali']],
    mail: [['Aarav Gupta (parent)', 'gupta.family@gmail.com', 'Scholarship test enquiry', 'Hello, my son scored 92% in Class 10. Is there a scholarship for the NEET batch?', '9:12 AM', 1], ['Razorpay', 'settlements@razorpay.com', 'Settlement of ₹64,500 processed', 'Your settlement of ₹64,500 has been processed to your bank account.', '8:40 AM', 1], ['British Council', 'ielts@britishcouncil.example', 'IELTS test dates for January', 'New IELTS test dates for January are now open in Chandigarh.', 'Yesterday', 0], ['Dev Malhotra (parent)', 'malhotra.d@gmail.com', 'Leave application', 'Dev was unwell for two weeks. Can he join the revision classes?', 'Yesterday', 0]],
    tasks: [['Call Dev Malhotra\'s parent — 2 weeks absent', 'call', 8, 'overdue', 'Yesterday'], ['Confirm 2 demo classes for today', 'wa', null, 'today', '10:30 AM'], ['Send scholarship details to Aarav Gupta', 'mail', 2, 'today', '11:00 AM'], ['Remind Arjun Mehta\'s parent about instalment 3', 'wa', 0, 'today', '12:00 PM'], ['Share IELTS weekend timetable with Ishita Bansal', 'ig', 5, 'today', '3:00 PM'], ['Print mock test papers', 'task', null, 'today', '2:00 PM', true], ['Parent meeting — Class 11 batch', 'task', null, 'tomorrow', '11:00 AM'], ['Visit Kapurthala school for a seminar', 'visit', null, 'week', 'Thu']],
    inv: [[0, 27500, '13 Dec', '10 Jan', 'due', 'NEET 2-year · instalment 3'], [3, 20500, '15 Dec', '15 Dec', 'paid'], [4, 12000, '17 Dec', '17 Dec', 'paid'], [1, 22500, '25 Nov', '1 Dec', 'overdue'], [6, 3600, '18 Dec', '18 Dec', 'paid'], [2, 165000, '19 Dec', '26 Dec', 'quote']],
    camp: [['NEET Jan batch — 3 seats left', 'Enquiries', 'wa', 214, 88, 31, 240000], ['Fee reminder — December', 'Fees due', 'wa', 64, 91, 12, 0], ['Free demo class this Sunday', 'Everyone', 'ig', 0, 0, 0, 0, 'Scheduled']],
    auto: { a1: ['Remind parents before fees are due', 'WhatsApp reminder with a payment link 3 days before each instalment.', 'Fewer late fees'], a2: ['Confirm demo classes', 'Student taps Confirm the evening before the demo.', 'Fewer no-shows'], a3: ['Absent alert to parents', 'If a student misses 2 classes in a row, the parent gets a message.', 'Fewer dropouts'] },
    notif: [['2 demo classes not confirmed', 'deals'], ['Riya Sharma replied on Instagram', 'inbox'], ['NEET Jan batch: only 3 seats left', 'products'], ['Ishita Bansal enquiry going cold — 4 days quiet', 'deals'], ['Tanya Kapoor\'s fee is overdue', 'billing']]
  };

  K.clinic = {
    custWord: { visits: 'Visits', spent: 'Billed', last: 'Last visit', one: 'visit', again: 'Visited 2+ times', best: 'Regular patients', bestSub: 'Visit often, follow advice', bestTip: 'Remind them of check-ups', newSub: 'First visit this month', newTip: 'Send aftercare tips' },
    rev: 0.55, today: 38400, target: 50000, todayOrders: 32, todayLabel: 'Revenue today', chartLabel: 'Revenue · last 30 days', alt: 'Appointments',
    c: [
      ['Pooja Rani', 'Jalandhar', 'wa', 4, 18600, 0, ['Root canal'], 'Root canal in progress — sitting 2 today.'],
      ['Harjit Singh', 'Jalandhar', 'call', 1, 500, 0, ['New'], 'First consultation today.'],
      ['Anita Kapoor', 'Jalandhar', 'wa', 6, 9800, 0, ['Cleaning'], 'Comes for cleaning every 6 months.'],
      ['Sunil Arora', 'Kapurthala', 'call', 8, 12400, 2, ['Physio'], 'Knee physio — 4 of 10 sessions done. Missed one this week.'],
      ['Rajinder Kaur', 'Jalandhar', 'wa', 12, 26400, 3, ['Regular'], 'Diabetic — regular check-ups.'],
      ['Vikas Sood', 'Phagwara', 'ig', 2, 15000, 5, ['Whitening'], 'Asked about teeth whitening price.'],
      ['Nikita Jain', 'Jalandhar', 'web', 3, 4200, 9, [], 'Prefers evening slots.'],
      ['Mohan Lal', 'Nakodar', 'call', 5, 7800, 186, ['Recall due'], 'Six-month check-up is due.'],
      ['Gurleen Kaur', 'Jalandhar', 'ig', 1, 800, 40, [], 'Did not book the follow-up.'],
      ['Ramesh Gupta', 'Jalandhar', 'wa', 9, 21000, 22, ['Family'], 'Brings the whole family.']
    ],
    wa: [[0, 'Doctor sahab kal shaam ka time mil jayega?', '9:41 AM', 2, 'You'], [3, 'Reports aa gayi kya?', '9:29 AM', 1, 'Ravi'], [2, 'Thank you doctor, dard kam hai ab', '8:35 AM', 0, 'Anjali'], [9, 'Bacche ka appointment chahiye Saturday', '6:52 AM', 0, 'You']],
    ig: [[5, 'Do you do teeth whitening? Price?', '9:36 AM', 1, 'Anjali'], [null, 'Are you open on Sunday?', '9:19 AM', 1, 'Unassigned', ['Tanvi Arora', 'TA', '@tanvi.arora']], [6, 'Can I move my slot to 6 PM?', '7:48 AM', 0, 'You'], [8, 'Thanks for the tips!', '4:41 AM', 0, 'Anjali']],
    mail: [['Star Health', 'claims@starhealth.example', 'Cashless claim approved — Pooja Rani', 'The cashless claim for Pooja Rani has been approved.', '9:12 AM', 1], ['Razorpay', 'settlements@razorpay.com', 'Settlement of ₹28,600 processed', 'Your settlement of ₹28,600 has been processed to your bank account.', '8:40 AM', 1], ['Rakesh Verma', 'rakesh.v@gmail.com', 'Insurance cashless query', 'Hello, does your clinic accept my company health insurance for the root canal?', 'Yesterday', 0], ['Dental Lab Jalandhar', 'orders@dentallab.example', 'Crown ready for pickup', 'The crown for Pooja Rani is ready for pickup.', 'Yesterday', 0]],
    tasks: [['Call Sunil Arora — missed physio session', 'call', 3, 'overdue', 'Yesterday'], ['Confirm 2 appointments for today', 'wa', null, 'today', '10:30 AM'], ['Send whitening price to Vikas Sood', 'ig', 5, 'today', '11:00 AM'], ['Book recall check-up for Mohan Lal', 'wa', 7, 'today', '12:00 PM'], ['Pick up crown from the dental lab', 'task', null, 'today', '3:00 PM'], ['Sterilise kit for the 2 PM root canal', 'task', null, 'today', '2:00 PM', true], ['Follow up Gurleen Kaur', 'wa', 8, 'tomorrow', '11:00 AM'], ['Health camp at Nakodar school', 'visit', null, 'week', 'Thu']],
    inv: [[0, 8500, '13 Dec', '10 Jan', 'due', 'Root canal · sitting 2'], [4, 2200, '15 Dec', '15 Dec', 'paid'], [2, 1500, '17 Dec', '17 Dec', 'paid'], [3, 3600, '10 Dec', '17 Dec', 'overdue'], [6, 800, '18 Dec', '18 Dec', 'paid'], [5, 15000, '19 Dec', '26 Dec', 'quote']],
    camp: [['Six-month check-up reminder', 'Due for recall', 'wa', 48, 89, 14, 22400], ['Winter care tips', 'Regular patients', 'wa', 120, 76, 9, 0], ['Free dental camp — Sunday', 'Everyone', 'ig', 0, 0, 0, 0, 'Scheduled']],
    auto: { a1: ['Confirm every appointment on WhatsApp', 'Patient taps Confirm or Reschedule the evening before.', 'Fewer no-shows'], a2: ['Six-month recall reminder', 'When a check-up is due, the patient gets a booking link.', 'More repeat visits'], a3: ['Aftercare message', 'Care tips go out 2 hours after each treatment.', 'Happier patients'] },
    notif: [['2 appointments not confirmed', 'special'], ['Vikas Sood asked about whitening on Instagram', 'inbox'], ['48 patients due for recall', 'special'], ['Gurleen Kaur did not book a follow-up', 'customers'], ['Sunil Arora\'s physio bill is overdue', 'billing']]
  };

  K.whole = {
    custWord: { visits: 'Orders', spent: 'Bought', last: 'Last order', one: 'order', again: 'Ordered 2+ times', best: 'Top dealers', bestSub: 'Big, regular orders', bestTip: 'Offer a festival rate early', newSub: 'First order this month', newTip: 'Share your full rate list' },
    rev: 3.4, today: 286000, target: 300000, todayOrders: 6, todayLabel: 'Sales today', chartLabel: 'Sales · last 30 days', alt: 'Orders',
    c: [
      ['Bhatia Constructions', 'Jalandhar', 'call', 18, 1840000, 2, ['Credit 30 days'], 'Big site orders. Pays on time.'],
      ['Sharma Hardware', 'Kapurthala', 'wa', 24, 2620000, 1, ['Over limit'], '₹2,18,000 outstanding for 46 days.'],
      ['New Punjab Steel', 'Ludhiana', 'mail', 9, 960000, 5, ['GST billing'], 'Asks for mill test certificates.'],
      ['Kohli Fabricators', 'Jalandhar', 'wa', 14, 720000, 0, ['Regular'], 'Buys MS pipe weekly.'],
      ['Gill Agro Works', 'Nakodar', 'call', 7, 410000, 38, ['Credit'], '₹96,500 due for 38 days.'],
      ['Royal Steel Mart', 'Phagwara', 'wa', 11, 640000, 33, [], '₹74,200 due.'],
      ['Sidhu Builders', 'Hoshiarpur', 'web', 2, 185000, 12, ['New dealer'], 'First order last month.'],
      ['Arora Traders', 'Jalandhar', 'wa', 16, 880000, 3, ['Top dealer'], 'Pays cash on delivery.'],
      ['Mann Engineering', 'Amritsar', 'call', 4, 230000, 64, [], 'Used to order monthly.'],
      ['Batra Iron Store', 'Moga', 'wa', 3, 96000, 120, [], 'Moved to another supplier.']
    ],
    wa: [[1, 'Bhai 1 inch pipe ka aaj ka rate bhejo, 2 ton chahiye', '9:41 AM', 2, 'You'], [3, 'Payment Monday ko kar denge, maal bhej do', '9:29 AM', 1, 'Ravi'], [7, 'Truck kitne baje niklega?', '8:35 AM', 0, 'Anjali'], [5, 'Ledger bhej do please', '6:52 AM', 0, 'You']],
    ig: [[6, 'Do you deliver to Hoshiarpur?', '9:36 AM', 1, 'Anjali'], [null, 'GI sheet price per kg?', '9:19 AM', 1, 'Unassigned', ['Dhillon Sheds', 'DS', '@dhillon.sheds']], [3, 'Received the channels, thanks', '7:48 AM', 0, 'You'], [0, 'Need the invoice copy', '4:41 AM', 0, 'Anjali']],
    mail: [['IndiaMART', 'buyleads@indiamart.com', 'RFQ — GI sheets, 3 ton', 'Please quote for 3 ton GI sheet 0.5 mm, delivery Ludhiana.', '9:12 AM', 1], ['Bank of Baroda', 'alerts@bankofbaroda.example', 'RTGS of ₹1,85,000 received', 'You received ₹1,85,000 from Bhatia Constructions.', '8:40 AM', 1], ['New Punjab Steel', 'purchase@npsteel.example', 'Mill test certificate', 'Please send the mill test certificate for last week\'s order.', 'Yesterday', 0], ['GST portal', 'noreply@gst.example', 'GSTR-1 due on 11 Jan', 'Your GSTR-1 for December is due on 11 January.', 'Yesterday', 0]],
    tasks: [['Call Sharma Hardware about ₹2,18,000 due', 'call', 1, 'overdue', 'Yesterday'], ['Confirm 2 dealer orders on WhatsApp', 'wa', null, 'today', '10:30 AM'], ['Send today\'s rate list to all dealers', 'wa', null, 'today', '11:00 AM'], ['Quote 3 ton GI sheet for the IndiaMART lead', 'mail', null, 'today', '12:00 PM'], ['Book truck for Kohli Fabricators', 'task', 3, 'today', '3:00 PM'], ['Load 2 ton MS pipe for Bhatia', 'task', 0, 'today', '2:00 PM', true], ['Send ledger to Royal Steel Mart', 'wa', 5, 'tomorrow', '11:00 AM'], ['Visit Gill Agro Works, Nakodar', 'visit', 4, 'week', 'Thu']],
    inv: [[0, 384000, '13 Dec', '12 Jan', 'due'], [3, 126000, '15 Dec', '15 Dec', 'paid'], [7, 88400, '17 Dec', '17 Dec', 'paid'], [4, 96500, '12 Nov', '12 Dec', 'overdue'], [6, 62000, '18 Dec', '18 Dec', 'paid'], [2, 410000, '19 Dec', '26 Dec', 'quote']],
    camp: [['Today\'s rate list', 'Top dealers', 'wa', 42, 95, 19, 1240000, 'Always on'], ['Payment reminder — over 30 days', 'Payment overdue', 'wa', 12, 92, 6, 0], ['New stock: GI sheets', 'Everyone', 'wa', 0, 0, 0, 0, 'Scheduled']],
    auto: { a1: ['Send the daily rate list', 'Your rate list goes to every dealer at 9 AM.', 'More orders'], a2: ['Remind dealers past their credit days', 'Ledger and a polite reminder after the credit period ends.', 'Faster payments'], a3: ['Dispatch updates', 'Truck number and LR (lorry receipt) details go out when goods leave.', 'Fewer "where is my truck" calls'] },
    notif: [['2 dealer orders waiting for confirmation', 'orders'], ['Kohli Fabricators replied on WhatsApp', 'inbox'], ['Square Tube 25×25 is out of stock', 'products'], ['Sharma Hardware is over its credit limit', 'special'], ['Gill Agro Works invoice is overdue', 'billing']]
  };

  K.services = {
    custWord: { visits: 'Projects', spent: 'Billed', last: 'Last project', one: 'project', again: 'Came back 2+ times', best: 'Retainer clients', bestSub: 'Pay every month', bestTip: 'Share a monthly results report', newSub: 'Started this month', newTip: 'Set up a kick-off call' },
    rev: 0.77, today: 64000, target: 80000, todayOrders: 2, todayLabel: 'Billed today', chartLabel: 'Billed · last 30 days', alt: 'Projects',
    c: [
      ['Bansal Foods', 'Ludhiana', 'mail', 2, 240000, 0, ['Website'], 'Website at 70% done but 92% of budget used.'],
      ['Healwell Clinics', 'Jalandhar', 'wa', 1, 60000, 2, ['SEO'], 'SEO setup running late.'],
      ['Urban Kicks', 'Chandigarh', 'ig', 5, 180000, 1, ['Retainer'], 'Monthly reels and posts.'],
      ['Gem & Co', 'Jalandhar', 'wa', 4, 120000, 3, ['Ads'], 'Ads management — ongoing.'],
      ['Kapoor Realty', 'Mohali', 'call', 1, 0, 4, ['Proposal'], 'Waiting for our proposal.'],
      ['Tech Mahal', 'Jalandhar', 'web', 3, 96000, 9, [], 'Product shoots before every sale.'],
      ['Sethi Sweets', 'Phagwara', 'wa', 2, 48000, 28, [], 'Diwali campaign done. Might come back for New Year.'],
      ['Doaba Motors', 'Jalandhar', 'call', 1, 35000, 72, [], 'One-off brochure job.']
    ],
    wa: [[1, 'SEO ka kaam kab tak complete hoga?', '9:41 AM', 2, 'You'], [3, 'Is mahine ka ad budget badha do', '9:29 AM', 1, 'Ravi'], [6, 'New Year offer ka poster bana doge?', '8:35 AM', 0, 'Anjali'], [2, 'Reels approved, post kar do', '6:52 AM', 0, 'You']],
    ig: [[2, 'Can we shoot the reel on Friday?', '9:36 AM', 1, 'Anjali'], [null, 'Do you manage Google ads?', '9:19 AM', 1, 'Unassigned', ['Pinky Boutique', 'PB', '@pinky.boutique']], [5, 'Loved the product photos!', '7:48 AM', 0, 'You'], [3, 'Thanks for the report', '4:41 AM', 0, 'Anjali']],
    mail: [['Bansal Foods', 'it@bansalfoods.example', 'Website — extra pages', 'Can you add 3 more pages to the website? Please share the cost.', '9:12 AM', 1], ['Razorpay', 'settlements@razorpay.com', 'Settlement of ₹96,000 processed', 'Your settlement of ₹96,000 has been processed to your bank account.', '8:40 AM', 1], ['Kapoor Realty', 'info@kapoorrealty.example', 'Proposal for social media', 'Hello, please send your proposal for social media management.', 'Yesterday', 0], ['Google Ads', 'ads-noreply@google.example', 'Gem & Co: budget reached', 'The daily budget for Gem & Co was reached at 6 PM.', 'Yesterday', 0]],
    tasks: [['Send new date to Healwell Clinics', 'call', 1, 'overdue', 'Yesterday'], ['Tell Bansal Foods about the scope change', 'mail', 0, 'today', '10:30 AM'], ['Send proposal to Kapoor Realty', 'mail', 4, 'today', '11:00 AM'], ['Share December reels preview with Urban Kicks', 'ig', 2, 'today', '12:00 PM'], ['Bill 86 hours of work', 'task', null, 'today', '3:00 PM'], ['Monthly report for Gem & Co', 'task', 3, 'today', '2:00 PM', true], ['New Year poster for Sethi Sweets', 'wa', 6, 'tomorrow', '11:00 AM'], ['Product shoot at Tech Mahal', 'visit', 5, 'week', 'Thu']],
    inv: [[0, 120000, '13 Dec', '12 Jan', 'due', 'Website · milestone 2'], [2, 36000, '15 Dec', '15 Dec', 'paid'], [3, 30000, '17 Dec', '17 Dec', 'paid'], [1, 30000, '10 Dec', '17 Dec', 'overdue'], [5, 24000, '18 Dec', '18 Dec', 'paid'], [4, 72000, '19 Dec', '26 Dec', 'quote']],
    camp: [['Case study: 3× leads for Gem & Co', 'Enquiries', 'wa', 64, 82, 11, 144000], ['New Year campaign slots open', 'Past clients', 'wa', 38, 79, 7, 0], ['Free website check', 'Everyone', 'ig', 0, 0, 0, 0, 'Scheduled']],
    auto: { a1: ['Weekly update to every client', 'A short progress note goes out every Friday.', 'Fewer "any update?" calls'], a2: ['Budget alert', 'Warns you when a project passes 80% of its budget.', 'Fewer losses'], a3: ['Invoice when a milestone is done', 'Marking a milestone done makes the invoice for you.', 'Faster billing'] },
    notif: [['Bansal Foods website is over 90% of budget', 'special'], ['Urban Kicks replied on Instagram', 'inbox'], ['86 hours not billed yet', 'special'], ['Kapoor Realty proposal pending — 4 days', 'deals'], ['Healwell Clinics invoice is overdue', 'billing']]
  };

  K.mfg = {
    custWord: { visits: 'Orders', spent: 'Bought', last: 'Last order', one: 'order', again: 'Ordered 2+ times', best: 'Key accounts', bestSub: 'Big, repeat orders', bestTip: 'Offer an AMC (yearly service contract)', newSub: 'First order this year', newTip: 'Call after installation' },
    rev: 6.1, today: 550000, target: 600000, todayOrders: 2, todayLabel: 'Orders today', chartLabel: 'Order value · last 30 days', alt: 'Orders',
    c: [
      ['Balwant Motors', 'Jalandhar', 'call', 6, 3300000, 0, ['Key account'], 'Buys 62.5 kVA sets for its showrooms.'],
      ['Shiv Cold Storage', 'Kapurthala', 'mail', 3, 1450000, 4, ['Panels'], 'Ordered 4 AMF panels.'],
      ['Punjab Mills Ltd', 'Ludhiana', 'mail', 8, 4100000, 1, ['AMC'], 'Has a yearly maintenance contract.'],
      ['GreenLeaf Hospital', 'Mohali', 'call', 2, 2600000, 9, ['125 kVA'], 'Needs a 125 kVA backup.'],
      ['Arora Dealers', 'Hoshiarpur', 'wa', 11, 2900000, 2, ['Dealer'], 'Dealer for the Doaba region.'],
      ['Sandhu Farms', 'Nakodar', 'wa', 1, 410000, 30, [], 'One 15 kVA set last year.'],
      ['City Mall', 'Amritsar', 'mail', 2, 1800000, 70, [], 'Service only now.'],
      ['Royal Banquets', 'Phagwara', 'call', 1, 650000, 110, [], 'Bought from a competitor this year.']
    ],
    wa: [[0, '62.5 kVA ka delivery time kya hoga?', '9:41 AM', 2, 'You'], [4, 'Dispatch ho gaya? LR number bhejo', '9:29 AM', 1, 'Ravi'], [5, 'Service ke liye technician bhej do', '8:35 AM', 0, 'Anjali'], [2, 'AMC renewal ka quote bhejo', '6:52 AM', 0, 'You']],
    ig: [[null, 'Do you have dealers in Haryana?', '9:36 AM', 1, 'Anjali', ['Hisar Power', 'HP', '@hisar.power']], [null, 'Price of a 25 kVA silent set?', '9:19 AM', 1, 'Unassigned', ['Mehra Hotels', 'MH', '@mehra.hotels']], [4, 'Thanks for the quick service', '7:48 AM', 0, 'You'], [1, 'Panels installed, all good', '4:41 AM', 0, 'Anjali']],
    mail: [['IndiaMART', 'buyleads@indiamart.com', 'RFQ — 62.5 kVA × 3', 'Please quote for 3 silent DG sets, 62.5 kVA, with installation. Delivery in Mohali.', '9:12 AM', 1], ['VRL Logistics', 'booking@vrl.example', 'Truck booked for PO-2229', 'Your truck for PO-2229 is booked for today, 4 PM.', '8:40 AM', 1], ['GreenLeaf Hospital', 'purchase@greenleaf.example', 'Tender — 125 kVA backup', 'Please submit your offer for a 125 kVA backup set by 28 Dec.', 'Yesterday', 0], ['Cummins Parts', 'orders@parts.example', 'Engine parts dispatched', 'Your engine parts order has been dispatched.', 'Yesterday', 0]],
    tasks: [['Tell Balwant Motors the new delivery date', 'call', 0, 'overdue', 'Yesterday'], ['Make e-way bill for PO-2229', 'task', 2, 'today', '10:30 AM'], ['Quote 62.5 kVA × 3 for the IndiaMART RFQ', 'mail', null, 'today', '11:00 AM'], ['Send AMC renewal quote to Punjab Mills', 'mail', 2, 'today', '12:00 PM'], ['Send technician to Sandhu Farms', 'wa', 5, 'today', '3:00 PM'], ['Load PO-2234 on own truck', 'task', 4, 'today', '2:00 PM', true], ['Submit GreenLeaf Hospital tender', 'mail', 3, 'tomorrow', '11:00 AM'], ['Factory visit with Arora Dealers', 'visit', 4, 'week', 'Thu']],
    inv: [[0, 1100000, '13 Dec', '12 Jan', 'due'], [2, 240000, '15 Dec', '15 Dec', 'paid'], [4, 640000, '17 Dec', '17 Dec', 'paid'], [1, 360000, '10 Nov', '10 Dec', 'overdue'], [5, 42000, '18 Dec', '18 Dec', 'paid'], [3, 2600000, '19 Dec', '28 Dec', 'quote']],
    camp: [['AMC renewal — before winter', 'Key accounts', 'wa', 38, 90, 12, 420000], ['New: 25 kVA silent set', 'Dealers', 'wa', 22, 86, 8, 0], ['Service camp — Doaba', 'Everyone', 'wa', 0, 0, 0, 0, 'Scheduled']],
    auto: { a1: ['Order updates to buyers', 'Production, ready and dispatch updates go out by themselves.', 'Fewer follow-up calls'], a2: ['AMC renewal reminder', '30 days before a contract ends, the buyer gets a renewal quote.', 'More renewals'], a3: ['Dispatch details', 'Truck number and LR (lorry receipt) details go out when goods leave.', 'Fewer "where is it" calls'] },
    notif: [['PO-2231 is 3 days late', 'special'], ['Arora Dealers asked for the LR number', 'inbox'], ['2 orders ready — e-way bills needed', 'special'], ['GreenLeaf Hospital tender due 28 Dec', 'deals'], ['Shiv Cold Storage invoice is overdue', 'billing']]
  };

  K.travel = {
    custWord: { visits: 'Trips', spent: 'Booked', last: 'Last trip', one: 'trip', again: 'Travelled 2+ times', best: 'Frequent travellers', bestSub: 'Travel every year', bestTip: 'Share early-bird packages', newSub: 'First trip with you', newTip: 'Ask for a review after the trip' },
    rev: 1.73, today: 120000, target: 150000, todayOrders: 3, todayLabel: 'Bookings today', chartLabel: 'Bookings · last 30 days', alt: 'Bookings',
    c: [
      ['Sharma family (4)', 'Jalandhar', 'wa', 3, 336000, 1, ['Family'], 'Kashmir in January. ₹84,000 balance due.'],
      ['Gurjot & Harleen', 'Ludhiana', 'ig', 1, 240000, 0, ['Honeymoon'], 'Bali honeymoon, 12 Jan.'],
      ['Max Pharma', 'Mohali', 'mail', 2, 1200000, 3, ['Corporate'], 'Goa offsite for 40 people.'],
      ['Mehta wedding', 'Jalandhar', 'call', 1, 860000, 2, ['Wedding'], 'Destination wedding in Udaipur.'],
      ['Bawa friends (6)', 'Phagwara', 'wa', 2, 210000, 5, ['Group'], 'Manali snow trip.'],
      ['Rahul Bawa', 'Phagwara', 'wa', 2, 90000, 5, ['Docs pending'], 'Passport copy pending.'],
      ['Neha Bedi', 'Jalandhar', 'ig', 4, 320000, 8, ['Frequent'], 'Dubai 5 nights, 28 Dec. Visa photo pending.'],
      ['Kapoor family', 'Kapurthala', 'call', 2, 180000, 40, [], 'Back from Kerala. Ask for a review.'],
      ['Arora couple', 'Jalandhar', 'web', 1, 95000, 140, [], 'Went to Thailand last year.']
    ],
    wa: [[0, 'Kashmir 6 din ka package kitne ka hai 4 logo ke liye?', '9:41 AM', 2, 'You'], [4, 'Balance payment kal kar dunga, tickets bhej do', '9:29 AM', 1, 'Ravi'], [5, 'Passport copy bhej di hai', '8:35 AM', 0, 'Anjali'], [7, 'Kerala trip bahut badhiya tha!', '6:52 AM', 0, 'You']],
    ig: [[1, 'Is the Bali package available for February?', '9:36 AM', 1, 'Anjali'], [null, 'Any Dubai deals for New Year?', '9:19 AM', 1, 'Unassigned', ['Simran Ahuja', 'SA', '@simran.ahuja']], [6, 'Can you add a desert safari?', '7:48 AM', 0, 'You'], [7, 'Thanks for the amazing trip', '4:41 AM', 0, 'Anjali']],
    mail: [['Max Pharma', 'hr@maxpharma.example', 'Offsite enquiry — 40 people', 'We are planning a 3-night offsite in Goa for 40 people in February. Please share options.', '9:12 AM', 1], ['IndiGo', 'groups@indigo.example', 'Group booking confirmed', 'Your group booking for 6 passengers to Kullu is confirmed.', '8:40 AM', 1], ['Taj Udaipur', 'events@taj.example', 'Wedding block — rates', 'Please find the rates for a 40-room wedding block.', 'Yesterday', 0], ['VFS Global', 'noreply@vfs.example', 'Visa appointment booked', 'The visa appointment for Neha Bedi is booked for 22 Dec.', 'Yesterday', 0]],
    tasks: [['Call Sharma family about the balance', 'call', 0, 'overdue', 'Yesterday'], ['Collect visa photo from Neha Bedi', 'wa', 6, 'today', '10:30 AM'], ['Send Goa options to Max Pharma', 'mail', 2, 'today', '11:00 AM'], ['Share Bali February dates with Gurjot & Harleen', 'ig', 1, 'today', '12:00 PM'], ['Book hotel rooms for the Mehta wedding', 'task', 3, 'today', '3:00 PM'], ['Send Manali vouchers to Bawa friends', 'task', 4, 'today', '2:00 PM', true], ['Ask Kapoor family for a review', 'wa', 7, 'tomorrow', '11:00 AM'], ['Meet Mehta family about the wedding', 'visit', 3, 'week', 'Thu']],
    inv: [[0, 84000, '13 Dec', '6 Jan', 'due', 'Kashmir Paradise · balance'], [4, 70000, '15 Dec', '15 Dec', 'paid'], [6, 80000, '17 Dec', '17 Dec', 'paid'], [3, 200000, '1 Dec', '15 Dec', 'overdue'], [5, 45000, '18 Dec', '18 Dec', 'paid'], [2, 1200000, '19 Dec', '26 Dec', 'quote']],
    camp: [['Early-bird: summer in Europe', 'Frequent travellers', 'wa', 86, 88, 21, 640000], ['Where to next? 10% off', 'Slipping away', 'wa', 52, 80, 8, 0], ['New Year in Dubai', 'Everyone', 'ig', 0, 0, 0, 0, 'Scheduled']],
    auto: { a1: ['Balance payment reminders', 'Reminder with a payment link 10 days before the trip.', 'Fewer late payments'], a2: ['Document checklist', 'Asks travellers for passport and visa documents on time.', 'No last-minute rush'], a3: ['Trip updates', 'Vouchers, tickets and a day-by-day plan go out before departure.', 'Happier travellers'] },
    notif: [['₹7.4L balance due across 9 trips', 'special'], ['Gurjot & Harleen replied on Instagram', 'inbox'], ['2 travellers still need documents', 'special'], ['Max Pharma offsite enquiry waiting', 'deals'], ['Mehta wedding advance is overdue', 'billing']]
  };

  return K;
})();
