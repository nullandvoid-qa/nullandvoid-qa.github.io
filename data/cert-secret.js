// Certificate verification secret - DEMO/MVP ONLY
// ============================================================
// This is a CLIENT-SIDE secret used for localStorage-based verification.
// 
// LIMITATIONS:
// - Secret is visible in source code (not secure for production)
// - Verification ONLY works on the same browser/device where certificate was generated
// - No cross-device or public verification registry exists
// - Anyone with the secret can generate "valid" certificates
//
// FOR PRODUCTION USE:
// 1. Generate signatures server-side (HMAC with private key)
// 2. Store verification keys in secure backend
// 3. Implement public verification endpoint (GET /verify/:code)
// 4. Add certificate registry database
// 5. Rotate secrets periodically
//
// This MVP implementation provides "certificate of completion" for personal use,
// not a tamper-proof public credential.
window.TG_CERT_SECRET = 'b3d9f1a2c4e6b7d8f9a0c1e2b3d4f5a6';