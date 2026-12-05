# Stall Information Chatbot

A mobile-first, rule-based, menu-driven **Stall Information Chatbot** built with **React (Vite)**, **Framer Motion**, and **Supabase**. Designed to run on a local Wi-Fi server so event visitors can scan a QR code and browse stalls, departments, items, and live prices on their phones.

---

## 1. Supabase Database Setup

1. Open your Supabase project dashboard and go to **SQL Editor**.
2. Copy and run the entire contents of [`supabase/schema.sql`](supabase/schema.sql).
   - Creates `stalls`, `items`, and `fallback_logs` tables.
   - Enables Row Level Security (RLS): public `SELECT` on `stalls` and `items`, public `INSERT` on `fallback_logs`.
   - Seeds 5 sample stalls with 4–6 items each and includes a template for adding all 50 stalls.
3. Confirm `.env` contains your `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.

---

## 2. Running on Local Wi-Fi

### Development Mode
```bash
npm run dev -- --host
```

### Production Mode (Recommended for Event Day Stability)
```bash
npm run build
npm run preview -- --host --port 5173
```

---

## 3. Finding Your Laptop's Local IP (Windows)

1. Open **Command Prompt** or **PowerShell** and run:
   ```cmd
   ipconfig
   ```
2. Look under **Wireless LAN adapter Wi-Fi** (or your active hotspot/network adapter) for **IPv4 Address**, for example:
   ```text
   IPv4 Address. . . . . . . . . . . : 192.168.1.42
   ```
3. Visitors on the same Wi-Fi network can open:
   ```text
   http://192.168.1.42:5173
   ```

---

## 4. Allowing Port 5173 Through Windows Firewall

If phones on the same Wi-Fi cannot connect, allow port `5173` in **Windows Defender Firewall** (Run PowerShell as Administrator):

```powershell
New-NetFirewallRule -DisplayName "Vite Stall Chatbot 5173" -Direction Inbound -Protocol TCP -LocalPort 5173 -Action Allow
```

Also ensure your Wi-Fi network profile in Windows is set to **Private** (not Public).

---

## 5. QR Code & Event-Day Tips

- **Generate a Static QR Code**: Use any QR code generator to encode your exact URL (`http://<local-ip>:5173`), print it, and place it near the entrance or stalls.
- **Keep the Laptop Awake**: Set Windows Power & Sleep settings to **Never** sleep while plugged in so the server stays reachable.
- **Stable Wi-Fi / Hotspot**: Connect both the laptop and visitor phones to the same reliable Wi-Fi router or dedicated mobile hotspot (note: some campus/corporate Wi-Fi networks enable AP/client isolation, which blocks device-to-device connections—if that happens, use a dedicated router or mobile hotspot).
