# Contact Form Setup - Formspree

The contact form uses Formspree to handle submissions and deliver emails to **hr@enterprisebusinessdata.com**.

## Quick Setup (3 steps)

### 1. Create Formspree Form
- Go to [formspree.io](https://formspree.io)
- Sign up for a free account
- Create a new form
- Set the email destination to: `hr@enterprisebusinessdata.com`

### 2. Get Your Form ID
- After creating the form, Formspree will give you a form ID (looks like `abc123xyz`)
- Copy this ID

### 3. Update the Contact Page
- Open `/app/contact/page.tsx`
- Find the line: `action="https://formspree.io/f/YOUR_FORM_ID"`
- Replace `YOUR_FORM_ID` with your actual form ID

Example:
```tsx
// Before
action="https://formspree.io/f/YOUR_FORM_ID"

// After (with your actual ID)
action="https://formspree.io/f/abc123xyz"
```

## Test the Form

1. Run the development server:
```bash
npm run dev
```

2. Navigate to `http://localhost:3000/contact`

3. Fill out and submit the form

4. Check that:
   - Success message appears
   - Email arrives at hr@enterprisebusinessdata.com

## Features

### Anti-Spam Protection
The form includes Formspree's recommended `_gotcha` honeypot field to catch spam bots.

### Form Fields
- Name (required)
- Email (required)
- Company (required)
- Title (optional)
- Message (required)

### User Experience
- Success message with green checkmark
- Auto-reset after 5 seconds
- Clean, modern UI matching site theme

## No Environment Variables Required

Unlike backend email solutions, Formspree works entirely without environment variables or server-side code. Just set up your form and update the form ID - that's it!

## Formspree Free Tier

The free tier includes:
- 50 submissions/month
- Email notifications
- Spam filtering
- No credit card required

For higher volume, upgrade to a paid plan at formspree.io.
