# Changelog

## 3.2.1 (2026-12-23)

Dependencies. No change to the API or its behaviour.

- **Every floor moves to today's releases.** `kxco-post-quantum` `^1.16.2` (1.16.1 refuses to sign with a `pqKid` that is not its key's fingerprint; 1.16.2 takes `@noble/post-quantum` 0.8.1 through the NIST ACVP gate), `kxco-post-quantum-webhook` `^1.5.2`, `kxco-pq-agent` `^1.4.3`, `kxco-pq-chain` `^2.4.4`, `kxco-pq-network` `^1.2.3`, `kxco-pq-sdk` `^2.4.4`, `kxco-pq-tls` `^2.2.2` and `kxco-pq-vault` `^2.1.2`. An install of the full stack now holds one version of every KXCO package and of every noble package, each the current release, and `npm audit` reports none.
- **`fast-check` 4.11.1 to 5.0.1 (development only).** In 5.0, `fc.assert` returns a promise and the default export is gone. `test/property.test.js` now imports the namespace and awaits every assertion; without that, a property that failed would have passed unnoticed. The harness self-test, which requires a false property to fail, now awaits the rejection.
- **CI.** `github/codeql-action/upload-sarif` moves to its current pinned commit.

## 3.2.0 (2026-12-20)

**The kxco-pq-tls error codes, and the 2.1 and 2.2 options.** `kxco-pq-tls` moves to 2.2.0, so the `wrapStream` and `wrapWebSocket` re-exported here take its `keyUsageLimit` option (2.1.0: a connection stops at the AES-GCM usage limit before it is passed) and its `bindTranscript` option (2.2.0: session keys bound to both hellos, off by default). The four error codes callers test `KxcoPqTlsError.code` against are now re-exported beside it: `ERR_HANDSHAKE_TIMEOUT`, `ERR_RESPONDER_CANNOT_READ_ML_KEM_1024`, `ERR_RESPONDER_CANNOT_BIND_TRANSCRIPT` and `ERR_KEY_USAGE_LIMIT`. Nothing existing changes.

- `kxco-pq-tls` dependency floor moves from `^2.0.1` to `^2.2.0`.
- `kxco-post-quantum` dependency floor moves from `^1.14.0` to `^1.15.0`, the current release. It pins `@noble/post-quantum` 0.8.0, and its own `verify` functions still return false on a signature of the wrong length.
- `test/stack.test.js` checks the four codes against their values.
- The README table row for `kxco-pq-tls` says the four codes are re-exported.
- Development dependency fast-check 4.11.0 to 4.11.1.

## 3.1.0 (2026-12-07)

**The MLKEM1024-P384 hybrid.** `mlKem1024P384`, ML-KEM-1024 with P-384 through the combiner of draft-irtf-cfrg-concrete-hybrid-kems-04, is re-exported from `kxco-post-quantum` 1.14.0, and the vault functions re-exported here handle hybrid keys from `kxco-pq-vault` 2.1.0. The hybrid holds if either half holds against a classical attacker. It does not protect against a quantum computer that breaks ML-KEM-1024, because that machine also breaks P-384. Nothing existing changes.

- `kxco-post-quantum` dependency floor moves from `^1.13.0` to `^1.14.0`.
- `kxco-pq-vault` dependency floor moves from `^2.0.1` to `^2.1.0`.
- `test/stack.test.js` checks the re-export, a hybrid round trip, and a `kxcoh1` recipient string through the vault functions.
- The README and ASSESSMENT.md name the hybrid.

## 3.0.1 (2026-10-29)

Dependencies and documentation. No source file changed and the API is the same.

