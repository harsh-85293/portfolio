# Contact Form - Current Setup

## How It Works Now

Your contact form currently uses a **mailto link** approach:
- When users submit the form, it opens their default email client
- The email is pre-filled with their message
- They need to click "Send" in their email client
- The email goes directly to: `harsh.ramchandani122003@gmail.com`

## Limitations

- Requires users to have an email client configured
- Users must manually send the email
- Not ideal for professional portfolios

## Recommended Solution: Web3Forms (Free & Easy)

To receive emails automatically without users needing an email client:

### Setup (Takes 2 minutes):

1. **Get Access Key:**
   - Go to https://web3forms.com/
   - Enter your email: `harsh.ramchandani122003@gmail.com`
   - Get your free access key instantly

2. **Update the Code:**
   - Open `src/components/Contact.tsx`
   - Replace the `onSubmit` function with this:

```javascript
async function onSubmit(data: FormData) {
  setStatus('sending')
  
  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        access_key: 'YOUR_ACCESS_KEY_HERE', // Replace with your key
        name: data.name,
        email: data.email,
        message: data.message,
      })
    })

    const result = await response.json()
    
    if (result.success) {
      setStatus('success')
      reset()
      setTimeout(() => setStatus('idle'), 5000)
    } else {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 5000)
    }
  } catch (error) {
    setStatus('error')
    setTimeout(() => setStatus('idle'), 5000)
  }
}
```

3. **Test It:**
   - Submit the form
   - Check your email inbox
   - Done!

## Benefits:
- ✅ Free (250 submissions/month)
- ✅ No signup required
- ✅ Instant setup
- ✅ Spam protection
- ✅ Works on any hosting platform
