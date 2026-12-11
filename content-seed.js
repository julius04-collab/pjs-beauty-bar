/* Starter Customer Care text. Shown on /help until the owner saves her own version in /admin.
   Writing rules (same in the admin): a blank line starts a new paragraph, a line starting with "- " is a
   bullet point, a line starting with "## " is a small heading, and **text** is bold. */
window.PJS_CONTENT_SEED = {
  sections: [
    {
      id: 'how-to-order',
      title: 'How to Order',
      summary: 'Ordering takes a few taps and happens on WhatsApp.',
      body: `Every order is placed directly with us on WhatsApp, so you can ask questions and confirm details before you pay.

## Step by step
- Browse the collections and tap **Order** on the item you want. WhatsApp opens with the product name already in the message.
- Tell us the size, colour and quantity you'd like, and where it should be delivered.
- We'll confirm availability, the total price and the delivery fee.
- Make your payment and send us the receipt.
- We pack your order and send it on its way.

Want more than one item? Add them all in the same WhatsApp chat and we'll put them together in one order.`
    },
    {
      id: 'payment',
      title: 'Payment Information',
      summary: 'How and when to pay for your order.',
      body: `We confirm your order total on WhatsApp before you make any payment.

## How to pay
- Bank transfer is our main payment method.
- Our account details are shared in the chat once your order is confirmed.
- Please send a screenshot or photo of your payment receipt so we can confirm it quickly.

## Good to know
- Your order is processed once payment is confirmed.
- Only pay into the account details we send you in our official WhatsApp chat.`
    },
    {
      id: 'delivery',
      title: 'Delivery & Shipping',
      summary: 'Where we deliver, how long it takes and what it costs.',
      body: `We'll confirm the delivery fee and expected delivery time for your location before you pay.

## Delivery fees
Delivery fees depend on your location and the size of your order. The exact amount is added to your order total on WhatsApp.

## Delivery times
Orders are sent out after payment is confirmed. Delivery time depends on your location and the delivery option you choose.

## Tracking your order
Once your order is on its way, we'll send you an update on WhatsApp. If anything changes, we'll let you know right away.`
    },
    {
      id: 'returns',
      title: 'Returns, Exchanges & Refunds',
      summary: 'What to do if something isn’t right with your order.',
      body: `We want you to love what you ordered. If there's a problem, message us on WhatsApp as soon as you receive your order.

## Faulty or wrong items
If an item arrives damaged, faulty or different from what you ordered, send us a photo on WhatsApp and we'll arrange an exchange or a solution.

## Hygiene items
For hygiene reasons, intimates (bras, panties, lingerie, boxers) and waist beads can only be exchanged if they're faulty or not what you ordered.

## Exchanges
Items for exchange must be unused, unworn and in their original packaging.

## Refunds
Where a refund is agreed, we'll confirm the amount and timing with you on WhatsApp.`
    },
    {
      id: 'size-guide',
      title: 'Size & Product Guide',
      summary: 'Find your size for intimates, lounge wear and waist beads.',
      body: `Not sure about your size? Message us on WhatsApp with your usual size and we'll help you choose.

## Bras
- **Band size:** measure snugly around your ribcage, just under your bust.
- **Cup size:** measure loosely around the fullest part of your bust.
- Send us both measurements and we'll recommend the right size.

## Panties, shorts & boxers
Measure around your waist and hips. Sizes for each style are listed with the product or confirmed on WhatsApp.

## Pyjamas & lounge sets
Lounge pieces are made for a relaxed fit. If you're between sizes, we usually suggest the larger one.

## Waist beads
Measure around the part of your waist or hips where you want the beads to sit, and send us the measurement. Custom name and message beads are made to order.`
    },
    {
      id: 'product-care',
      title: 'Product Care',
      summary: 'Keep your favourite pieces looking beautiful for longer.',
      body: `## Jewellery (earrings, bangles, rings)
- Put jewellery on after perfume, body cream and hair products.
- Take it off before bathing, swimming or exercising.
- Wipe gently with a soft dry cloth and store pieces separately so they don't scratch.

## Waist beads
- Remove before swimming in chlorinated or sea water.
- Avoid pulling or stretching the string.
- Store flat or loosely coiled.

## Intimates & lounge wear
- Hand wash or use a gentle cycle in cool water.
- Use mild detergent and avoid bleach.
- Dry in the shade, and avoid wringing lace or delicate fabrics.

## Fragrance
- Keep bottles tightly closed, away from direct sunlight and heat.
- Apply perfume oils to pulse points (wrists, neck, behind the ears) for a longer-lasting scent.`
    },
    {
      id: 'faq',
      title: 'Frequently Asked Questions',
      summary: 'Quick answers to the questions we get most.',
      body: `Can't find your answer here? Message us on WhatsApp and we'll be happy to help.`
    },
    {
      id: 'contact',
      title: 'Contact Us',
      summary: 'Reach us on WhatsApp, Instagram or email.',
      body: `The fastest way to reach us is on WhatsApp. We reply to messages as quickly as we can.`
    }
  ],
  faq: [
    { q: 'How do I place an order?', a: 'Tap Order on any product and WhatsApp opens with the product name in the message. We confirm your order, total and delivery fee in the chat.' },
    { q: 'How do I pay?', a: 'We mainly accept bank transfer. Account details are sent in our WhatsApp chat once your order is confirmed.' },
    { q: 'How much is delivery?', a: 'It depends on your location. We confirm the exact delivery fee before you pay.' },
    { q: 'Can I see more photos or check a colour before ordering?', a: 'Yes. Ask us on WhatsApp and we can share more photos of the item and the colours in stock.' },
    { q: 'Do you make custom waist beads?', a: 'Yes. Custom name and message waist beads are made to order. Send us the wording, colours and your waist measurement on WhatsApp.' },
    { q: 'Can I return or exchange an item?', a: 'Faulty or wrong items can be exchanged. For hygiene reasons, intimates and waist beads can only be exchanged if faulty. See Returns, Exchanges & Refunds for details.' },
    { q: 'Do you have gift sets?', a: 'Yes. Tell us who the gift is for and your budget, and we\'ll put together a His & Hers gift set for you.' }
  ],
  contact: {
    whatsapp: '2348132581452',
    instagram: 'pjs_beauty_bar',
    email: '',
    hours: 'Monday to Saturday',
    location: ''
  }
};