- `kxco-pq-agent` dependency floor moves from `^1.2.0` to `^1.4.1`.
- `kxco-pq-chain` dependency floor moves from `^2.3.0` to `^2.4.2`.
- `kxco-pq-sdk` dependency floor moves from `^2.4.0` to `^2.4.2`.
- `kxco-pq-tls` dependency floor moves from `^2.0.0` to `^2.0.1`.
- `kxco-pq-vault` dependency floor moves from `^2.0.0` to `^2.0.1`.
- `kxco-post-quantum-webhook` dependency floor moves from `^1.3.0` to `^1.4.1`.
- `kxco-pq-network` dependency floor moves from `^1.1.0` to `^1.2.1`.
- `kxco-post-quantum` dependency floor moves from `^1.6.0` to `^1.13.0`, the current release.
- Through `kxco-pq-sdk` and `kxco-pq-hsm` 1.9, `koffi` arrives as an optional dependency. kxco-pq-hsm uses it only for on-token ML-KEM decapsulation.
- ASSESSMENT.md describes kxco-pq-tls 2.x as hybrid ML-KEM-1024 with X25519 by default, with mutual ML-DSA-87 or ML-DSA-65 identity.

## 3.0.0 (2026-10-10)

**Breaking: the default `kxco-pq-tls` handshake is now ML-KEM-1024 with X25519.** The dependency floor moves from `kxco-pq-tls` ^1.2.0 to ^2.0.0. A default tls initiator cannot reach a responder on kxco-pq-tls 1.4 or earlier: the older responder cannot read the ML-KEM-1024 hello and the handshake fails (the kxco-pq-tls README has the version table). Upgrade responders first, or ask the initiator for ML-KEM-768 (available in kxco-pq-tls 2.0.0).

- `kxco-pq-tls` ^2.0.0 (was ^1.2.0): ML-KEM-1024 with X25519 by default, ML-KEM-768 available.
- `kxco-pq-vault` ^2.0.0 (was ^1.1.0): new keys use ML-KEM-1024 by default; ML-KEM-768 envelopes made earlier still decrypt. Breaking in vault: `keygen --master` without `--algorithm` now derives an ML-KEM-1024 key (its CHANGELOG has the details).
- `kxco-pq-sdk` ^2.4.0 (was ^2.1.0): typings admit `ml-kem-1024` in the HSM keygen. Through it, `kxco-pq-hsm` ^1.8.0, which kxco-pq-sdk 2.4.0 requires; this package has no direct hsm dependency.
- No code in this package changed. The README describes the new defaults.

## 2.3.0 (2026-10-09)

Runtime support. No change to the API or its behaviour.

**Node.js 22.12 or later is required.** `engines.node` moves from `>=20.19`
to `>=22.12`. Node 20 reached end of life on 30 April 2026. 22.12 is the
first Node 22 release that loads ES modules through `require()` without a
flag, the same property the 20.19 floor provided.

**CI tests every change on Node 22, 24 and 26.** It tested Node 20, 22 and 24 before.

**Releases are built on Node 26**, where they were built on Node 24.

## 2.2.0 (2026-10-07)

**The stack this installs handles ML-DSA-87 throughout.** ML-DSA-87 is the
parameter set KXCO recommends for every new key. The dependency floors move to
the first releases that carry it: `kxco-pq-sdk` ^2.1.0, `kxco-pq-agent` ^1.2.0,
`kxco-pq-chain` ^2.3.0, `kxco-pq-network` ^1.1.0 and
`kxco-post-quantum-webhook` ^1.3.0. Under `kxco-pq-sdk` 2.0.x,
`KxcoIdentity.create({ alg: 'ML-DSA-87' })` ignores `alg` and makes an
ML-DSA-65 key without saying so. The new floor rules that out. This package's
ML-DSA-65 tests pass unchanged against the new floors.

**The quick start makes ML-DSA-87 keys.** It passes `alg: 'ML-DSA-87'` to
`KxcoIdentity.create()` and `KxcoAgentIdentity.create()` and keys the customer
with `mlDsa87.ml_dsa87.keygen()`. A new test runs those steps and fails on the
2.1.0 lockfile, which resolved `kxco-pq-sdk` 2.0.0.

**The README names ML-DSA-87 and ML-KEM-1024.** The standards bullet, the
cryptography line and the identity and webhook rows named ML-DSA-65 and
ML-KEM-768 only. They now name ML-DSA-87 first. The `kxco-post-quantum` row
and the source comment no longer call ML-DSA-65 and ML-KEM-768 the default.

