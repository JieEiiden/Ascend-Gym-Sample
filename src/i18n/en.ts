import { clubs, countries } from '../data/site';

// In FAQ items, the third value marks an answer as sample text to confirm before launch.
type Faq = { title: string; items: [string, string, boolean][] };

export const en = {
  sample: 'sample',
  cta: { join: 'Become a member', trial: 'Try one day free', compare: 'Compare memberships', directions: 'Get directions', promise: 'No automatic renewal. Move up to All Club any time.', bonus: 'Join by the end of your free day and we add an extra week, free.' },
  nav: { membership: 'Membership', branches: 'Branches', location: 'Location', faq: 'FAQ', trial: 'Free trial', menu: 'Menu', close: 'Close', skip: 'Skip to content', lang: 'Bahasa Indonesia', langShort: 'ID', label: 'Main' },
  meta: {
    home: ['Ascend Fitness Pamulang', 'Train, swim and recover at Ascend Fitness Pamulang. Your first day is free.'],
    membership: ['Membership', 'Regular membership for Pamulang, or All Club for every Ascend Fitness branch.'],
    trial: ['Free one-day trial', 'Spend a day at Ascend Fitness Pamulang for free.'],
    register: ['Become a member', 'Join Ascend Fitness Pamulang online.'],
    payment: ['Payment', 'Pay for your Ascend Fitness membership.'],
    branches: ['Branches', 'Ascend Fitness branches and which membership opens each one.'],
    location: ['Location and hours', 'Find Ascend Fitness in Pamulang, Tangerang Selatan.'],
    faq: ['FAQ and house rules', 'Answers about membership, the pool, classes and house rules.'],
    privacy: ['Privacy', 'How Ascend Fitness handles your personal data.'],
    terms: ['Terms', 'Membership terms at Ascend Fitness.'],
  },
  hero: {
    title: 'Your first day is our gift',
    text: `Welcome to Ascend Fitness. We have ${clubs} clubs in ${countries} countries, and we would love to start with you in Pamulang.`,
    alt: 'Man curling a barbell in the weight room',
  },
  climb: {
    title: 'Come in and start climbing',
    text: 'Warm timber, soft light and a room for every mood. You will feel looked after before you have lifted a thing.',
    drawing: 'Building floors', back: 'Back to the building',
    rooms: { desk: 'Front desk', lockers: 'Locker rooms', sauna: 'Sauna', pool: 'Pool', court: 'Half court', cardio: 'Cardio', studio: 'Class studio', weights: 'Weight room', dumbbells: 'Dumbbells' },
    stops: {
      desk: {
        title: 'A proper welcome',
        text: 'We take care of the details from the moment you arrive. All you have to think about is how you want to feel when you leave.',
      },
      ground: {
        level: 'Ground floor', title: 'Put the day in a locker',
        text: 'Change out of work and into your own time. After training, let the heat ease tired muscles and quiet your mind before you head home.',
        alt: ['Dark wood lockers around a leather bench', 'Timber sauna with heated stones'],
      },
      pool: {
        level: 'Outside', title: 'Swim in the open air',
        text: 'Swim long, easy laps, then do nothing at all for a while. Stay for the sunset.',
        alt: ['Outdoor pool at sunset with loungers and umbrellas'],
      },
      court: {
        level: 'At the back', title: 'Play like nobody is counting',
        text: 'Some days you need a game more than a workout. Bring a friend and play, whatever the weather.',
        alt: ['Indoor half court with a basketball hoop'],
      },
      second: {
        level: '2nd floor', title: 'Find your rhythm in the light',
        text: 'Daylight filters through the trees and settles on warm timber, and the room moves to a steady, unhurried beat. Find your pace, listen to your breath, and let the green beyond the glass carry you through the final kilometre.',
        studio: { title: 'Thirteen classes to choose from', text: 'Every class is included in both memberships.' },
        classes: [
          { group: 'Combat', items: [['Muay Thai', 'Pads, kicks, knees and clinch, taught from the basics.'], ['Boxing', 'Footwork, combinations and bag work.']] },
          { group: 'Strength', items: [['Barbell strength', 'Squats, presses and pulls with a weight you choose.'], ['Kettlebells', 'Swings, carries and get-ups for strong hips and grip.'], ['HIIT', 'Short bursts of hard work with short rests between.'], ['Circuit', 'A loop of stations around the room, at your own pace.']] },
          { group: 'Cardio', items: [['Indoor cycling', 'Ride to the music, with hills and sprints.'], ['Dance cardio', 'Simple steps, loud music and plenty of sweat.'], ['Aqua fitness', 'Gentle on the joints, in the outdoor pool.']] },
          { group: 'Mind and body', items: [['Yoga', 'Flowing sequences for strength and calm.'], ['Pilates', 'Slow, controlled work for the core and posture.'], ['Mobility and stretch', 'Joint work and stretching to move more freely.'], ['Breathwork and meditation', 'Guided breathing and rest to end the week.']] },
        ],
        alt: ['Treadmills in front of tall windows under a slatted timber ceiling', 'Class studio with yoga mats, a mirror wall and a green wall outside'],
      },
      third: {
        level: '3rd floor', title: 'Where you get stronger',
        text: 'Nobody rushes you here. Take your time with every lift, add a little each week, and walk out standing taller.',
        alt: ['Weight room with rows of machines', 'Long rack of dumbbells', 'Machines by a tall window in the afternoon light'],
      },
    },
  },
  plans: {
    title: 'One club or all of them',
    text: 'Make Pamulang your own, or take your membership to every Ascend club around the world.',
    term: 'Membership length',
    terms: { 1: '1 month', 3: '3 months', 12: '12 months' },
    month: 'a month', paid: '{price} for {term}, paid once',
    regular: { name: 'Regular', line: 'For people who train at Pamulang.', items: ['Entry to Ascend Pamulang', 'Classes in the studio'], cta: 'Join with Regular' },
    all: { name: 'All Club', line: 'For people who train wherever they are.', items: ['Entry to every Ascend branch', 'Classes in the studio'], cta: 'Join with All Club' },
  },
  trial: {
    title: 'Your first day is free',
    text: `Come as our guest and see how good you feel by the end of the day. There is nothing to pay and no obligation to join, from a name trusted in ${countries} countries.`,
    alt: 'View through a doorway to a training room with "Push your limits" on the wall',
  },
  visit: { title: 'Find us in Pamulang', hours: 'Opening hours', weekdays: 'Monday to Friday', weekend: 'Saturday and Sunday', mapTitle: 'Map of Pamulang', address: 'Address', whatsapp: 'WhatsApp' },
  close: { title: 'Ready when you are', text: 'Registration takes three short steps.', alt: 'Treadmills in a timber room with trees outside the window' },
  membership: {
    title: 'Choose where you want to train',
    text: 'Pick a membership and how long you want it for. You can register and pay in one go.',
    compare: 'What each membership opens', yes: 'Included', no: 'Not included', feature: 'Access',
    rows: ['Ascend Pamulang', 'Every other Ascend branch', 'Cardio and weight floors', 'Class studio', 'Outdoor pool and sauna', 'Indoor half court'],
    alt: 'Woman training her back on a pulldown machine',
    nextTitle: 'Questions before you join?', next: 'The FAQ covers freezing, cancelling and bringing a guest.', nextLink: 'Read the FAQ',
  },
  trialPage: {
    title: 'Book your free day',
    text: 'Tell us when you are coming. One free day per person.',
    name: 'Full name', phone: 'WhatsApp number', date: 'Which day?', time: 'What time will you arrive?', pick: 'Choose a time',
    submit: 'Book my free day',
    passTitle: 'See you soon, {name}', pass: 'One-day trial pass', day: 'Day', arrive: 'Arriving', code: 'Pass code',
    passNote: 'Show this pass at the front desk.', demo: 'This is a sample website. No booking was made and your details were not saved.',
    after: 'Want to start without the trial?', again: 'Book a different day', already: 'Ready to join today?',
  },
  register: {
    title: 'Become a member', steps: ['Membership', 'Your details', 'Check and pay'],
    plan: 'Which membership?', start: 'When do you want to start?',
    name: 'Full name', phone: 'WhatsApp number', email: 'Email', next: 'Continue', back: 'Back', edit: 'Change',
    agree1: 'I agree to the ', agreeTerms: 'membership terms', agree2: ' and the ', agreePrivacy: 'privacy policy', pay: 'Continue to payment',
    total: 'Total', membership: 'Membership', length: 'Length', starts: 'Starts',
    unsure: 'Not sure yet?', bonus: 'Extra week', bonusValue: '7 days free', bonusNote: 'You booked a free day, so your extra week is included.',
  },
  sampleNote: {
    text: 'This is a sample website. Nothing you type is sent or saved, and it is gone when you close this tab. You can use made-up details.',
    noscript: 'This form needs JavaScript. Turn it on in your browser to try the demo.',
  },
  errors: {
    name: 'Enter your full name.', phone: 'Enter an Indonesian mobile number, such as 0812 3456 7890.', email: 'Enter an email address, such as name@email.com.',
    date: 'Choose a date from today up to 30 days ahead.', time: 'Choose a time. Times that have already passed today cannot be booked.', agree: 'Tick the box to agree before you pay.', method: 'Choose how you want to pay.',
  },
  payment: {
    title: 'Pay for your membership', demo: 'This is a sample website. No money will be taken, we never ask for a card number, and nothing you enter is saved.',
    how: 'How do you want to pay?', summary: 'Your order',
    methods: {
      qris: ['QRIS', 'Scan one code with your banking or e-wallet app.'],
      transfer: ['Bank transfer', 'Pay to a virtual account number from your bank app.'],
      ewallet: ['E-wallet', 'Confirm the payment in GoPay, OVO or DANA.'],
      card: ['Debit or credit card', 'Enter your card on the secure page of the payment provider.'],
    },
    pay: 'Pay {price} (demo)', back: 'Change my details',
    emptyTitle: 'Choose a membership first', empty: 'There is nothing to pay for yet. Registration takes three short steps.',
    doneTitle: 'Welcome to Ascend, {name}', done: 'Your membership starts on {date}. Show this receipt at the front desk on your first visit.',
    receipt: 'Receipt', order: 'Order number', method: 'Paid with', member: 'Member', print: 'Save or print receipt', home: 'Back to the home page',
    doneDemo: 'This is a sample receipt. No payment was made, no membership was created and your details were not saved.',
  },
  branchesPage: { title: 'Where you can train', text: 'A Regular membership opens Pamulang. All Club opens every branch on this list.', both: 'Regular and All Club', allOnly: 'All Club', here: 'See location and hours', want: 'Planning to use more than one branch?', wantText: 'All Club covers all of them with one membership.' },
  locationPage: {
    title: 'Ascend Fitness Pamulang', parking: 'Parking', parkingText: 'Car and motorbike parking on site.',
    first: 'Your first visit', firstText: 'Come in through the ground floor entrance. The front desk will check your membership and show you the locker rooms.',
  },
  faqPage: {
    title: 'FAQ and house rules', text: 'Ask the front desk if your question is not here.',
    groups: [
      { title: 'Membership', items: [
        ['What is the difference between Regular and All Club?', 'Regular opens the Pamulang branch. All Club opens Pamulang and every other Ascend Fitness branch.', false],
        ['Can I freeze my membership?', 'Yes. You can freeze a 3-month or 12-month membership once, for up to 30 days. Tell the front desk a week ahead.', true],
        ['How do I cancel?', 'Memberships do not renew by themselves. Yours ends on its last day unless you buy another term.', true],
        ['Can I move from Regular to All Club?', 'Yes, at any time. You pay the difference for the days you have left.', true],
        ['Can I bring a guest?', 'A guest who has not visited before can book a free day. After that, they need their own membership.', true],
      ] },
      { title: 'Training here', items: [
        ['Which classes do you run?', 'Thirteen: Muay Thai, boxing, barbell strength, kettlebells, HIIT, circuit, indoor cycling, dance cardio, aqua fitness, yoga, Pilates, mobility, and breathwork with meditation. Aqua fitness is in the pool; the rest are in the 2nd floor studio.', false],
        ['I have never used a gym. Can I join?', 'Yes. Ask the staff to show you how to set up any machine.', true],
        ['Is there a minimum age?', 'Members must be at least 15. Anyone under 18 needs a parent or guardian to sign at the front desk.', true],
      ] },
      { title: 'House rules', items: [
        ['What should I wear?', 'Wear closed training shoes on the gym floors and swimwear in the pool. Please shower before you swim.', true],
        ['Do I need a towel?', 'Yes, bring one and lay it on the bench while you use it. Wipe the equipment when you finish.', true],
        ['Can I film my training?', 'Yes, as long as other members are not in the shot. Filming is not allowed in the locker rooms or sauna.', true],
        ['Can I leave things in a locker overnight?', 'No. Lockers are emptied at closing time and items go to the front desk.', true],
      ] },
    ] as Faq[],
  },
  legal: {
    draft: 'Draft text. Have it checked by a lawyer before launch.',
    privacy: [
      ['What this website keeps', 'This version of the website is a demo. What you type in the forms stays in your browser tab and is deleted when you close it. Nothing is sent to Ascend Fitness.'],
      ['What we will ask for', 'To register you, we need your name, WhatsApp number and email address. We use them to set up your membership, send your receipt and contact you about your visits.'],
      ['Payments', 'A payment provider will handle card and bank details. Ascend Fitness will not see or store them.'],
      ['Your rights', "Under Indonesia's Personal Data Protection Law (Law No. 27 of 2022), you can ask to see, correct or delete your data. You can also withdraw your consent. Ask at the front desk."],
      ['The map', 'The map on our home and location pages comes from Google, which receives your IP address when it loads.'],
    ],
    terms: [
      ['Your membership', 'A membership belongs to one person and cannot be lent or shared. It starts on the date you choose and ends when the term is over.'],
      ['What it opens', 'Regular gives you access to Ascend Fitness Pamulang. All Club gives you access to every Ascend Fitness branch.'],
      ['Payment', 'You pay for the full term when you register. Memberships do not renew by themselves.'],
      ['The free trial', 'Each person can have one free day. Bring an ID card to the front desk. If you join by the end of that day, we add seven free days to your membership.'],
      ['Training safely', 'Tell the staff about any health condition that affects your training. Follow the house rules and the instructions of the staff.'],
    ],
  },
  footer: { visit: 'Visit', join: 'Join', help: 'Help', privacy: 'Privacy', terms: 'Terms', sample: 'This website is a sample by Jiemotion, a website business. The clubs, prices, offers, address and contact details are examples, and nothing you type here is saved.' },
  notFound: { title: 'This page does not exist', text: 'The link may be old or mistyped.', home: 'Go to the home page' },
};
export type Dict = typeof en;
