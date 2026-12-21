/* Sample data for the Cliently demo. Every name and number here is made up. */
window.DEMO = (() => {
  const P = {
    pink: 'background:#2A1E26;color:#F9A8D4', blue: 'background:#1E2430;color:#93C5FD',
    green: 'background:#1E2A22;color:#86EFAC', gold: 'background:#2A2418;color:#FCD34D',
    violet: 'background:#241E30;color:#C4B5FD', teal: 'background:#16282A;color:#5EEAD4'
  };

  const customers = [
    { id: 'c1', name: 'Aman Traders', ini: 'AT', city: 'Ludhiana', phone: '+91 98XXX XX117', ch: 'wa', orders: 6, spent: 96400, last: 1, av: P.green, tags: ['Wholesale', 'GST billing'], note: 'Buys in bulk before every festival season. Wants 30-day credit.' },
    { id: 'c2', name: 'Simran Kaur', ini: 'SK', city: 'Jalandhar', phone: '+91 98XXX XX231', ch: 'wa', orders: 14, spent: 28640, last: 0, av: P.pink, tags: ['VIP', 'Size M'], note: 'Loves black colourways. Always asks for early access.' },
    { id: 'c3', name: 'Rohit Mehta', ini: 'RM', city: 'Amritsar', phone: '+91 99XXX XX804', ch: 'call', orders: 11, spent: 21350, last: 0, av: P.blue, tags: ['Prefers calls'], note: 'Calls before ordering. Prefers prepaid.' },
    { id: 'c4', name: 'Priya Sharma', ini: 'PS', city: 'Chandigarh', phone: '+91 97XXX XX419', ch: 'ig', orders: 9, spent: 17980, last: 3, av: P.gold, tags: ['Influencer'], note: '12k followers. Tags the store in reels.' },
    { id: 'c5', name: 'Vikram Rao', ini: 'VR', city: 'Delhi', phone: '+91 98XXX XX662', ch: 'web', orders: 7, spent: 15240, last: 18, av: P.violet, tags: ['Corporate'], note: 'Orders team jackets for his office.' },
    { id: 'c6', name: 'Meera K', ini: 'MK', city: 'Mohali', phone: '+91 96XXX XX305', ch: 'ig', orders: 8, spent: 12860, last: 6, av: P.pink, tags: [], note: '' },
    { id: 'c7', name: 'Neha Arora', ini: 'NA', city: 'Phagwara', phone: '+91 97XXX XX562', ch: 'wa', orders: 6, spent: 10420, last: 0, av: P.gold, tags: ['Reviews'], note: 'Left 3 five-star reviews.' },
    { id: 'c8', name: 'Kunal Shah', ini: 'KS', city: 'Pune', phone: '+91 98XXX XX770', ch: 'web', orders: 5, spent: 8990, last: 64, av: P.blue, tags: ['Returned once'], note: 'Returned a hoodie for size. Used to order monthly.' },
    { id: 'c9', name: 'Gurpreet Singh', ini: 'GS', city: 'Jalandhar', phone: '+91 99XXX XX148', ch: 'wa', orders: 4, spent: 22100, last: 41, av: P.teal, tags: ['Gym owner'], note: 'Buys gym merch for members.' },
    { id: 'c10', name: 'Ritu Gill', ini: 'RG', city: 'Kapurthala', phone: '+91 97XXX XX903', ch: 'ig', orders: 3, spent: 4197, last: 95, av: P.violet, tags: [], note: '' },
    { id: 'c11', name: 'Harsh Vardhan', ini: 'HV', city: 'Ambala', phone: '+91 96XXX XX551', ch: 'ig', orders: 1, spent: 2998, last: 0, av: P.violet, tags: ['First order'], note: '' },
    { id: 'c12', name: 'Pooja Bansal', ini: 'PB', city: 'Ludhiana', phone: '+91 98XXX XX286', ch: 'call', orders: 1, spent: 1299, last: 3, av: P.gold, tags: ['Corporate gifting'], note: 'May place a 200-piece gifting order.' },
    { id: 'c13', name: 'Arjun Malhotra', ini: 'AM', city: 'Hoshiarpur', phone: '+91 97XXX XX034', ch: 'web', orders: 2, spent: 3598, last: 130, av: P.blue, tags: [], note: '' },
    { id: 'c14', name: 'Sana Qureshi', ini: 'SQ', city: 'Jammu', phone: '+91 99XXX XX612', ch: 'wa', orders: 3, spent: 5697, last: 33, av: P.teal, tags: [], note: '' }
  ];

  const convos = [
    { id: 'w1', ch: 'wa', cust: 'c2', time: '2m', unread: 2, owner: 'You', msgs: [{ them: 1, text: 'Hi! Oversized hoodie size M mein available hai?', time: '9:41 AM' }, { them: 1, text: 'Black colour chahiye', time: '9:42 AM' }] },
    { id: 'w2', ch: 'wa', cust: 'c3', time: '14m', unread: 1, owner: 'Ravi', msgs: [{ text: 'Your order #4821 has been shipped.', time: '8:10 AM' }, { them: 1, text: 'Kab tak deliver hoga? Tracking link bhej do', time: '9:29 AM' }] },
    { id: 'w3', ch: 'wa', cust: 'c1', time: '1h', unread: 0, owner: 'You', msgs: [{ them: 1, text: 'Bulk order ke liye rate list bhejo, 150 pcs', time: '8:35 AM' }, { text: 'Sure, sending it in 10 minutes.', time: '8:40 AM' }] },
    { id: 'w4', ch: 'wa', cust: 'c7', time: '3h', unread: 0, owner: 'Anjali', msgs: [{ them: 1, text: 'Received the parcel, quality is great!', time: '6:52 AM' }] },
    { id: 'i1', ch: 'ig', cust: 'c4', time: '5m', unread: 1, owner: 'Anjali', msgs: [{ them: 1, text: 'Is the black tee back in stock?', time: '9:36 AM' }] },
    { id: 'i2', ch: 'ig', cust: 'c11', time: '22m', unread: 1, owner: 'Unassigned', msgs: [{ them: 1, text: 'Cargo pants ka price kya hai?', time: '9:19 AM' }] },
    { id: 'i3', ch: 'ig', cust: null, name: 'Urban Kicks', ini: 'UK', handle: '@urban.kicks.co', av: P.green, time: '2h', unread: 0, owner: 'You', msgs: [{ them: 1, text: 'Hey! Interested in a collab this month?', time: '7:48 AM' }] },
    { id: 'i4', ch: 'ig', cust: 'c6', time: '5h', unread: 0, owner: 'Anjali', msgs: [{ text: 'Thanks for the tag!', time: '4:30 AM' }, { them: 1, text: 'Loved the tote bag', time: '4:41 AM' }] },
    { id: 'm1', ch: 'mail', cust: null, name: 'Shiprocket', ini: 'SR', handle: 'noreply@shiprocket.in', av: P.blue, subject: 'Pickup scheduled for 3 orders', time: '9:12 AM', unread: 1, owner: 'Ravi', msgs: [{ them: 1, text: 'A pickup has been scheduled for today between 2 and 5 PM for 3 orders. Please keep the packages ready with labels.', time: '9:12 AM' }] },
    { id: 'm2', ch: 'mail', cust: null, name: 'Razorpay', ini: 'RP', handle: 'settlements@razorpay.com', av: P.blue, subject: 'Settlement of ₹1,42,380 processed', time: '8:40 AM', unread: 1, owner: 'You', msgs: [{ them: 1, text: 'Your settlement of ₹1,42,380 has been processed to your registered bank account.', time: '8:40 AM' }] },
    { id: 'm3', ch: 'mail', cust: null, name: 'Ankit Jain', ini: 'AJ', handle: 'ankit@jainstores.in', av: P.gold, subject: 'Wholesale enquiry — 200 pcs', time: 'Yesterday', unread: 0, owner: 'You', msgs: [{ them: 1, text: 'Hello, we run 3 stores in Ludhiana and want 200 pcs of your hoodies. Please share wholesale pricing and delivery time.', time: 'Yesterday' }] },
    { id: 'm4', ch: 'mail', cust: null, name: 'Delhivery', ini: 'DL', handle: 'returns@delhivery.com', av: P.violet, subject: 'Return received: order #4790', time: 'Yesterday', unread: 0, owner: 'Ravi', msgs: [{ them: 1, text: 'The return for order #4790 has reached your warehouse.', time: 'Yesterday' }] }
  ];

  // Enquiries (deals). heat = chance to buy, 0-100. idle = days since last touch.
  const deals = [
    { id: 'd1', name: 'Ankit Jain', what: '200 hoodies for 3 stores', src: 'mail', value: 140000, heat: 82, idle: 0, step: 'Send wholesale price list', owner: 'You', stage: 'Price asked' },
    { id: 'd2', name: 'Aman Traders', what: '150 pcs festive restock', src: 'wa', value: 105000, heat: 74, idle: 1, step: 'Follow up on rate list', owner: 'You', stage: 'Quote sent' },
    { id: 'd3', name: 'Pooja Bansal', what: 'Corporate gifting, 200 pcs', src: 'call', value: 42000, heat: 61, idle: 2, step: 'Share sample photos', owner: 'Ravi', stage: 'Wants discount' },
    { id: 'd4', name: 'Gurpreet Singh', what: 'Gym merch, 120 pcs', src: 'wa', value: 60000, heat: 48, idle: 6, step: 'WhatsApp — no reply in 6 days', owner: 'Anjali', stage: 'Quote sent' },
    { id: 'd5', name: 'Urban Kicks', what: 'Collab + reel shoot', src: 'ig', value: 25000, heat: 55, idle: 1, step: 'Send collab terms', owner: 'You', stage: 'Talking' },
    { id: 'd6', name: 'Rahul Gupta', what: 'Custom printed tees', src: 'call', value: 8000, heat: 28, idle: 9, step: 'Ask for design file', owner: 'Ravi', stage: 'New' },
    { id: 'd7', name: 'Sneha Kapoor', what: 'Bridal party gift sets', src: 'ig', value: 6500, heat: 35, idle: 4, step: 'Send catalogue on Instagram', owner: 'Anjali', stage: 'New' },
    { id: 'd8', name: 'Harsh Vardhan', what: 'Cargo pants × 2', src: 'ig', value: 2998, heat: 90, idle: 0, step: 'Send payment link', owner: 'Anjali', stage: 'Ready to pay' }
  ];

  const tasks = [
    { id: 't1', title: 'Call Gurpreet Singh about gym merch quote', type: 'call', cust: 'c9', due: 'overdue', when: 'Yesterday', done: false },
    { id: 't2', title: 'Confirm 3 COD orders on WhatsApp', type: 'wa', cust: null, due: 'today', when: '10:30 AM', done: false },
    { id: 't3', title: 'Send wholesale price list to Ankit Jain', type: 'mail', cust: null, due: 'today', when: '11:00 AM', done: false },
    { id: 't4', title: 'Reply to Priya Sharma — black tee restock', type: 'ig', cust: 'c4', due: 'today', when: '12:00 PM', done: false },
    { id: 't5', title: 'Win-back offer for Kunal Shah (64 days quiet)', type: 'wa', cust: 'c8', due: 'today', when: '3:00 PM', done: false },
    { id: 't6', title: 'Pack 3 orders before the Shiprocket pickup', type: 'task', cust: null, due: 'today', when: '2:00 PM', done: true },
    { id: 't7', title: 'Share sample photos with Pooja Bansal', type: 'wa', cust: 'c12', due: 'tomorrow', when: '11:00 AM', done: false },
    { id: 't8', title: 'Visit Aman Traders shop, Ludhiana', type: 'visit', cust: 'c1', due: 'week', when: 'Thu', done: false }
  ];

  const products = [
    { name: 'Oversized Hoodie — Black', sku: 'HD-BLK', cat: 'Hoodies', size: 'S–XXL', price: 1799, cost: 820, stock: 42, sold: 186 },
    { name: 'Classic Cotton Tee — White', sku: 'TS-WHT', cat: 'T-shirts', price: 699, cost: 260, stock: 128, sold: 342 },
    { name: 'Cargo Pants — Olive', sku: 'CP-OLV', cat: 'Bottoms', price: 1499, cost: 640, stock: 9, sold: 97 },
    { name: 'Classic Cotton Tee — Black', sku: 'TS-BLK', cat: 'T-shirts', price: 699, cost: 260, stock: 0, sold: 288 },
    { name: 'Winter Sweatshirt — Grey', sku: 'SW-GRY', cat: 'Sweatshirts', price: 1299, cost: 560, stock: 64, sold: 154 },
    { name: 'Canvas Tote Bag', sku: 'TB-NAT', cat: 'Accessories', price: 499, cost: 150, stock: 211, sold: 76 },
    { name: 'Denim Jacket — Indigo', sku: 'DJ-IND', cat: 'Jackets', price: 2499, cost: 1150, stock: 12, sold: 41 },
    { name: 'Joggers — Charcoal', sku: 'JG-CHR', cat: 'Bottoms', price: 1199, cost: 480, stock: 58, sold: 133 }
  ];

  // status: confirm (COD to confirm), packing, shipped, delivered, rto, returned
  const orders = [
    { id: '#4841', cust: 'c11', items: 'Cargo Pants × 2', amt: 2998, pay: 'COD', courier: '—', date: 'Today', status: 'confirm' },
    { id: '#4840', cust: 'c3', items: 'Joggers × 1', amt: 1199, pay: 'COD', courier: '—', date: 'Today', status: 'confirm' },
    { id: '#4839', cust: 'c7', items: 'Cotton Tee × 3', amt: 2097, pay: 'COD', courier: '—', date: 'Today', status: 'confirm' },
    { id: '#4836', cust: 'c2', items: 'Oversized Hoodie × 1', amt: 1799, pay: 'Prepaid', courier: '—', date: 'Today', status: 'packing' },
    { id: '#4833', cust: 'c1', items: 'Cotton Tee × 20', amt: 13980, pay: 'Prepaid', courier: '—', date: 'Yesterday', status: 'packing' },
    { id: '#4831', cust: 'c12', items: 'Winter Sweatshirt × 1', amt: 1299, pay: 'COD', courier: '—', date: '17 Dec', status: 'packing' },
    { id: '#4821', cust: 'c3', items: 'Cotton Tee × 3', amt: 2097, pay: 'Prepaid', courier: 'Xpressbees', date: '18 Dec', status: 'shipped', awb: 'XB1402998312' },
    { id: '#4818', cust: 'c6', items: 'Canvas Tote × 2', amt: 998, pay: 'Prepaid', courier: 'Delhivery', date: '14 Dec', status: 'shipped', awb: 'DL7730214455' },
    { id: '#4815', cust: 'c5', items: 'Denim Jacket × 1', amt: 2499, pay: 'Prepaid', courier: 'Bluedart', date: '2 Dec', status: 'delivered' },
    { id: '#4809', cust: 'c7', items: 'Joggers × 2', amt: 2398, pay: 'COD', courier: 'Delhivery', date: '16 Dec', status: 'delivered' },
    { id: '#4802', cust: 'c9', items: 'Cotton Tee × 12', amt: 8388, pay: 'Prepaid', courier: 'Bluedart', date: '9 Nov', status: 'delivered' },
    { id: '#4798', cust: 'c10', items: 'Cargo Pants × 1', amt: 1499, pay: 'COD', courier: 'Ecom Express', date: '17 Sep', status: 'rto' },
    { id: '#4794', cust: 'c13', items: 'Hoodie × 1', amt: 1799, pay: 'COD', courier: 'Xpressbees', date: '12 Aug', status: 'rto' },
    { id: '#4790', cust: 'c8', items: 'Oversized Hoodie × 1 · size issue', amt: 1799, pay: 'Prepaid', courier: 'Delhivery', date: '17 Oct', status: 'returned' }
  ];

  const invoices = [
    { id: 'INV-26-0148', cust: 'c1', amt: 96400, date: '13 Dec', due: '12 Jan', status: 'due' },
    { id: 'INV-26-0147', cust: 'c9', amt: 8388, date: '15 Dec', due: '15 Dec', status: 'paid' },
    { id: 'INV-26-0146', cust: 'c5', amt: 2499, date: '17 Dec', due: '17 Dec', status: 'paid' },
    { id: 'INV-26-0144', cust: 'c12', amt: 42000, date: '10 Dec', due: '17 Dec', status: 'overdue', quote: true },
    { id: 'INV-26-0141', cust: 'c3', amt: 2097, date: '18 Dec', due: '18 Dec', status: 'paid' },
    { id: 'QT-26-0032', cust: 'c1', amt: 105000, date: '19 Dec', due: '26 Dec', status: 'quote', quote: true }
  ];

  const campaigns = [
    { name: 'Winter drop — early access', seg: 'Best buyers', ch: 'wa', sent: 214, read: 91, replies: 38, revenue: 86400, status: 'Sent', when: '18 Dec' },
    { name: 'We miss you — 15% off', seg: 'Slipping away', ch: 'wa', sent: 162, read: 84, replies: 21, revenue: 31200, status: 'Sent', when: '12 Dec' },
    { name: 'Cart left behind', seg: 'Abandoned carts', ch: 'wa', sent: 96, read: 88, replies: 17, revenue: 24600, status: 'Always on', when: 'Auto' },
    { name: 'New Year sale teaser', seg: 'Everyone', ch: 'ig', sent: 0, read: 0, replies: 0, revenue: 0, status: 'Scheduled', when: '28 Dec, 7 PM' }
  ];

  const automations = [
    { id: 'a1', name: 'Confirm every COD order on WhatsApp', desc: 'Customer taps Confirm or Cancel before you ship. Unconfirmed orders are held.', on: true, runs: 412, tag: 'Fewer returned parcels' },
    { id: 'a2', name: 'Abandoned cart reminder', desc: 'WhatsApp message with the cart link 1 hour after someone leaves checkout.', on: true, runs: 96, tag: 'Recovers sales' },
    { id: 'a3', name: 'Order updates', desc: 'Placed, shipped, out for delivery and delivered messages, sent by themselves.', on: true, runs: 1180, tag: 'Fewer "where is my order" chats' },
    { id: 'a4', name: 'No reply in 2 days → follow-up task', desc: 'If an enquiry goes quiet, a task lands in Today for its owner.', on: true, runs: 57, tag: 'No enquiry forgotten' },
    { id: 'a5', name: 'Win back quiet customers', desc: 'When a regular buyer goes 45 days without ordering, send a personal offer.', on: false, runs: 0, tag: 'Retention' },
    { id: 'a6', name: 'Ask for a review after delivery', desc: '3 days after delivery, ask for a rating with one tap.', on: false, runs: 0, tag: 'More reviews' },
    { id: 'a7', name: 'Birthday wish with a coupon', desc: 'Sends on the morning of the customer\'s birthday.', on: false, runs: 0, tag: 'Delight' },
    { id: 'a8', name: 'New chat → assign to a free teammate', desc: 'Spreads new chats evenly across the team by workload.', on: true, runs: 233, tag: 'Fast replies' },
    { id: 'a9', name: 'Offer prepaid to COD buyers', desc: 'Right after a COD order, a WhatsApp with a UPI link and a small discount. Prepaid parcels come back far less often.', on: false, runs: 0, tag: 'Fewer returned parcels' }
  ];

  const team = [
    { name: 'You', ini: 'SO', role: 'Owner', revenue: 482000, target: 600000, chats: 212, calls: 64, won: 31, streak: 12, av: 'background:#27272A;color:#FAFAFA' },
    { name: 'Anjali', ini: 'AN', role: 'Sales', revenue: 398000, target: 450000, chats: 341, calls: 22, won: 44, streak: 19, av: P.pink },
    { name: 'Ravi', ini: 'RV', role: 'Sales + dispatch', revenue: 287000, target: 400000, chats: 188, calls: 97, won: 26, streak: 5, av: P.blue },
    { name: 'Karan', ini: 'KR', role: 'Support', revenue: 96000, target: 150000, chats: 402, calls: 41, won: 9, streak: 3, av: P.teal }
  ];

  const notifications = [
    { t: '3 COD orders waiting for confirmation', s: '2m', go: 'orders' },
    { t: 'Priya Sharma replied on Instagram', s: '5m', go: 'inbox' },
    { t: 'Cargo Pants — Olive is low on stock (9 left)', s: '1h', go: 'products' },
    { t: 'Gurpreet Singh enquiry going cold — 6 days quiet', s: '3h', go: 'deals' },
    { t: 'Invoice INV-26-0144 is overdue', s: '1d', go: 'billing' }
  ];

  const base = [42, 38, 45, 51, 47, 39, 44, 58, 62, 55, 49, 53, 60, 66, 61, 57, 52, 64, 71, 68, 63, 59, 72, 78, 74, 69, 81, 86, 79, 84];
  const rev = base.map((v, i) => v * 1000 + (i * 137) % 900);
  const prev = base.map((v, i) => Math.round((v * 0.86 + 4) * 1000 + (i * 211) % 700));

  return { P, customers, convos, deals, tasks, products, orders, invoices, campaigns, automations, team, notifications, rev, prev };
})();
