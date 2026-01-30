# Using Claude Code from Your Phone

## How It Works

Claude Code is a **CLI (command-line) tool** that runs in a terminal on your computer. It does not have a standalone mobile app. However, you can absolutely interact with Claude Code sessions from your phone by remotely connecting to the machine where Claude Code is running.

## Can I Keep Running Sessions on My MacBook Pro?

**Yes.** Claude Code sessions run on your local MacBook Pro. When you connect from your phone, you are simply viewing and controlling that same session remotely. Your MacBook Pro does all the actual work — reading files, running commands, making code changes, and pushing to Git.

Think of your phone as a remote window into your Mac's terminal. Nothing changes about where the code lives or executes.

## Methods to Access Claude Code from Your Phone

### 1. SSH from a Mobile Terminal App

Install a terminal app on your phone and SSH into your MacBook Pro.

**iOS apps:** Termius, Blink Shell, a]Shell
**Android apps:** Termius, JuiceSSH, Termux

**Steps:**

1. Enable **Remote Login** on your Mac:
   - System Settings > General > Sharing > Remote Login (toggle on)
2. Find your Mac's local IP address:
   ```bash
   ipconfig getifaddr en0
   ```
3. From your phone's terminal app, connect:
   ```bash
   ssh your-username@192.168.x.x
   ```
4. Once connected, start Claude Code:
   ```bash
   claude
   ```

> **Tip:** Use `tmux` or `screen` on your Mac so sessions persist even if your SSH connection drops. You can reattach later from any device.

### 2. VS Code Remote (Code Tunnel)

Use the **VS Code Server / Code Tunnel** feature to access your Mac's VS Code instance from a mobile browser.

**Steps:**

1. On your Mac, install the `code` CLI and run:
   ```bash
   code tunnel
   ```
2. Authenticate with your GitHub account when prompted.
3. On your phone, open a browser and go to `https://vscode.dev`.
4. Connect to your tunnel — you now have a full VS Code editor with terminal access.
5. Open the integrated terminal and run `claude` as usual.

### 3. tmux + Persistent Sessions (Recommended)

This is the most reliable approach for mobile use.

**On your Mac (before leaving your desk):**

```bash
# Start a named tmux session
tmux new -s claude-work

# Run Claude Code inside it
claude
```

**From your phone (later):**

```bash
# SSH into your Mac
ssh your-username@your-mac-ip

# Reattach to the running session
tmux attach -t claude-work
```

Your entire Claude Code conversation, history, and context will be exactly where you left it.

### 4. Tailscale / ZeroTier (Access Outside Your Home Network)

If you want to connect to your Mac from outside your local Wi-Fi (e.g., on cellular data), use a VPN mesh tool:

- **Tailscale** — free for personal use, easiest setup
- **ZeroTier** — similar, also free

These give your Mac a stable IP address you can SSH into from anywhere, without exposing ports to the public internet.

## Practical Tips

| Concern | Solution |
|---|---|
| Small screen | Use `tmux` panes sparingly; stick to a single pane on mobile |
| Connection drops | Always run Claude Code inside `tmux` or `screen` so nothing is lost |
| Typing is slow | Use Claude Code's `/` commands to reduce typing (e.g., `/help`, `/clear`) |
| Battery on Mac | Keep your MacBook plugged in or adjust Energy Saver settings to prevent sleep |
| Mac goes to sleep | Run `caffeinate -s` in a separate terminal to prevent sleep while a session is active |

## What You Cannot Do from Your Phone

- You **cannot** run Claude Code natively on iOS or Android — it requires Node.js and a full terminal environment.
- You **cannot** view GUI elements (e.g., a browser preview of your app) directly through SSH. Use VS Code tunnels or port forwarding for that.

## Summary

Your MacBook Pro is the engine. Your phone is the steering wheel. Claude Code always runs on your Mac — your phone just gives you a way to reach it from anywhere.
