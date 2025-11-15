import express from 'express';
import stripe from '../utils/stripeHelper.js';
import bodyParser from 'body-parser';
const router = express.Router();

router.post('/create-session', async (req,res)=>{
  const { amount } = req.body;
  const session = await stripe.checkout.sessions.create({ payment_method_types:['card'], line_items:[{ price_data:{ currency:'usd', product_data:{ name:'Buy credits' }, unit_amount: amount }, quantity:1 }], mode:'payment', success_url: process.env.FRONTEND_ORIGIN + '/dashboard?success=1', cancel_url: process.env.FRONTEND_ORIGIN + '/dashboard?canceled=1' });
  res.json({ id: session.id, url: session.url });
});

// webhook endpoint
router.post('/webhook', bodyParser.raw({ type: 'application/json' }), (req,res)=>{
  const sig = req.headers['stripe-signature'];
  let event;
  try{ event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET); }
  catch(err){ return res.status(400).send(`Webhook Error: ${err.message}`); }
  // handle event types
  if(event.type === 'checkout.session.completed'){
    const session = event.data.object;
    // fulfill purchase (award credits) - TODO: implement
  }
  res.json({ received: true });
});

export default router;
