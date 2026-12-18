// Shared by the Pricing FAQ and the homepage's short list
export const FAQ: [string, string][] = [
  [
    'Can I keep my WhatsApp number?',
    'Yes. Your number keeps working in the WhatsApp Business app on your phone, and what you send from the phone shows in Raabta too.',
  ],
  [
    'What happens when the free trial ends?',
    'Nothing is deleted. Sending simply pauses until you pick a plan, and incoming messages are kept.',
  ],
  [
    'Do I need a card to start?',
    'No. The 14-day trial gives you everything in Growth, with 50 AI replies, up to 500 contacts and 2 team logins, and no card.',
  ],
  [
    'How do I pay for messages?',
    'Pay Meta your way: with your own card, or through a Raabta wallet we manage for you. Messages are charged when sent and refunded automatically if WhatsApp can’t deliver them.',
  ],
  [
    'Is this the official WhatsApp API?',
    'Yes. Raabta runs on the official WhatsApp Business API, and messages only go to people who opted in.',
  ],
  [
    'Can I change plans or cancel?',
    'Yes, any time. There’s no notice period and no cancellation fee. Yearly plans cost ten months and include free done-for-you setup.',
  ],
]


// Australian site: same questions, with the ones Australian businesses ask first.
// CONFIRM the GST answer once the billing setup for Australia is settled.
export const FAQ_AU: [string, string][] = [
  FAQ[0],
  FAQ[1],
  FAQ[2],
  [
    'Do my customers need WhatsApp?',
    'Yes. Raabta works with customers who already message you on WhatsApp, and Instagram on Growth and Pro. It doesn’t send SMS, so it suits businesses whose customers already chat on WhatsApp.',
  ],
  [
    'Does it follow Australia’s spam rules?',
    'Campaigns only go to people who opted in, consent is recorded on every contact, every promotion says how to unsubscribe, and STOP removes someone from every list straight away. These are the basics the Spam Act 2003 asks for. You stay responsible for how you collect consent.',
  ],
  [
    'Are prices in Australian dollars?',
    'Yes. Plans and message rates on the Australian site are in AUD and shown as the total you pay, GST included.',
  ],
  FAQ[3],
  FAQ[4],
  FAQ[5],
]

export const faqFor = (r: { id: string }) => (r.id === 'au' ? FAQ_AU : FAQ)
