// ── Identity, HSM, audit, attestation ────────────────────────────────────
export {
  KxcoIdentity,
  AuditedHsm,
  KxcoPqSdkError,
  PqHsm,
  MemoryBackend,
  FileBackend,
  Pkcs11Backend,
  AuditLog,
  FileAuditLog,
  attest,
  verify,
  mlDsa,
  mlKem,
  fingerprint,
  kidEquals,
} from 'kxco-pq-sdk'

// ── Verification modes ────────────────────────────────────────────────────
//
// `verify` above is synchronous and covers the signature and anchored modes.
// `verifyAsync` covers anchored+live, which needs a live registry lookup, and
// the dual-signature check.
//
// signature and anchored need no licence and no network. anchored+live needs
// both, and fails closed when the registry cannot be reached.
export {
  verifyAsync,
  generateClassicalKeypair,
  CLASSICAL_ALGORITHMS,
  networkConfig,
  networkConfigFromEnv,
  applyVerifyMode,
  readAnchor,
  KeyRegistry,
  KxcoPqNetworkError,
  FAILURE,
  VERIFY_MODES,
  CHAIN_ID,
  meter,
  usageEvent,
} from 'kxco-pq-sdk'

// ── Seed-form keys, compact JWS, backend reporting ────────────────────────
//
// RFC 9964 AKP JWKs and LAMPS seed-form PKCS#8; compact JWS using the RFC 9964
// algorithm names. Both are format and derivation only: no network, no licence.
export { seed, jws, backend } from 'kxco-pq-sdk'

// ── Category 5 parameter sets ─────────────────────────────────────────────
//
// ML-DSA-87 and ML-KEM-1024, the kxco-post-quantum modules. ML-DSA-87 is the
// set for a new signing key. mlDsa and mlKem above are ML-DSA-65 and
// ML-KEM-768, so every existing ML-DSA-65 key and signature keeps working.
// mlKem1024P384 is the MLKEM1024-P384 hybrid, ML-KEM-1024 with P-384: it holds
// if either half holds against a classical attacker, and against a quantum
// attacker it rests on ML-KEM-1024 alone. kxco-pq-vault 2.1.0 keys use it.
export { mlDsa87, mlKem1024, mlKem1024P384 } from 'kxco-post-quantum'

// ── Encrypted channels ────────────────────────────────────────────────────
export {
  wrapStream,
  wrapWebSocket,
  PqTlsWebSocket,
  initiatorHandshake,
  responderHandshake,
  KxcoPqTlsError,
  ERR_HANDSHAKE_TIMEOUT,
  ERR_RESPONDER_CANNOT_READ_ML_KEM_1024,
  ERR_RESPONDER_CANNOT_BIND_TRANSCRIPT,
  ERR_KEY_USAGE_LIMIT,
} from 'kxco-pq-tls'

// ── File / envelope encryption ────────────────────────────────────────────
export {
  encodePublicKey,
  decodePublicKey,
  serializeHeader,
  parseEnvelope,
  parseHeaderText,
  generateDek,
  generateNonce,
  computeKid,
  wrapDek,
  unwrapDek,
  encryptPayload,
  decryptPayload,
  resolveRecipient,
  readIdentity,
  KxcoVaultError,
} from 'kxco-pq-vault'

// ── Webhook signing ───────────────────────────────────────────────────────
export {
  createSigner,
  createVerifier,
  signedFetch,
  signedEnvelope,
  signResponse,
  isStreamingBody,
  verifiedFetch,
  KxcoResponseError,
  webhook,
} from 'kxco-post-quantum-webhook'

// ── Chain relay client ────────────────────────────────────────────────────
export {
  KxcoChain,
  KxcoChainError,
  buildIntent,
  buildSigningMessage,
  randomNonce,
  canonicalize,
} from 'kxco-pq-chain'

// ── Agent identity ────────────────────────────────────────────────────────
export {
  KxcoAgentIdentity,
  AgentChainClient,
  KxcoPqAgentError,
  validateScope,
  hashScope,
} from 'kxco-pq-agent'
