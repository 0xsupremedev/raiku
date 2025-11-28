# Raiku Security Threat Model

## Overview

This document outlines the security threats and mitigations for the Raiku Blockspace Stock Market platform. It covers attack vectors specific to auction systems, slot marketplaces, and blockchain transaction handling.

## Threat Categories

### 1. JIT Transaction Abuse

**Threat:** Sealed-bid manipulation in Just-in-Time auctions

**Attack Vectors:**
- Bid frontrunning: Observing bid patterns to predict winning bids
- Bid sniping: Last-second bid submission to prevent counter-bids
- Minimum price manipulation: Coordinated attacks to inflate minimum prices

**Mitigations:**
- Sealed-bid encryption until auction close
- Time-locked bid commitments
- Minimum price validation against current priority fees
- Rate limiting on bid submissions

### 2. AOT Auction Manipulation

**Threat:** English-style auction manipulation for Ahead-of-Time slots

**Attack Vectors:**
- Frontrunning: Observing bids and outbidding at last moment
- Bid sniping: Automated systems to bid just before auction close
- Price manipulation: Coordinated bidding to inflate slot prices
- Slot hoarding: Reserving multiple slots to create artificial scarcity

**Mitigations:**
- Transparent bid history with timestamps
- Minimum bid increment requirements
- Anti-sniping extensions (auction extends if bid in final seconds)
- Slot reservation limits per address
- Price discovery mechanisms with fair ordering

### 3. Slot Marketplace Attacks

**Threat:** Attacks on the slot marketplace infrastructure

**Attack Vectors:**
- Double-selling: Selling the same slot to multiple buyers
- Fake slot generation: Creating invalid slot reservations
- Slot timeline forgery: Manipulating slot sequence data
- Reservation replay: Reusing old reservation signatures

**Mitigations:**
- Cryptographic slot signatures from validators
- Slot sequence validation
- Reservation nonce system
- On-chain verification of slot availability
- Atomic reservation and payment

### 4. MEV Spoofing and Slot Timeline Forgery

**Threat:** Manipulating MEV risk indicators and slot timeline data

**Attack Vectors:**
- MEV risk score manipulation: Inflating/deflating risk scores
- Slot timeline injection: Adding fake slots to timeline
- Historical data manipulation: Altering past slot data
- MEV event spoofing: Creating fake MEV attack signatures

**Mitigations:**
- MEV risk calculation from multiple data sources
- Slot timeline validation against blockchain state
- Cryptographic signatures on all slot data
- Real-time cross-validation with RPC nodes
- Immutable audit logs

### 5. RFQ Attack Surfaces

**Threat:** Attacks on Request-for-Quote liquidity system

**Attack Vectors:**
- Quote manipulation: Providing fake or stale quotes
- Slippage attacks: Executing trades at worse prices than quoted
- Frontrunning RFQ quotes: Using quote information to frontrun
- Quote replay: Reusing old quotes for new trades

**Mitigations:**
- Quote expiration timestamps
- Slippage protection with maximum acceptable deviation
- Quote signature verification
- Real-time quote validation
- Transaction atomicity checks

### 6. Wallet Signature Safety

**Threat:** Unauthorized or blind transaction signing

**Attack Vectors:**
- Blind signing: Users signing transactions without understanding
- Transaction substitution: Replacing transaction after user approval
- Signature replay: Reusing signatures for unauthorized transactions
- Phishing: Fake UI to steal wallet credentials

**Mitigations:**
- Human-readable transaction previews
- Clear fee breakdown display
- Slot number and timing verification
- Transaction hash display before signing
- Wallet connection verification
- Terms of Service acceptance requirement

### 7. RPC Desync and Replay Attacks

**Threat:** Attacks on RPC connection integrity

**Attack Vectors:**
- RPC desync: Providing stale blockchain state
- Replay attacks: Reusing old transaction data
- Man-in-the-middle: Intercepting and modifying RPC responses
- WebSocket stall: Delaying critical updates

**Mitigations:**
- Multiple RPC endpoint validation
- Slot sequence validation
- Timestamp verification
- WebSocket health monitoring
- Automatic failover to backup RPC
- State synchronization checks

### 8. State Desync Between Global Accounts

**Threat:** Inconsistency between native and external account states

**Attack Vectors:**
- State fragmentation: Accounts out of sync across environments
- Double-spending: Using same state in multiple contexts
- State rollback: Reverting to previous account state
- Cross-environment attacks: Exploiting state differences

**Mitigations:**
- Atomic state transitions
- State consistency checks
- Cross-environment validation
- Immutable state logs
- State synchronization protocols

## Security Controls

### Transaction Validation
- Structure validation before submission
- Fee validation against current network conditions
- Slot number range validation
- Transaction size limits
- Account balance verification

### Auction Validation
- Bid amount validation
- Minimum bid enforcement
- Auction state verification
- Bid timing validation
- Winner determination verification

### Slot Validation
- Slot number sequence validation
- Slot availability verification
- Reservation signature verification
- Slot timing validation (35+ slots for AOT)
- Duplicate reservation detection

### Monitoring and Detection
- Real-time slot drift detection
- RPC desync alerts
- WebSocket stall detection
- MEV attack pattern recognition
- Auction manipulation detection
- Execution reliability scoring

## Incident Response

### Detection
- Automated alerts for security events
- Real-time monitoring dashboards
- Audit log analysis
- User-reported incidents

### Response
- Immediate transaction blocking for suspicious activity
- Auction suspension for manipulation detection
- RPC failover for connection issues
- User notification for security events
- Incident logging and analysis

## Compliance

### Audit Requirements
- All transactions logged with cryptographic signatures
- Auction bids recorded with timestamps
- Security events tracked in audit logs
- User actions logged for compliance

### Privacy
- User data encrypted in transit
- Wallet addresses not stored unnecessarily
- Transaction data minimized
- Compliance with data protection regulations