The package has no algorithm default of its own: `src/index.js` re-exports
the sub-packages and decides nothing.

## 2.1.0
**ML-DSA-87 and ML-KEM-1024 are exported.** `mlDsa87` and `mlKem1024` are the
`kxco-post-quantum` modules for the Category 5 parameter sets, re-exported
beside `mlDsa` and `mlKem`, which stay the default. `kxco-post-quantum` is now
a direct dependency at ^1.6.0 so the exports do not wait on another package.

## 2.0.6

Documentation. No source change.

A NOTICE file names the copyright owner, Knightsbridge Financial Ltd, trading
as KXCO, and ships in the package, so anyone who redistributes it carries the
attribution, as section 4(d) of the Apache License requires.

## 2.0.5

Documentation. No source change.

The release-integrity lines now name the version that SLSA provenance and
the CycloneDX SBOM start from, and the keyword list drops `quantum-safe`,
which was removed on purpose in an earlier release.

## 2.0.4

Documentation. No source change.

**The npm page leads with what the package proves.** The first screen now says what one install gives an institution, the evidence
underneath it and the migration dates set by NIST, Executive Order 14412, OMB
M-26-15 and the UK NCSC.

A family table maps every KXCO package to the job it does, and a new For
institutions section sets out the operated services and how to reach us. The
evidence documents are unchanged and linked from the page.

## 2.0.3

Documentation. No source change.

**ASSESSMENT.md rewritten.** The previous version led with what the package
does not do and worked back from there, which described the product as a set of
gaps and buried what it actually proves. It now states the capabilities, the
evidence behind them, and where each concern is owned across the stack.

Nothing has been softened away. Facts a buyer needs are still here, stated as
scope rather than deficiency: which package owns what, what a deployment has to
supply, and what a claim is measured against. The change is which way round they
are told.

## 2.0.2

Documentation and a dependency refresh. No source change.

**ASSESSMENT.md.** Where this package's boundary falls, what cryptographic
agility it has beyond what the primitives provide, and what constrains its
lifecycle. It references the `kxco-post-quantum` evidence rather than restating
it, because a second copy of a conformance claim invites the reader to count it
twice.

**`npm run evidence` now exists.** The README already told you to run it and
there was no such script, so the command failed for anyone who followed it.
The bundle records identity, this package's own tests, its SBOM, registry
signature verification, and the `kxco-post-quantum` version actually installed
rather than the range declared.

## 2.0.0

Meta package. Tracks the breaking releases below and re-exports the new
surface. No code of its own changed.

### Dependencies

- `kxco-pq-chain` ^2.0.0 — **relay writes now require a licence key**, and
  every response must name chain 1111111
- `kxco-pq-sdk` ^2.0.0 — re-exports the verification modes
- `kxco-post-quantum-webhook` ^1.2.0 — optional compact-JWS delivery path
- `kxco-pq-tls` ^1.2.0 — repositioned as secondary to TLS; new `TLS.md`
- `kxco-pq-network` ^1.0.0 — **new**: the three verification modes and the key
  registry

Read `kxco-pq-chain`'s changelog before upgrading. A service that constructs a
`KxcoChain` against the hosted relay without a licence key now throws at boot.

### Corrected

The README described `@noble/post-quantum` as "the audited @noble/post-quantum
library (Cure53, 2024)". **That was wrong.** The other Noble packages have been audited, but separately and at different times: `@noble/hashes` by Cure53 in January 2022, `@noble/curves` by Trail of Bits in February 2023, Kudelski in September 2023 and Cure53 in September 2024, and `@noble/ciphers` by Cure53 in September 2024. None of those engagements covered the post-quantum package.
Nothing in this stack has had a third-party cryptographic assessment.

What exists instead is evidence a customer can re-run: `npm run evidence` in
`kxco-post-quantum` produces a bundle with the ACVP conformance output, the
cross-implementation interoperability matrix, the backend that did the maths,
an SBOM, and the honest documents. It is not an audit and it says so.

The `quantum-safe` keyword is removed from the manifest.

## 1.2.6

Earlier releases. See git history.
