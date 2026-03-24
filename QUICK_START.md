# Quick Start Guide - M5: Authentication & Cloud Sync

## ⚡ TL;DR

M5 implementation is complete! All code is ready. You just need to configure external services.

**Time needed**: ~1-2 hours (mostly waiting for OAuth approvals)

---

## 🚀 Setup in 5 Steps

### Step 1: Supabase (15 mins)

```bash
# 1. Go to https://supabase.com → Create project
# 2. Wait for project creation (~2 mins)
# 3. Copy credentials from Settings → API:
#    - Project URL
#    - anon public key

# 4. Create .env.local
cp .env.local.example .env.local

# 5. Edit .env.local with your credentials
nano .env.local
```

### Step 2: Database Migration (5 mins)

```bash
# 1. In Supabase dashboard → SQL Editor → New Query
# 2. Copy contents from: supabase/migrations/001_initial_schema.sql
# 3. Paste and click "Run"
# 4. Verify tables in Table Editor:
#    ✓ profiles
#    ✓ user_kanji_progress
#    ✓ user_stats
```

### Step 3: Google OAuth (20 mins)

```bash
# 1. Google Cloud Console → Create OAuth client
# 2. Add redirect URI: https://YOUR-PROJECT.supabase.co/auth/v1/callback
# 3. Copy Client ID and Secret
# 4. Supabase → Auth → Providers → Google → Enable
# 5. Paste credentials
```

### Step 4: Apple OAuth (30 mins, iOS only)

```bash
# 1. Apple Developer → Create Service ID
# 2. Enable Sign in with Apple
# 3. Create .p8 key
# 4. Supabase → Auth → Providers → Apple → Enable
# 5. Paste credentials
```

### Step 5: Test (10 mins)

```bash
# Start dev server
npm start

# Test on device/simulator:
# 1. Open app → Profile tab → Login
# 2. Sign in with Google/Apple
# 3. Add some kanji to learning
# 4. Check sync status in Profile
# 5. Verify data in Supabase Table Editor
```

---

## ✅ Verification Checklist

Run this to verify implementation:

```bash
./verify-m5.sh
```

Expected output: All green checkmarks ✓

---

## 📖 Full Documentation

- **SETUP_AUTH.md** - Detailed setup guide with screenshots
- **M5_IMPLEMENTATION_SUMMARY.md** - Technical implementation details
- **PRD.md** - Product requirements

---

## 🆘 Troubleshooting

### App says "Cloud features not configured"
→ Check `.env.local` exists and has correct credentials
→ Restart Expo dev server: `npm start`

### OAuth fails
→ Verify redirect URIs match in OAuth provider and Supabase
→ Check credentials are correct in Supabase Auth settings

### Sync not working
→ Check user is logged in
→ Verify database migration ran successfully
→ Check Supabase Table Editor for data

### Need help?
→ See SETUP_AUTH.md "Troubleshooting" section
→ Check Supabase logs: Dashboard → Logs
→ Check Expo logs in terminal

---

## 🎯 What's Implemented

✅ **Authentication**
- Google OAuth (iOS + Android)
- Apple OAuth (iOS only)
- Session persistence
- Auto-refresh tokens
- Deep linking

✅ **Cloud Sync**
- Local-first architecture
- Automatic sync on login
- Manual sync button
- Incremental sync
- Conflict resolution
- Offline support

✅ **Security**
- Row-level security (RLS)
- Environment variables
- Users can only access their own data

✅ **Migration**
- Smart first-login dialog
- Upload/download options
- Safe data handling

---

## 🔜 Next Steps (After M5)

Once M5 is tested and working:

1. **M6**: Stats, My Page, Onboarding
2. **M7**: QA, Bug fixes, Store submission

---

**Status**: ✅ Code complete, ready for configuration

**Estimated setup time**: 1-2 hours

**Questions?** See SETUP_AUTH.md or open an issue
