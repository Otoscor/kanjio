# Authentication & Cloud Sync Setup Guide

This guide explains how to set up Supabase authentication and cloud sync for Kanjio.

## Prerequisites

- Supabase account (https://supabase.com)
- Google Cloud Console account (for Google OAuth)
- Apple Developer account (for Apple OAuth on iOS)

---

## 1. Supabase Project Setup

### Create Supabase Project

1. Go to https://supabase.com/dashboard
2. Click "New Project"
3. Fill in:
   - **Name**: Kanjio
   - **Database Password**: (save this securely)
   - **Region**: Choose Korea or Japan (closest to users)
4. Wait for project creation (~2 minutes)

### Get API Credentials

1. In your Supabase project dashboard, go to **Settings** → **API**
2. Copy:
   - **Project URL** (e.g., `https://xxxxx.supabase.co`)
   - **anon public** key
3. Create `.env.local` file in project root:

```bash
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

### Run Database Migration

1. In Supabase dashboard, go to **SQL Editor**
2. Click "New Query"
3. Copy contents of `supabase/migrations/001_initial_schema.sql`
4. Paste and click "Run"
5. Verify tables created: Go to **Table Editor** and check:
   - profiles
   - user_kanji_progress
   - user_stats

---

## 2. Google OAuth Setup

### Create OAuth Credentials

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project or select existing
3. Enable **Google+ API**:
   - Navigate to **APIs & Services** → **Library**
   - Search "Google+ API" and enable
4. Create OAuth credentials:
   - Go to **APIs & Services** → **Credentials**
   - Click **Create Credentials** → **OAuth 2.0 Client ID**
   - Application type: **Web application**
   - Name: "Kanjio Supabase Auth"
   - Add Authorized redirect URIs:
     ```
     https://your-project.supabase.co/auth/v1/callback
     ```
5. Copy **Client ID** and **Client Secret**

### Configure in Supabase

1. In Supabase dashboard, go to **Authentication** → **Providers**
2. Find **Google** and click "Enable"
3. Paste:
   - **Client ID** (from Google Cloud Console)
   - **Client Secret**
4. Click "Save"

### Add OAuth Client ID to iOS/Android

**For iOS (Expo):**

No additional configuration needed - OAuth flow uses web browser.

**For Android (Expo):**

No additional configuration needed - OAuth flow uses web browser.

---

## 3. Apple OAuth Setup (iOS only)

### Configure Sign in with Apple

1. Go to [Apple Developer](https://developer.apple.com)
2. Navigate to **Certificates, Identifiers & Profiles**
3. Select **Identifiers** → Click **+** to create new
4. Select **App IDs** → Continue
5. Fill in:
   - **Description**: Kanjio
   - **Bundle ID**: `com.kanjio.app` (must match app.json)
   - **Capabilities**: Enable "Sign in with Apple"
6. Register

### Create Service ID

1. In **Identifiers**, click **+** again
2. Select **Services IDs** → Continue
3. Fill in:
   - **Description**: Kanjio Auth
   - **Identifier**: `com.kanjio.app.auth`
4. Enable "Sign in with Apple"
5. Click "Configure":
   - **Primary App ID**: Select the app ID created above
   - **Domains and Subdomains**: Add `your-project.supabase.co`
   - **Return URLs**: Add `https://your-project.supabase.co/auth/v1/callback`
6. Save and Continue

### Create Private Key

1. In **Certificates, Identifiers & Profiles**, select **Keys**
2. Click **+** to create new key
3. Fill in:
   - **Key Name**: Kanjio Apple Auth Key
   - **Enable**: Sign in with Apple
4. Click "Configure" → Select Primary App ID
5. Save and download the `.p8` file (save securely!)
6. Note the **Key ID** (10-character string)

### Configure in Supabase

1. In Supabase dashboard, go to **Authentication** → **Providers**
2. Find **Apple** and click "Enable"
3. Paste:
   - **Services ID**: `com.kanjio.app.auth`
   - **Team ID**: (find in Apple Developer Account → Membership)
   - **Key ID**: (from step 6 above)
   - **Private Key**: Open `.p8` file and copy contents
4. Click "Save"

---

## 4. Testing Authentication

### Test OAuth Flow

1. Start Expo dev server:
   ```bash
   npm start
   ```

2. Open app on device/simulator

3. Navigate to Profile tab → "로그인 / 회원가입"

4. Test Google login:
   - Click "Google로 계속하기"
   - Browser should open with Google sign-in
   - After sign-in, should redirect back to app
   - Profile should show logged-in user

5. Test Apple login (iOS only):
   - Click "Apple로 계속하기"
   - Follow Apple sign-in flow
   - Should redirect back to app

### Test Sync

1. Log in with Google or Apple
2. Add some kanji to learning (via graph view)
3. Go to Profile tab → Click "수동 동기화"
4. Check Supabase dashboard:
   - Go to **Table Editor** → **user_kanji_progress**
   - Verify records are uploaded
5. Log out
6. Clear app data (or install on another device)
7. Log in again
8. Verify data syncs back

---

## 5. Troubleshooting

### "Cloud features not configured" error

- Check `.env.local` exists and has correct credentials
- Verify `EXPO_PUBLIC_` prefix is used
- Restart Expo dev server after changing `.env.local`

### Google OAuth fails

- Verify redirect URI in Google Cloud Console matches Supabase
- Check Google+ API is enabled
- Verify Client ID and Secret are correct in Supabase

### Apple OAuth fails (iOS)

- Verify Bundle ID matches in app.json and Apple Developer
- Check Service ID is configured with correct domains
- Verify Private Key (.p8) is correct
- Test on real iOS device (Simulator may have issues)

### Deep linking not working

- Verify `scheme: "kanjio"` in app.json
- Check iOS associated domains are configured
- For Android, verify intent filters in app.json
- Test with: `npx uri-scheme open kanjio://auth/callback --ios`

### Sync not working

- Check user is logged in
- Verify RLS policies in Supabase (should allow user to access own data)
- Check browser console/logs for errors
- Verify timestamps are valid ISO strings

---

## 6. Production Checklist

Before deploying to production:

- [ ] Update OAuth redirect URIs for production domain
- [ ] Enable email verification in Supabase Auth settings
- [ ] Set up proper RLS policies (already done in migration)
- [ ] Add rate limiting for auth endpoints
- [ ] Configure CORS in Supabase if needed
- [ ] Set up monitoring/logging for auth errors
- [ ] Test on multiple devices (iOS + Android)
- [ ] Test offline sync scenarios
- [ ] Test multi-device sync
- [ ] Add analytics for auth events

---

## 7. Security Best Practices

✅ **DO:**
- Keep `.env.local` in `.gitignore`
- Use environment variables for all secrets
- Enable RLS policies on all tables
- Use HTTPS for all API calls
- Validate user input on client and server

❌ **DON'T:**
- Commit API keys to Git
- Store secrets in code
- Disable RLS policies
- Trust client-side data without validation
- Use `service_role` key in client code

---

## 8. Additional Resources

- [Supabase Auth Docs](https://supabase.com/docs/guides/auth)
- [Google OAuth Setup](https://developers.google.com/identity/protocols/oauth2)
- [Apple Sign In](https://developer.apple.com/sign-in-with-apple/)
- [Expo Auth Session](https://docs.expo.dev/versions/latest/sdk/auth-session/)
- [Deep Linking Guide](https://docs.expo.dev/guides/linking/)

---

## Support

If you encounter issues:

1. Check Supabase logs: Dashboard → Logs
2. Check Expo logs: Terminal output
3. Check browser console (for OAuth flow)
4. Review this guide carefully
5. Open issue on GitHub with error details
