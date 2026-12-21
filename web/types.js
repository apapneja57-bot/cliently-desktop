/* Cliently — what each business type needs. Sample data only. */
window.TYPES = (() => {
  const T = {};

  T.store = {
    name: 'Online store', desc: 'Clothing, beauty and brands that sell online', why: 'COD confirmation, returns and RTO, WhatsApp orders and repeat buyers',
    deals: 'Enquiries', one: 'Enquiry', items: 'Products', ione: 'Product', cust: 'Customers', hasOrders: true, special: null,
    itemCols: ['Price', 'Margin', 'Stock', 'Status', 'Sold (30d)']
  };

  T.realty = {
    name: 'Real estate', desc: 'Brokers, builders, rentals', why: 'Portal leads, site visits, unit inventory, bookings and instalment collections',
    deals: 'Property leads', one: 'Property lead', items: 'Properties', ione: 'Property', cust: 'Buyers', hasOrders: false,
    special: { key: 'visits', label: 'Site visits', icon: 'visit' },
    itemCols: ['Price', 'Size', 'Units left', 'Status', 'Enquiries'],
    kpis: [['New leads', '186', '↑ 14%', 'ok', '99acres, MagicBricks, Housing, ads', 'deals'], ['Site visits today', '7', '2 unconfirmed', 'warn', 'Confirm before they leave home', 'visits'], ['Bookings', '4', '₹3.2 Cr', 'ok', 'This month', 'billing'], ['Units available', '38 / 120', '6 blocked', 'neu', 'Green Valley + Skyline', 'products'], ['Visit no-shows', '18%', '↓ 6%', 'ok', 'Since WhatsApp reminders', 'visits'], ['Calls today', '54', '9 missed', 'bad', 'Avg. talk 4m 40s', 'today']],
    steps: [['visits', 'Confirm 2 site visits', 'Today, before 11 AM', 'visit'], ['inbox', 'Reply to 9 portal leads', 'First reply wins the buyer', 'mail'], ['deals', '3 property leads going cold', 'No reply in 5+ days', 'call'], ['products', '6 units blocked too long', 'No token money yet', 'web']],
    insights: [['visit', '11 hot leads have never been offered a site visit. Buyers who visit book far more often.', 'See hot leads', 'deals'], ['web', 'MagicBricks leads booked 2× more than 99acres this month for the same spend.', 'See sources', 'reports'], ['call', 'Unit B-1204 is blocked for 9 days without token money.', 'Open properties', 'products']],
    leads: [
      { id: 'r1', name: 'Harpreet Sandhu', what: '3BHK, Green Valley · budget ₹1.1 Cr', src: 'p99', value: 9800000, heat: 86, idle: 0, step: 'Confirm Sunday site visit', owner: 'Ravi' },
      { id: 'r2', name: 'Manpreet Kaur', what: '2BHK resale, Model Town', src: 'mb', value: 6200000, heat: 72, idle: 1, step: 'Share 3 matching listings', owner: 'You' },
      { id: 'r3', name: 'Rajesh Khanna', what: 'Shop, GT Road · investment', src: 'call', value: 14500000, heat: 58, idle: 3, step: 'Send rental yield sheet', owner: 'You' },
      { id: 'r4', name: 'Neeraj Bhalla', what: 'Plot 10 marla, Urban Estate', src: 'hs', value: 8500000, heat: 44, idle: 6, step: 'Call — visited, no decision', owner: 'Anjali' },
      { id: 'r5', name: 'Kavita Arora', what: '3BHK on rent, near school', src: 'wa', value: 35000, heat: 63, idle: 0, step: 'Schedule 2 viewings', owner: 'Anjali' },
      { id: 'r6', name: 'Gaurav Mehra', what: '4BHK villa, NRI buyer', src: 'mail', value: 21000000, heat: 31, idle: 8, step: 'Video walkthrough', owner: 'Ravi' }
    ],
    catalog: [
      { name: 'Green Valley · Tower B · 1204', cat: '3BHK · 1,650 sq ft', price: 9800000, col2: '1,650 sq ft', stock: 1, sold: 23, st: ['Blocked', 'warn'] },
      { name: 'Green Valley · Tower A · 702', cat: '2BHK · 1,180 sq ft', price: 6400000, col2: '1,180 sq ft', stock: 4, sold: 31, st: ['Available', 'ok'] },
      { name: 'Skyline Heights · 3BHK', cat: '3BHK · 1,820 sq ft', price: 11200000, col2: '1,820 sq ft', stock: 9, sold: 18, st: ['Available', 'ok'] },
      { name: 'Urban Estate Plot 14', cat: 'Plot · 10 marla', price: 8500000, col2: '10 marla', stock: 1, sold: 12, st: ['Available', 'ok'] },
      { name: 'GT Road Shop 6', cat: 'Commercial · 420 sq ft', price: 14500000, col2: '420 sq ft', stock: 0, sold: 9, st: ['Sold', 'bad'] },
      { name: 'Model Town · Rental 2BHK', cat: 'Rent · ₹22,000/month', price: 22000, col2: '1,050 sq ft', stock: 1, sold: 6, st: ['Available', 'ok'] }
    ],
    msgs: { w1: 'Sunday ko site visit ho sakti hai? 3BHK dekhna hai', w2: 'Tower B ka final rate kya hoga?', i1: 'Is the Skyline 3BHK still available?', m3: ['Enquiry via 99acres — 3BHK Green Valley', 'Hello, I saw your listing on 99acres. Please share floor plans and payment plan.'] },
    sp: {
      sub: 'Who is coming to see which property — and did they show up', cols: ['Buyer', 'Property', 'When', 'Executive'],
      kpis: [['Today', '7', '2 unconfirmed', 'warn', 'Site visits'], ['Visit → booking', '23%', '↑ 4%', 'ok', 'Last 90 days'], ['No-shows', '18%', '↓ 6%', 'ok', 'With WhatsApp reminders'], ['Cab bookings', '3', 'Today', 'neu', 'Pick-up arranged']],
      tabs: [['today', 'Today'], ['upcoming', 'Upcoming'], ['done', 'Visited'], ['noshow', 'No-show'], ['pay', 'Payments due'], ['paid', 'Received']],
      colsBy: { pay: ['Buyer', 'Unit · stage', 'Due', 'Amount'], paid: ['Buyer', 'Unit · stage', 'Received', 'Amount'] },
      chip: { today: ['Confirmed', 'ok'], upcoming: ['Scheduled', 'neu'], done: ['Visited', 'ok'], noshow: ['No-show', 'bad'], pay: ['Due', 'warn'], paid: ['Received', 'ok'] },
      rows: [
        { t: 'today', c: ['Harpreet Sandhu', 'Tower B · 1204 · 3BHK', '11:00 AM', 'Ravi'], chip: ['Unconfirmed', 'warn'], a: [['Confirm on WhatsApp', 'today', 'Confirmation sent on WhatsApp'], ['Visited', 'done', 'Marked visited · feedback form sent']] },
        { t: 'today', c: ['Kavita Arora', 'Model Town · Rental 2BHK', '12:30 PM', 'Anjali'], chip: ['Unconfirmed', 'warn'], a: [['Confirm on WhatsApp', 'today', 'Confirmation sent on WhatsApp'], ['Visited', 'done', 'Marked visited · feedback form sent']] },
        { t: 'today', c: ['Rajesh Khanna', 'GT Road Shop 6', '3:00 PM', 'You'], a: [['Visited', 'done', 'Marked visited · feedback form sent'], ['No-show', 'noshow', 'Marked no-show · reschedule message sent']] },
        { t: 'today', c: ['Simran Gill', 'Skyline Heights · 3BHK', '5:00 PM', 'Ravi'], a: [['Visited', 'done', 'Marked visited · feedback form sent'], ['No-show', 'noshow', 'Marked no-show · reschedule message sent']] },
        { t: 'upcoming', c: ['Manpreet Kaur', 'Tower A · 702', 'Tomorrow 11 AM', 'You'], a: [['Send reminder', null, 'Reminder scheduled for tomorrow 9 AM']] },
        { t: 'upcoming', c: ['Neeraj Bhalla', 'Urban Estate Plot 14', 'Sat 4 PM', 'Anjali'], a: [['Send reminder', null, 'Reminder scheduled']] },
        { t: 'done', c: ['Amit Verma', 'Tower A · 702', 'Yesterday', 'Ravi'], a: [['Book unit', null, 'Booking form sent on WhatsApp']] },
        { t: 'noshow', c: ['Deepak Jain', 'Skyline Heights · 3BHK', '18 Dec', 'Anjali'], a: [['Reschedule', 'upcoming', 'New slot offered on WhatsApp']] },
        { t: 'pay', c: ['Amit Verma', 'Tower A · 702 · token', '24 Dec', '₹2,00,000'], a: [['Send reminder', null, 'Reminder + UPI link sent on WhatsApp'], ['Mark received', 'paid', 'Payment recorded · receipt sent on WhatsApp']] },
        { t: 'pay', c: ['Sunita Bedi', 'Skyline · 3BHK · slab 5 demand', '28 Dec', '₹11,20,000'], a: [['Send demand letter', null, 'Demand letter + bank details sent on WhatsApp'], ['Mark received', 'paid', 'Payment recorded · receipt sent on WhatsApp']] },
        { t: 'pay', c: ['Rohit Malhotra', 'Green Valley · Tower B · 903 · loan part', '2 Jan', '₹18,50,000'], chip: ['Loan pending', 'neu'], a: [['Ask for loan status', null, 'Asked buyer for the bank sanction letter'], ['Mark received', 'paid', 'Payment recorded · receipt sent on WhatsApp']] }
      ]
    }
  };

  T.edu = {
    name: 'Coaching & education', desc: 'Institutes, tutors, courses', why: 'Enquiry → demo class → admission, batches and fee instalments',
    deals: 'Enquiries', one: 'Enquiry', items: 'Courses', ione: 'Course', cust: 'Students', hasOrders: false,
    special: { key: 'fees', label: 'Fees', icon: 'billing' },
    itemCols: ['Fee', 'Duration', 'Seats left', 'Status', 'Enrolled'],
    kpis: [['New enquiries', '142', '↑ 22%', 'ok', 'This month', 'deals'], ['Demo classes today', '6', '2 unconfirmed', 'warn', 'Remind parents on WhatsApp', 'deals'], ['Admissions', '38 / 50', '76%', 'neu', 'Monthly target', 'deals'], ['Fees due this week', '₹4.8L', '64 students', 'neu', 'Instalments', 'fees'], ['Fees overdue', '₹1.9L', '21 students', 'bad', 'Past due date', 'fees'], ['Calls today', '61', '7 missed', 'bad', 'Counsellors', 'today']],
    steps: [['deals', 'Confirm 6 demo classes', 'Message the parents', 'wa'], ['fees', 'Fee reminders to 21 students', 'Overdue instalments', 'mail'], ['deals', '9 students: demo done, no decision', 'Call the parents today', 'call'], ['products', 'NEET Jan batch: 3 seats left', 'Tell waiting enquiries', 'web']],
    insights: [['call', 'Students who attend a demo class join 3× more. 14 enquiries never got a demo invite.', 'Invite to demo', 'deals'], ['billing', 'Reminders on the 1st and 5th of the month collect most fees on time.', 'Open fees', 'fees'], ['web', 'Instagram reels brought 40% of this month\'s enquiries for JEE.', 'See sources', 'reports']],
    leads: [
      { id: 'e1', name: 'Aarav Gupta', what: 'NEET 2-year · parent: Sunita', src: 'ig', value: 165000, heat: 84, idle: 0, step: 'Confirm demo class Saturday', owner: 'Anjali' },
      { id: 'e2', name: 'Riya Sharma', what: 'JEE Main crash course', src: 'wa', value: 45000, heat: 76, idle: 1, step: 'Share batch timings', owner: 'You' },
      { id: 'e3', name: 'Kabir Singh', what: 'Class 11 Maths tuition', src: 'call', value: 36000, heat: 59, idle: 2, step: 'Counselling call with father', owner: 'Ravi' },
      { id: 'e4', name: 'Ishita Bansal', what: 'IELTS weekend batch', src: 'web', value: 18000, heat: 47, idle: 5, step: 'Demo done — follow up', owner: 'Anjali' },
      { id: 'e5', name: 'Dev Malhotra', what: 'NEET dropper batch', src: 'wa', value: 120000, heat: 38, idle: 7, step: 'Send scholarship test date', owner: 'You' },
      { id: 'e6', name: 'Sana Ali', what: 'Spoken English', src: 'ig', value: 9000, heat: 66, idle: 0, step: 'Send fee + EMI options', owner: 'Ravi' }
    ],
    catalog: [
      { name: 'NEET 2-year programme', cat: 'Starts Jan · offline', price: 165000, col2: '24 months', stock: 3, sold: 117, st: ['Almost full', 'warn'] },
      { name: 'JEE Main crash course', cat: 'Starts 5 Jan · hybrid', price: 45000, col2: '10 weeks', stock: 22, sold: 58, st: ['Open', 'ok'] },
      { name: 'Class 11 Maths', cat: 'Evening batch', price: 36000, col2: '10 months', stock: 8, sold: 32, st: ['Open', 'ok'] },
      { name: 'IELTS weekend', cat: 'Sat–Sun', price: 18000, col2: '8 weeks', stock: 0, sold: 30, st: ['Full', 'bad'] },
      { name: 'Spoken English', cat: 'Online', price: 9000, col2: '3 months', stock: 40, sold: 61, st: ['Open', 'ok'] }
    ],
    msgs: { w1: 'Sir NEET batch ki fees kitni hai? Installment ho jayegi?', w2: 'Demo class kab hai?', i1: 'Is there a weekend batch for IELTS?', m3: ['Scholarship test enquiry', 'Hello, my son scored 92% in Class 10. Is there a scholarship for the NEET batch?'] },
    sp: {
      sub: 'Instalments due, overdue and paid — with one-tap reminders', cols: ['Student', 'Course', 'Instalment', 'Amount'],
      kpis: [['Collected', '₹21.6L', 'This month', 'ok', 'Fees received'], ['Due this week', '₹4.8L', '64', 'neu', 'Instalments'], ['Overdue', '₹1.9L', '21', 'bad', 'Students'], ['On-time rate', '82%', '↑ 9%', 'ok', 'Since auto-reminders']],
      tabs: [['due', 'Due this week'], ['overdue', 'Overdue'], ['paid', 'Paid']],
      chip: { due: ['Due', 'neu'], overdue: ['Overdue', 'bad'], paid: ['Paid', 'ok'] },
      rows: [
        { t: 'overdue', c: ['Arjun Mehta', 'NEET 2-year', '3 of 6 · due 10 Dec', '₹27,500'], a: [['Remind parent', null, 'Reminder sent to parent on WhatsApp'], ['Mark paid', 'paid', 'Payment recorded · receipt sent']] },
        { t: 'overdue', c: ['Tanya Kapoor', 'JEE Main crash', '2 of 2 · due 1 Dec', '₹22,500'], a: [['Remind parent', null, 'Reminder sent to parent on WhatsApp'], ['Mark paid', 'paid', 'Payment recorded · receipt sent']] },
        { t: 'overdue', c: ['Rohan Batra', 'Class 11 Maths', '4 of 10 · due 5 Dec', '₹3,600'], a: [['Remind parent', null, 'Reminder sent to parent on WhatsApp'], ['Mark paid', 'paid', 'Payment recorded · receipt sent']] },
        { t: 'due', c: ['Aditi Rao', 'NEET 2-year', '4 of 6 · due 24 Dec', '₹27,500'], a: [['Send pay link', null, 'UPI payment link sent'], ['Mark paid', 'paid', 'Payment recorded · receipt sent']] },
        { t: 'due', c: ['Karan Gill', 'Spoken English', '2 of 3 · due 23 Dec', '₹3,000'], a: [['Send pay link', null, 'UPI payment link sent'], ['Mark paid', 'paid', 'Payment recorded · receipt sent']] },
        { t: 'paid', c: ['Meher Arora', 'IELTS weekend', 'Full · 18 Dec', '₹18,000'], a: [['Receipt', null, 'Receipt sent on WhatsApp']] }
      ]
    }
  };

  T.clinic = {
    name: 'Clinics & health', desc: 'Doctors, dentists, physios, therapists', why: 'Appointments, reminders against no-shows, recalls and follow-ups',
    deals: 'Treatment plans', one: 'Treatment plan', items: 'Services', ione: 'Service', cust: 'Patients', hasOrders: false,
    special: { key: 'appts', label: 'Appointments', icon: 'today' },
    itemCols: ['Fee', 'Duration', 'Slots today', 'Status', 'Done (30d)'],
    kpis: [['Appointments today', '32', '26 confirmed', 'ok', 'Across 3 doctors', 'appts'], ['Unconfirmed', '6', 'Remind', 'warn', 'Reminder goes 2 h before', 'appts'], ['No-show rate', '11%', '↓ 13%', 'ok', 'Since WhatsApp reminders', 'reports'], ['Recalls due', '48', 'This week', 'neu', 'Check-ups and follow-ups', 'appts'], ['Revenue today', '₹38,400', '↑ 6%', 'ok', 'Consults + procedures', 'billing'], ['Calls today', '44', '5 missed', 'bad', 'Reception', 'today']],
    steps: [['appts', 'Confirm 6 appointments', 'Before patients forget', 'wa'], ['appts', 'Send 48 recall reminders', 'Check-ups due this week', 'mail'], ['deals', '4 treatment plans undecided', 'Follow up kindly', 'call'], ['inbox', 'Reply to 5 patient chats', 'Reports and timings', 'mail']],
    insights: [['wa', 'Patients who confirmed on WhatsApp almost always showed up. Confirm today’s unconfirmed ones now.', 'Confirm now', 'appts'], ['today', 'Patients due for a 6-month check-up fill empty afternoon slots when you send a recall.', 'Send recalls', 'appts'], ['call', 'Tuesday 3–5 PM is usually half empty. A small offer could fill it.', 'Plan a campaign', 'campaigns']],
    leads: [
      { id: 'k1', name: 'Rajinder Kaur', what: 'Dental implant · 2 teeth', src: 'call', value: 70000, heat: 78, idle: 1, step: 'Share EMI options', owner: 'Dr. Mehta' },
      { id: 'k2', name: 'Vikas Sood', what: 'Clear aligners', src: 'ig', value: 85000, heat: 61, idle: 3, step: 'Send before/after cases', owner: 'You' },
      { id: 'k3', name: 'Pooja Rani', what: 'Root canal + crown', src: 'wa', value: 14000, heat: 88, idle: 0, step: 'Book 2nd sitting', owner: 'Dr. Mehta' },
      { id: 'k4', name: 'Sunil Arora', what: 'Physio · 10 sessions', src: 'web', value: 12000, heat: 45, idle: 6, step: 'Call — missed last session', owner: 'Reception' },
      { id: 'k5', name: 'Nikita Jain', what: 'Skin treatment package', src: 'ig', value: 24000, heat: 34, idle: 9, step: 'Offer a trial session', owner: 'You' }
    ],
    catalog: [
      { name: 'Consultation', cat: 'Dr. Mehta · Dr. Kaur', price: 600, col2: '15 min', stock: 6, sold: 512, st: ['Open', 'ok'] },
      { name: 'Dental cleaning', cat: 'Scaling + polish', price: 1500, col2: '30 min', stock: 2, sold: 88, st: ['Few left', 'warn'] },
      { name: 'Root canal', cat: 'Per sitting', price: 4500, col2: '45 min', stock: 3, sold: 41, st: ['Open', 'ok'] },
      { name: 'Physiotherapy session', cat: 'Clinic or home', price: 1200, col2: '40 min', stock: 0, sold: 203, st: ['Full today', 'bad'] },
      { name: 'Teeth whitening', cat: 'In-clinic', price: 8000, col2: '60 min', stock: 1, sold: 19, st: ['Few left', 'warn'] }
    ],
    msgs: { w1: 'Doctor sahab kal shaam ka time mil jayega?', w2: 'Reports aa gayi kya?', i1: 'Do you do teeth whitening? Price?', m3: ['Insurance cashless query', 'Hello, does your clinic accept my company health insurance for the root canal?'] },
    sp: {
      sub: 'Today\'s schedule, confirmations, no-shows and recalls', cols: ['Patient', 'For', 'Time', 'Doctor'],
      kpis: [['Today', '32', '26 confirmed', 'ok', 'Appointments'], ['Waiting now', '3', 'Avg. 12 min', 'neu', 'In reception'], ['No-shows', '11%', '↓ 13%', 'ok', 'This month'], ['Recalls due', '48', 'This week', 'warn', 'Check-ups']],
      tabs: [['today', 'Today'], ['tomorrow', 'Tomorrow'], ['recall', 'Recalls due'], ['done', 'Seen']],
      chip: { today: ['Confirmed', 'ok'], tomorrow: ['Booked', 'neu'], recall: ['Due', 'warn'], done: ['Seen', 'ok'] },
      rows: [
        { t: 'today', c: ['Pooja Rani', 'Root canal · sitting 2', '10:30 AM', 'Dr. Mehta'], a: [['Check in', 'done', 'Checked in · doctor notified']] },
        { t: 'today', c: ['Harjit Singh', 'Consultation', '11:15 AM', 'Dr. Kaur'], chip: ['Unconfirmed', 'warn'], a: [['Confirm on WhatsApp', 'today', 'Confirmation sent on WhatsApp'], ['No-show', 'recall', 'Marked no-show · rebooking link sent']] },
        { t: 'today', c: ['Anita Kapoor', 'Dental cleaning', '12:00 PM', 'Dr. Mehta'], chip: ['Unconfirmed', 'warn'], a: [['Confirm on WhatsApp', 'today', 'Confirmation sent on WhatsApp'], ['No-show', 'recall', 'Marked no-show · rebooking link sent']] },
        { t: 'today', c: ['Sunil Arora', 'Physio session 4', '4:00 PM', 'Dr. Kaur'], a: [['Check in', 'done', 'Checked in · doctor notified']] },
        { t: 'tomorrow', c: ['Rajinder Kaur', 'Implant consult', '11:00 AM', 'Dr. Mehta'], a: [['Send reminder', null, 'Reminder scheduled for 2 h before']] },
        { t: 'recall', c: ['Mohit Bedi', '6-month check-up', 'Due this week', '—'], a: [['Send recall', null, 'Recall sent with booking link']] },
        { t: 'recall', c: ['Seema Goyal', 'Follow-up after 15 days', 'Due today', '—'], a: [['Send recall', null, 'Recall sent with booking link']] },
        { t: 'done', c: ['Amar Nath', 'Consultation', '9:30 AM', 'Dr. Kaur'], a: [['Send review link', null, 'Review request sent']] }
      ]
    }
  };

  T.whole = {
    name: 'Wholesale & trading', desc: 'Distributors, dealers, traders', why: 'Dealer orders, credit and collections, price lists, field visits',
    deals: 'Bulk enquiries', one: 'Bulk enquiry', items: 'Stock items', ione: 'Stock item', cust: 'Dealers', hasOrders: true,
    special: { key: 'credit', label: 'Outstanding', icon: 'billing' },
    itemCols: ['Rate', 'Unit', 'In stock', 'Status', 'Sold (30d)'],
    kpis: [['Sales this month', '₹62.4L', '↑ 9%', 'ok', 'vs last month', 'reports'], ['Outstanding', '₹18.7L', '64 dealers', 'neu', 'Total credit given', 'credit'], ['Overdue 30+ days', '₹6.2L', '9 dealers', 'bad', 'Collect first', 'credit'], ['Orders today', '23', '₹4.1L', 'ok', 'WhatsApp + calls + field', 'orders'], ['Field visits', '14 / 18', 'Beat plan', 'neu', 'Ravi, Karan', 'team'], ['Calls today', '47', '4 missed', 'bad', 'Dealers', 'today']],
    steps: [['credit', 'Collect from 9 overdue dealers', '₹6.2L stuck 30+ days', 'billing'], ['orders', 'Confirm 5 dealer orders', 'Check credit limit first', 'wa'], ['deals', '2 bulk enquiries going cold', 'Rate asked, no reply', 'call'], ['products', 'Reorder 3 stock items', 'Running low', 'web']],
    insights: [['billing', 'Sharma Hardware has crossed its ₹2L credit limit. New orders will wait for your OK.', 'Open outstanding', 'credit'], ['call', 'Dealers in Kapurthala order every 9 days on average. Call the ones who haven’t ordered this week.', 'Call them', 'deals'], ['web', 'MS pipe prices rose 3% this week. Update your price list before sending rates.', 'Open stock', 'products']],
    leads: [
      { id: 'h1', name: 'Bhatia Constructions', what: 'MS pipes 4 ton · site in Phagwara', src: 'call', value: 260000, heat: 81, idle: 0, step: 'Send rate with GST', owner: 'You' },
      { id: 'h2', name: 'Sharma Hardware', what: 'Monthly restock · angles + channels', src: 'wa', value: 145000, heat: 74, idle: 1, step: 'Check credit before confirming', owner: 'Ravi' },
      { id: 'h3', name: 'New Punjab Steel', what: 'GI sheets · first order', src: 'im', value: 92000, heat: 52, idle: 3, step: 'Share catalogue + terms', owner: 'Karan' },
      { id: 'h4', name: 'Kohli Fabricators', what: 'Square tubes 2 ton', src: 'call', value: 168000, heat: 41, idle: 6, step: 'Call — compared with other rate', owner: 'You' },
      { id: 'h5', name: 'Gill Agro Works', what: 'Channels for sheds', src: 'web', value: 74000, heat: 29, idle: 10, step: 'Visit on Thursday beat', owner: 'Ravi' }
    ],
    catalog: [
      { name: 'MS Pipe 1" · 16 gauge', cat: 'Pipes', price: 68, col2: 'per kg', stock: 4200, sold: 18600, st: ['In stock', 'ok'] },
      { name: 'MS Angle 40×40×5', cat: 'Angles', price: 64, col2: 'per kg', stock: 900, sold: 9400, st: ['Low', 'warn'] },
      { name: 'ISMC Channel 75×40', cat: 'Channels', price: 66, col2: 'per kg', stock: 2600, sold: 7200, st: ['In stock', 'ok'] },
      { name: 'Square Tube 25×25', cat: 'Tubes', price: 72, col2: 'per kg', stock: 0, sold: 5100, st: ['Out of stock', 'bad'] },
      { name: 'GI Sheet 0.5 mm', cat: 'Sheets', price: 82, col2: 'per kg', stock: 1800, sold: 3300, st: ['In stock', 'ok'] }
    ],
    msgs: { w1: 'Bhai 1 inch pipe ka aaj ka rate bhejo, 2 ton chahiye', w2: 'Payment Monday ko kar denge, maal bhej do', i1: 'Do you deliver to Hoshiarpur?', m3: ['RFQ via IndiaMART — GI sheets', 'Please quote for 3 ton GI sheet 0.5 mm, delivery Ludhiana.'] },
    sp: {
      sub: 'Who owes you how much, since when — and one-tap reminders', cols: ['Dealer', 'City', 'Outstanding', 'Days'],
      kpis: [['Outstanding', '₹18.7L', '64 dealers', 'neu', 'Total'], ['Overdue 30+', '₹6.2L', '9', 'bad', 'Dealers'], ['Collected', '₹14.3L', 'This month', 'ok', 'Cash + UPI + cheque'], ['Avg. days to pay', '23', '↓ 4', 'ok', 'Since reminders']],
      tabs: [['overdue', 'Overdue 30+ days'], ['due', 'Within terms'], ['clear', 'Cleared']],
      chip: { overdue: ['Overdue', 'bad'], due: ['Not yet due', 'neu'], clear: ['Cleared', 'ok'] },
      rows: [
        { t: 'overdue', c: ['Sharma Hardware', 'Kapurthala', '₹2,18,000', '46 days'], chip: ['Over limit', 'bad'], a: [['Send reminder', null, 'Ledger + reminder sent on WhatsApp'], ['Record payment', 'clear', 'Payment recorded · ledger updated']] },
        { t: 'overdue', c: ['Gill Agro Works', 'Nakodar', '₹96,500', '38 days'], a: [['Send reminder', null, 'Ledger + reminder sent on WhatsApp'], ['Record payment', 'clear', 'Payment recorded · ledger updated']] },
        { t: 'overdue', c: ['Royal Steel Mart', 'Phagwara', '₹74,200', '33 days'], a: [['Send reminder', null, 'Ledger + reminder sent on WhatsApp'], ['Record payment', 'clear', 'Payment recorded · ledger updated']] },
        { t: 'due', c: ['Bhatia Constructions', 'Jalandhar', '₹1,42,000', '12 days'], a: [['Share ledger', null, 'Ledger PDF sent on WhatsApp']] },
        { t: 'due', c: ['Kohli Fabricators', 'Ludhiana', '₹58,000', '8 days'], a: [['Share ledger', null, 'Ledger PDF sent on WhatsApp']] },
        { t: 'clear', c: ['New Punjab Steel', 'Amritsar', '₹0', '—'], a: [['Thank you', null, 'Thank-you message sent']] }
      ]
    }
  };

  T.services = {
    name: 'Services & agencies', desc: 'Agencies, studios, consultants', why: 'Proposals, projects and retainers, hours and on-time invoicing',
    deals: 'Proposals', one: 'Proposal', items: 'Services', ione: 'Service', cust: 'Clients', hasOrders: false,
    special: { key: 'projects', label: 'Projects', icon: 'task' },
    itemCols: ['Price', 'Billing', 'Capacity', 'Status', 'Sold (90d)'],
    kpis: [['Revenue this month', '₹14.2L', '↑ 11%', 'ok', 'Retainers + projects', 'reports'], ['Proposals out', '7', '₹23L', 'neu', 'Waiting for a yes', 'deals'], ['Active projects', '12', '2 at risk', 'warn', 'Deadline or budget', 'projects'], ['Retainers renewing', '3', 'In 30 days', 'neu', '₹4.5L/month', 'projects'], ['Unbilled hours', '86 h', '₹1.7L', 'bad', 'Bill before month end', 'billing'], ['Calls today', '12', '1 missed', 'neu', 'Client calls', 'today']],
    steps: [['projects', '2 projects at risk', 'Over budget or late', 'task'], ['deals', 'Chase 3 proposals', 'Sent 5+ days ago', 'mail'], ['billing', 'Bill 86 hours', 'Before month end', 'billing'], ['projects', '3 retainers renewing', 'Book review calls', 'call']],
    insights: [['task', 'The Bansal Foods website has used 92% of its budget at 70% done.', 'Open project', 'projects'], ['mail', 'Proposals with a call booked within 2 days were accepted twice as often.', 'See proposals', 'deals'], ['billing', '86 hours are logged but not billed yet — about ₹1.7L.', 'Create invoice', 'billing']],
    leads: [
      { id: 's1', name: 'Bansal Foods', what: 'Social media retainer · 12 months', src: 'mail', value: 960000, heat: 79, idle: 1, step: 'Book proposal walkthrough', owner: 'You' },
      { id: 's2', name: 'Healwell Clinics', what: 'Website + SEO', src: 'web', value: 380000, heat: 66, idle: 2, step: 'Send revised scope', owner: 'Anjali' },
      { id: 's3', name: 'Urban Kicks', what: 'Product shoot + reels', src: 'ig', value: 120000, heat: 88, idle: 0, step: 'Share shoot date options', owner: 'You' },
      { id: 's4', name: 'Kapoor Realty', what: 'Lead-gen ads', src: 'call', value: 300000, heat: 42, idle: 6, step: 'Call — asked for discount', owner: 'Ravi' },
      { id: 's5', name: 'Tech Mahal', what: 'Brand identity', src: 'mail', value: 250000, heat: 27, idle: 11, step: 'Last follow-up', owner: 'Anjali' }
    ],
    catalog: [
      { name: 'Social media retainer', cat: '12 posts + 8 reels / month', price: 80000, col2: 'Monthly', stock: 2, sold: 9, st: ['2 slots open', 'ok'] },
      { name: 'Website design + build', cat: 'Up to 10 pages', price: 180000, col2: 'Project', stock: 1, sold: 6, st: ['1 slot open', 'warn'] },
      { name: 'Performance ads', cat: 'Meta + Google', price: 50000, col2: 'Monthly + ad spend', stock: 4, sold: 7, st: ['Open', 'ok'] },
      { name: 'Product shoot', cat: 'Half day studio', price: 45000, col2: 'Per shoot', stock: 0, sold: 14, st: ['Booked out', 'bad'] }
    ],
    msgs: { w1: 'Can we see the reel drafts by tomorrow?', w2: 'Invoice mil gaya, payment process kar rahe hain', i1: 'Do you take small brands for shoots?', m3: ['RFP — website redesign', 'We are inviting proposals for our website redesign. Deadline 30 December.'] },
    sp: {
      sub: 'Every project: progress, budget used, deadline and renewals', cols: ['Client', 'Project', 'Progress · budget', 'Due'],
      kpis: [['Active', '12', 'Projects', 'neu', 'In delivery'], ['At risk', '2', 'Act', 'bad', 'Budget or deadline'], ['On time', '87%', '↑ 5%', 'ok', 'Last 90 days'], ['Renewals', '3', '30 days', 'warn', 'Retainers']],
      tabs: [['active', 'Active'], ['risk', 'At risk'], ['renew', 'Renewing'], ['done', 'Done']],
      chip: { active: ['On track', 'ok'], risk: ['At risk', 'bad'], renew: ['Renewing', 'warn'], done: ['Delivered', 'ok'] },
      rows: [
        { t: 'risk', c: ['Bansal Foods', 'Website', '70% done · 92% budget', '28 Dec'], a: [['Tell client', null, 'Scope update sent to client'], ['Mark on track', 'active', 'Moved back to on track']] },
        { t: 'risk', c: ['Healwell Clinics', 'SEO setup', '40% done · late 2 days', '18 Dec'], a: [['Tell client', null, 'New date shared with client'], ['Mark on track', 'active', 'Moved back to on track']] },
        { t: 'active', c: ['Urban Kicks', 'December reels', '60% done · 55% budget', '31 Dec'], a: [['Share preview', null, 'Preview link sent'], ['Delivered', 'done', 'Marked delivered · invoice ready']] },
        { t: 'active', c: ['Gem & Co', 'Ads management', 'Ongoing · 48% budget', 'Monthly'], a: [['Send report', null, 'Monthly report sent'], ['Delivered', 'done', 'Marked delivered · invoice ready']] },
        { t: 'renew', c: ['Royal Sweets', 'Social retainer', 'Ends 15 Jan', '15 Jan'], a: [['Book review call', null, 'Review call invite sent'], ['Renewed', 'active', 'Retainer renewed for 12 months']] },
        { t: 'done', c: ['Kapoor Realty', 'Launch campaign', 'Delivered', '10 Dec'], a: [['Ask testimonial', null, 'Testimonial request sent']] }
      ]
    }
  };

  T.mfg = {
    name: 'Manufacturing', desc: 'Factories and makers who sell to other businesses', why: 'RFQs and quotes, dealer network, production and dispatch',
    deals: 'RFQs', one: 'RFQ', items: 'Products', ione: 'Product', cust: 'Buyers', hasOrders: true,
    special: { key: 'dispatch', label: 'Dispatch', icon: 'orders' },
    itemCols: ['Price', 'Min. order', 'Stock', 'Status', 'Sold (90d)'],
    kpis: [['Orders this month', '₹1.12 Cr', '↑ 7%', 'ok', 'Confirmed POs', 'reports'], ['Open RFQs', '14', '₹48L', 'neu', 'Waiting for quotes', 'deals'], ['Quote turnaround', '1.6 days', '↓ 0.8', 'ok', 'Faster wins more', 'deals'], ['In production', '9', '2 delayed', 'warn', 'Orders on the floor', 'dispatch'], ['Ready to dispatch', '4', 'E-way bills', 'neu', 'Transport booked: 2', 'dispatch'], ['Dealer orders', '31', 'This month', 'ok', '18 dealers active', 'orders']],
    steps: [['deals', 'Quote 5 new RFQs', '3 from IndiaMART', 'mail'], ['dispatch', 'Dispatch 4 orders', 'Make e-way bills', 'orders'], ['dispatch', '2 orders running late', 'Tell the buyers', 'call'], ['deals', '3 RFQs quiet after quote', 'Follow up', 'call']],
    insights: [['mail', 'RFQs quoted within 24 hours were won twice as often this quarter.', 'Open RFQs', 'deals'], ['orders', 'Balwant Motors’ order PO-2231 (2 DG sets) is 3 days late. A heads-up now keeps the account warm.', 'Open dispatch', 'dispatch'], ['web', 'Some buyers usually order monthly but have gone quiet for 45+ days.', 'See dealers', 'customers']],
    leads: [
      { id: 'm1', name: 'Balwant Motors', what: 'Silent DG set 62.5 kVA × 3', src: 'im', value: 1650000, heat: 83, idle: 0, step: 'Send quote with delivery date', owner: 'You' },
      { id: 'm2', name: 'Shiv Cold Storage', what: '125 kVA DG + AMC', src: 'call', value: 1180000, heat: 69, idle: 2, step: 'Site survey Thursday', owner: 'Ravi' },
      { id: 'm3', name: 'Punjab Mills Ltd', what: 'Spare parts annual contract', src: 'mail', value: 640000, heat: 55, idle: 4, step: 'Revise quote — price asked', owner: 'Karan' },
      { id: 'm4', name: 'GreenLeaf Hospital', what: '250 kVA backup', src: 'web', value: 2900000, heat: 46, idle: 7, step: 'Call purchase head', owner: 'You' },
      { id: 'm5', name: 'Arora Dealers', what: 'Become distributor · Ludhiana', src: 'wa', value: 500000, heat: 38, idle: 9, step: 'Send dealer terms', owner: 'Ravi' }
    ],
    catalog: [
      { name: 'Silent DG set 15 kVA', cat: 'Generators', price: 285000, col2: '1 unit', stock: 6, sold: 22, st: ['In stock', 'ok'] },
      { name: 'Silent DG set 62.5 kVA', cat: 'Generators', price: 550000, col2: '1 unit', stock: 2, sold: 11, st: ['Low', 'warn'] },
      { name: 'DG set 125 kVA', cat: 'Generators', price: 980000, col2: '1 unit', stock: 0, sold: 5, st: ['Made to order', 'neu'] },
      { name: 'AMF control panel', cat: 'Panels', price: 48000, col2: '2 units', stock: 14, sold: 37, st: ['In stock', 'ok'] },
      { name: 'Annual maintenance (AMC)', cat: 'Service', price: 36000, col2: '1 year', stock: 99, sold: 64, st: ['Open', 'ok'] }
    ],
    msgs: { w1: '62.5 kVA ka delivery time kya hoga?', w2: 'Dispatch ho gaya? LR number bhejo', i1: 'Do you have dealers in Haryana?', m3: ['RFQ via IndiaMART — 62.5 kVA × 3', 'Please quote for 3 silent DG sets, 62.5 kVA, with installation. Delivery in Mohali.'] },
    sp: {
      sub: 'Orders on the floor, ready to ship, and dispatched with e-way bills', cols: ['Buyer', 'Order', 'Due', 'Transport'],
      kpis: [['In production', '9', 'Orders', 'neu', 'On the floor'], ['Delayed', '2', '3 days', 'bad', 'Tell buyers'], ['Ready', '4', 'Dispatch', 'warn', 'Need e-way bills'], ['On-time dispatch', '91%', '↑ 3%', 'ok', 'Last 90 days']],
      tabs: [['prod', 'In production'], ['ready', 'Ready'], ['sent', 'Dispatched']],
      chip: { prod: ['On schedule', 'ok'], ready: ['Ready', 'warn'], sent: ['Dispatched', 'ok'] },
      rows: [
        { t: 'prod', c: ['Balwant Motors', 'PO-2231 · 62.5 kVA × 2', '17 Dec', '—'], chip: ['Delayed 3 days', 'bad'], a: [['Tell buyer', null, 'Delay update sent with new date'], ['Mark ready', 'ready', 'Moved to ready for dispatch']] },
        { t: 'prod', c: ['Shiv Cold Storage', 'PO-2238 · panels × 4', '24 Dec', '—'], a: [['Mark ready', 'ready', 'Moved to ready for dispatch']] },
        { t: 'ready', c: ['Punjab Mills Ltd', 'PO-2229 · spares kit', 'Today', 'VRL Logistics'], a: [['E-way bill', null, 'E-way bill created'], ['Dispatch', 'sent', 'Dispatched · LR number sent on WhatsApp']] },
        { t: 'ready', c: ['Arora Dealers', 'PO-2234 · 15 kVA × 3', 'Tomorrow', 'Own truck'], a: [['E-way bill', null, 'E-way bill created'], ['Dispatch', 'sent', 'Dispatched · LR number sent on WhatsApp']] },
        { t: 'sent', c: ['GreenLeaf Hospital', 'PO-2210 · AMF panel', '12 Dec', 'Gati'], a: [['Ask feedback', null, 'Installation feedback requested']] }
      ]
    }
  };

  T.travel = {
    name: 'Travel & events', desc: 'Tour agents, wedding planners', why: 'Trip enquiries, itineraries and quotes, part-payments, travel documents',
    deals: 'Trip enquiries', one: 'Trip enquiry', items: 'Packages', ione: 'Package', cust: 'Travellers', hasOrders: false,
    special: { key: 'trips', label: 'Trips', icon: 'visit' },
    itemCols: ['From', 'Duration', 'Seats left', 'Status', 'Booked (90d)'],
    kpis: [['Bookings this month', '₹31.8L', '↑ 18%', 'ok', 'Winter season', 'reports'], ['Open enquiries', '46', '₹62L', 'neu', 'Waiting for quote', 'deals'], ['Departing this week', '6', 'Trips', 'neu', '28 travellers', 'trips'], ['Payments due', '₹7.4L', '9 trips', 'warn', 'Balance before travel', 'trips'], ['Documents pending', '5', 'Visa / IDs', 'bad', 'Chase today', 'trips'], ['Calls today', '38', '6 missed', 'bad', 'Peak season', 'today']],
    steps: [['trips', 'Collect ₹7.4L balance', '9 trips leaving soon', 'billing'], ['trips', '5 travellers missing documents', 'Visa and ID copies', 'mail'], ['deals', 'Send 8 itineraries', 'Enquiries waiting', 'web'], ['deals', '4 enquiries going cold', 'Quote sent, no reply', 'call']],
    insights: [['web', 'Enquiries that got an itinerary within 3 hours booked 2× more.', 'Open enquiries', 'deals'], ['billing', 'Trips leaving soon still have balance due. A reminder with a UPI link collects most of it.', 'Send reminders', 'trips'], ['ig', 'Kashmir reels brought 31 enquiries this week — run them as an ad.', 'Plan a campaign', 'campaigns']],
    leads: [
      { id: 't1', name: 'Sharma family (4)', what: 'Kashmir · 6N · Jan', src: 'ig', value: 168000, heat: 81, idle: 0, step: 'Send itinerary + hotel options', owner: 'Anjali' },
      { id: 't2', name: 'Gurjot & Harleen', what: 'Bali honeymoon · 7N', src: 'wa', value: 245000, heat: 72, idle: 1, step: 'Confirm flight dates', owner: 'You' },
      { id: 't3', name: 'Corporate · Max Pharma', what: 'Goa offsite · 40 people', src: 'mail', value: 960000, heat: 58, idle: 3, step: 'Revise quote — budget asked', owner: 'Ravi' },
      { id: 't4', name: 'Mehta wedding', what: 'Destination wedding, Udaipur', src: 'call', value: 1850000, heat: 49, idle: 5, step: 'Venue visit options', owner: 'You' },
      { id: 't5', name: 'Bawa friends (6)', what: 'Manali · 4N', src: 'ig', value: 72000, heat: 33, idle: 8, step: 'Send cheaper option', owner: 'Anjali' }
    ],
    catalog: [
      { name: 'Kashmir Paradise', cat: '6N · Srinagar, Gulmarg, Pahalgam', price: 38500, col2: '6 nights', stock: 8, sold: 96, st: ['Selling fast', 'warn'] },
      { name: 'Bali Honeymoon', cat: '7N · villa + transfers', price: 112000, col2: '7 nights', stock: 14, sold: 38, st: ['Open', 'ok'] },
      { name: 'Goa Corporate Offsite', cat: '3N · resort + events', price: 24000, col2: '3 nights', stock: 60, sold: 140, st: ['Open', 'ok'] },
      { name: 'Manali Snow Trip', cat: '4N · Volvo + hotel', price: 12000, col2: '4 nights', stock: 0, sold: 210, st: ['Sold out', 'bad'] }
    ],
    msgs: { w1: 'Kashmir 6 din ka package kitne ka hai 4 logo ke liye?', w2: 'Balance payment kal kar dunga, tickets bhej do', i1: 'Is the Bali package available for February?', m3: ['Offsite enquiry — 40 people', 'We are planning a 3-night offsite in Goa for 40 employees in February. Please share options.'] },
    sp: {
      sub: 'Trips leaving soon, balance payments and missing documents', cols: ['Traveller', 'Trip', 'Departs', 'Balance'],
      kpis: [['Departing', '6', 'This week', 'neu', '28 travellers'], ['Balance due', '₹7.4L', '9 trips', 'warn', 'Before travel'], ['Docs missing', '5', 'People', 'bad', 'Visa / ID'], ['Happy trips', '4.8★', '↑ 0.2', 'ok', 'Post-trip ratings']],
      tabs: [['soon', 'Departing soon'], ['due', 'Payment due'], ['docs', 'Documents'], ['done', 'Completed']],
      chip: { soon: ['All set', 'ok'], due: ['Balance due', 'warn'], docs: ['Docs missing', 'bad'], done: ['Completed', 'ok'] },
      rows: [
        { t: 'due', c: ['Sharma family (4)', 'Kashmir Paradise', '6 Jan', '₹84,000'], a: [['Payment link', null, 'UPI payment link sent'], ['Mark paid', 'soon', 'Payment recorded · vouchers sent']] },
        { t: 'due', c: ['Gurjot & Harleen', 'Bali Honeymoon', '12 Jan', '₹1,20,000'], a: [['Payment link', null, 'UPI payment link sent'], ['Mark paid', 'soon', 'Payment recorded · vouchers sent']] },
        { t: 'docs', c: ['Rahul Bawa', 'Bali Honeymoon', '12 Jan', 'Passport copy'], a: [['Ask on WhatsApp', null, 'Document request sent'], ['Received', 'soon', 'Documents marked received']] },
        { t: 'docs', c: ['Neha Bedi', 'Dubai 5N', '28 Dec', 'Visa photo'], a: [['Ask on WhatsApp', null, 'Document request sent'], ['Received', 'soon', 'Documents marked received']] },
        { t: 'soon', c: ['Kapoor family (5)', 'Goa 3N', '24 Dec', 'Paid'], a: [['Send itinerary', null, 'Day-wise itinerary sent'], ['Completed', 'done', 'Marked completed · review request sent']] },
        { t: 'done', c: ['Verma couple', 'Manali Snow Trip', '14 Dec', 'Paid'], a: [['Ask review', null, 'Review request sent']] }
      ]
    }
  };

  return T;
})();
