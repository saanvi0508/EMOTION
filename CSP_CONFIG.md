# Content Security Policy Configuration

## Development CSP (Current)
The current CSP is permissive for development and allows all HTTPS connections:

```html
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https:; media-src 'self' blob:; connect-src 'self' ws: wss: https:; frame-src 'self' https:;">
```

## Production CSP (Recommended)
For production deployment, use a more restrictive CSP:

```html
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://*.googleapis.com https://*.firebaseapp.com; media-src 'self' blob:; connect-src 'self' ws: wss: https://*.googleapis.com https://*.firebaseapp.com https://*.firebaseio.com https://securetoken.googleapis.com https://identitytoolkit.googleapis.com https://firestore.googleapis.com https://firebaseremoteconfig.googleapis.com; frame-src 'self' https://*.googleapis.com;">
```

## Firebase Required Domains
The following domains are required for Firebase to work properly:

### Authentication
- `https://securetoken.googleapis.com` - Firebase Auth token refresh
- `https://identitytoolkit.googleapis.com` - Firebase Auth API

### Firestore
- `https://firestore.googleapis.com` - Firestore database
- `https://*.googleapis.com` - Google APIs (general)

### Firebase Hosting
- `https://*.firebaseapp.com` - Firebase hosting domains
- `https://*.firebaseio.com` - Firebase Realtime Database

### Images and Media
- `https://*.googleapis.com` - For Firebase Storage images
- `data:` - For base64 encoded images
- `blob:` - For camera/video streams

## Testing CSP
To test if CSP is working:

1. Open browser developer tools
2. Check Console for CSP violations
3. Look for "Refused to connect" errors
4. Verify Firebase connections work

## Troubleshooting
If you see CSP violations:

1. **Check the exact domain** being blocked
2. **Add the domain** to the appropriate directive
3. **Test again** to ensure the error is resolved
4. **Use wildcards** like `https://*.googleapis.com` for subdomains

## Security Notes
- Development CSP is intentionally permissive
- Production CSP should be as restrictive as possible
- Regularly audit CSP for unused domains
- Use CSP reporting to monitor violations in production
