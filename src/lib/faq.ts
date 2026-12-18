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


// Australian site, in pilot mode: no self-serve trial or published AUD prices yet.
export const FAQ_AU: [string, string][] = [
  [
    'Can I keep my WhatsApp number?',
    'In most cases, yes. Raabta can connect a number you already use in the WhatsApp Business app, and it keeps working on your phone. Some numbers can’t be connected; we check yours on your call before anything is set up.',
  ],
  [
    'How does the Australian pilot work?',
    'We’re starting with a small group of Australian businesses. Book a call, we look at your WhatsApp number and what you need, agree your plan and AUD pricing in writing, and then set Raabta up with you.',
  ],
  [
    'Do my customers need WhatsApp?',
    'Yes. Raabta works with customers who already message you on WhatsApp, and Instagram on Growth and Pro. It doesn’t send SMS, so it suits businesses whose customers already chat on WhatsApp.',
  ],
  [
    'What will it cost?',
    'The plans are the same as everywhere: Starter, Growth and Pro. During the pilot, your price in AUD and any setup are agreed with you before you pay anything. WhatsApp messages cost Meta’s own Australian rate, plus 15% when you pay through the Raabta wallet.',
  ],
  [
    'Does it help with Australia’s spam rules?',
    'It’s built to: campaigns go to people who opted in, consent is recorded on every contact, every promotion says how to unsubscribe, and STOP takes someone off every list. You stay responsible for how you collect consent and what you send.',
  ],
  FAQ[4],
]

export const faqFor = (r: { id: string }) => (r.id === 'au' ? FAQ_AU : FAQ)
