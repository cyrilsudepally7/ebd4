# Contact Form Setup Instructions

This guide explains how to configure the contact form with SendGrid email delivery.

## Prerequisites

1. A SendGrid account (free tier is sufficient)
2. A verified sender email address in SendGrid

## Step 1: Install Dependencies

```bash
npm install
```

This will install `@sendgrid/mail` and all other dependencies.

## Step 2: SendGrid Configuration

### 2.1 Create SendGrid API Key

1. Log in to [SendGrid](https://app.sendgrid.com/)
2. Navigate to **Settings** → **API Keys**
3. Click **Create API Key**
4. Name it (e.g., "EBD Contact Form")
5. Select **Full Access** or **Restricted Access** with Mail Send permissions
6. Copy the API key (you'll only see it once)

### 2.2 Verify Sender Email

1. Navigate to **Settings** → **Sender Authentication**
2. Click **Verify a Single Sender**
3. Fill in the form with your details:
   - **From Email**: `no-reply@enterprisebusinessdata.com` (or your domain)
   - Complete all required fields
4. Click **Create**
5. Check your inbox and click the verification link

**Note:** The "From" email must be verified in SendGrid before emails will send.

## Step 3: Environment Variables

Create or edit `.env.local` in the project root:

```env
# SendGrid Configuration
SENDGRID_API_KEY=SG.your_api_key_here
SENDGRID_FROM_EMAIL=no-reply@enterprisebusinessdata.com
CONTACT_TO_EMAIL=hr@enterprisebusinessdata.com
```

**Important:** 
- Replace `SG.your_api_key_here` with your actual SendGrid API key
- The `SENDGRID_FROM_EMAIL` must match your verified sender email
- `.env.local` is already in `.gitignore` and won't be committed

## Step 4: Test the Form

1. Start the development server:
```bash
npm run dev
```

2. Navigate to `http://localhost:3000/contact`

3. Fill out the form and submit

4. Check that:
   - Form shows success message
   - Email arrives at `hr@enterprisebusinessdata.com`
   - "Reply-To" is set to the submitter's email

## Security Features

### Honeypot Protection
The form includes a hidden `website` field that bots typically fill out. If this field contains any value, the submission is silently accepted but no email is sent.

### Required Field Validation
Both client-side and server-side validation ensure all required fields are filled:
- Name (required)
- Email (required)
- Company (required)
- Message (required)
- Title (optional)

## Troubleshooting

### Email not sending

1. **Check SendGrid API Key**
   - Verify the key in `.env.local` is correct
   - Ensure the key has Mail Send permissions

2. **Verify Sender Email**
   - The `SENDGRID_FROM_EMAIL` must be verified in SendGrid
   - Check SendGrid dashboard for verification status

3. **Check Server Logs**
   - Look for errors in the terminal where `npm run dev` is running
   - SendGrid errors will be logged to console

4. **Check SendGrid Activity Feed**
   - Navigate to **Activity** in SendGrid dashboard
   - Look for your email and any error messages

### Form validation errors

- Ensure all required fields are filled
- Check email format is valid
- Clear browser cache if form behaves unexpectedly

### Environment variables not loading

- Restart the development server after editing `.env.local`
- Ensure `.env.local` is in the project root (same level as `package.json`)
- Variable names must match exactly (case-sensitive)

## Production Deployment

When deploying to production (Vercel, Netlify, etc.):

1. Add environment variables to your hosting platform:
   - `SENDGRID_API_KEY`
   - `SENDGRID_FROM_EMAIL`
   - `CONTACT_TO_EMAIL`

2. For Vercel:
   - Project Settings → Environment Variables
   - Add each variable
   - Redeploy

3. For Netlify:
   - Site Settings → Build & Deploy → Environment
   - Add each variable
   - Redeploy

## Email Template

The contact form sends emails with:
- **Subject**: "New Contact Form Submission — {Company Name}"
- **To**: hr@enterprisebusinessdata.com
- **From**: no-reply@enterprisebusinessdata.com (verified sender)
- **Reply-To**: Submitter's email address
- **Format**: Both HTML (formatted) and plain text

## Support

If you encounter issues:
1. Check SendGrid documentation: https://docs.sendgrid.com/
2. Verify all environment variables are set correctly
3. Check browser console and server logs for errors
4. Test with SendGrid's Activity Feed for delivery status
