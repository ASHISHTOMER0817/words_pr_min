# SwiftKeys

A desktop utility that tracks your typing speed (WPM) in real time, built with Electron and a native Rust helper for low-level keystroke capture.

## Why Rust for keystroke capture

Pure Node-based global keyboard hooks (like `iohook`) ran into repeated Node ABI incompatibility issues across Electron versions and platform updates. Instead of fighting that, keystroke capture is handled by a small native Rust binary (using the `rdev` crate), which communicates with the Electron app over IPC. This sidesteps the ABI breakage entirely and keeps capture reliable across updates.

## How WPM is calculated

Typing speed is computed using a rolling 10-second window, implemented as a circular buffer: each keystroke timestamp is recorded, older entries fall out of the window as time passes, and WPM is derived from the keystroke count currently inside that window. This gives a live, responsive speed reading instead of a single running average since app start.

## Architecture

- **Rust binary** — listens for raw keystroke events system-wide via `rdev`, sends timestamped events to the Electron process over IPC.
- **Electron app** — receives keystroke events, maintains the rolling-window circular buffer, computes WPM, and renders it in the UI.

## Running it

\`\`\`bash
# Build the Rust binary
cd native
cargo build --release

# Install Electron dependencies and start the app
cd ..
npm install
npm start
\`\`\`

## Known challenges solved

- Node ABI incompatibility with `iohook` across Electron/Node version bumps — resolved by moving capture to a native Rust binary instead of a Node native addon.
- Cross-process communication between the Rust capture process and the Electron UI process, handled via IPC.

## Stack

Electron, Rust (`rdev` crate), IPC.
