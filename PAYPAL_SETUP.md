# PayPal Integration Setup

This document explains your PayPal payment link integration.

## Overview

The system uses your PayPal payment link to charge customers and provide 30-minute access links to your ECU tools.

## IMPORTANT: Configure Return URL in PayPal

To complete the integration, you MUST set up the return URL in your PayPal payment link:

1. Go to [PayPal.com](https://www.paypal.com) and log in
2. Navigate to your payment link settings
3. Edit your payment link: https://www.paypal.com/ncp/payment/L9JKXH52ST6ZL
4. Set the **Return URL** to: `https://your-domain.com/?payment=complete`
   - Replace `your-domain.com` with your actual domain
   - Example: `https://ecu-access.netlify.app/?payment=complete`
5. Save the changes

Without this return URL, customers won't be redirected back to receive their access link after payment.

## Current Setup

Your PayPal payment link is integrated and ready. When customers click "Pay with PayPal":
1. They're redirected to PayPal to complete payment
2. After payment, PayPal redirects them back to your site
3. The system generates a unique access token
4. They receive their 30-minute access link immediately

## Testing

Test the flow by:
1. Clicking "Pay with PayPal" on your landing page
2. Completing a payment (use PayPal Sandbox for testing)
3. Verifying you're redirected back with an access link

## How It Works

1. Customer lands on payment page
2. Clicks "Pay with PayPal"
3. Completes PayPal payment ($20 USD)
4. System generates unique access token (30-minute expiry)
5. Customer receives access link immediately
6. Token validates on access page and shows ECU tools
7. Access expires after 30 minutes

## Security Notes

- Never expose your PayPal Secret in frontend code
- All payment processing happens through PayPal's secure servers
- Access tokens are stored securely in Supabase
- Tokens expire automatically after 30 minutes
- Row Level Security is enabled on the database

## Support

If you need help with PayPal integration, refer to:
- [PayPal JavaScript SDK Documentation](https://developer.paypal.com/sdk/js/)
- [PayPal Orders API](https://developer.paypal.com/docs/api/orders/v2/)
