# Insan Biryani POS

The night market POS, hosted on GitHub Pages. All data (menu, orders, inventory, costs) is saved in a Firebase Realtime Database, so every phone, tablet, or laptop that opens the link sees the same data.

Anyone with the link can view and change the data.

## Files

| File | What it is |
|---|---|
| `index.html` | The app |
| `config.js` | Your Firebase database URL goes here |
| `database.rules.json` | Database rules to paste into Firebase |

## 1. Set up Firebase (about 5 minutes, free)

1. Go to <https://console.firebase.google.com> and click **Create a project**. You can turn off Google Analytics.
2. In the left menu, open **Build → Realtime Database** and click **Create Database**.
3. Pick the location **Singapore (asia-southeast1)**. Start in **locked mode**.
4. Open the **Rules** tab. Replace everything with the text in `database.rules.json`. Click **Publish**.
5. Open the **Data** tab. Copy the URL at the top. It looks like `https://your-project-default-rtdb.asia-southeast1.firebasedatabase.app`.
6. Paste it into `config.js` as `databaseURL`.

You only need `databaseURL`. The other fields in `config.js` can stay empty.

## 2. Put it on GitHub Pages

1. Create a new **public** repo on GitHub, for example `insan-biryani-pos`.
2. Upload `index.html` and `config.js` (the other files are optional).
3. Go to **Settings → Pages**. Under **Source**, pick **Deploy from a branch**, then `main` and `/ (root)`. Click **Save**.
4. Wait about a minute. Your app is at `https://<your-username>.github.io/insan-biryani-pos/`.

The first browser that opens the site fills the empty database with the default menu.

## 3. Move your old data (optional)

Your old data lives only in the browser where you used the old file. To bring it over:

1. In that browser, open the old POS file.
2. Press **F12**, open the **Console** tab, paste this line, and press Enter. (Chrome may ask you to type `allow pasting` first.)

   ```js
   const d={};for(const k of Object.keys(localStorage))if(k.startsWith('ib_'))d[k]=localStorage.getItem(k);const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(d)]));a.download='pos-old-data.json';a.click();
   ```

3. It downloads `pos-old-data.json`.
4. Open the new site, click **💾 Backup → Restore from file**, and pick that file.

Do this before you log new orders. Restore replaces all data on every device.

## How it works

- The dot in the header shows the sync status:
  - **Synced**: everything is saved to the cloud.
  - **Saving…**: sending changes now.
  - **Offline · 3 to sync**: no internet. Changes are kept on this device and sent when it is back online, even if you reload the page.
  - **Local only**: `config.js` has no database URL, so data stays in this browser.
- Each order is saved on its own, so two devices can log orders at the same time without losing any.
- Stock goes down correctly when two devices sell at the same time.
- Menu, inventory list, and cost edits: the last save wins. Edit them from one device at a time.
- A brand-new device must load the cloud data once before it can open Menu, Inventory, or Profit.
- **🗑 Reset Log** clears orders on every device.

## Good to know

- If two devices log an order in the same second, or both log orders while offline, two orders can get the same order number. Both orders are still kept.
- The database is open to anyone who has the link or the database URL. Click **💾 Backup → Download backup** now and then to keep a copy.
- Firebase will email you that your rules are not secure. That is expected, since the app is public on purpose.
- The free Firebase plan allows 1 GB of data, 10 GB of downloads a month, and 100 devices at once. That is plenty for this app.
- To test without touching real data, set `dbRoot: "pos-test"` in `config.js` and add a `"pos-test"` block to the database rules.
