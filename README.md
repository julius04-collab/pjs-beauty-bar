# PJs' Beauty Bar

Website for PJs' Beauty Bar (Everyday Elegance). Customers browse products and order on WhatsApp. The owner manages products at `/admin`.

## What's in here

| Path | What it is |
| --- | --- |
| `index.html` | The homepage (hero, categories, product rows, gifts, contact) |
| `admin/index.html` | The manager for products and Customer Care, opened at `yourdomain.com/admin` |
| `help/index.html` | Customer Care page at `yourdomain.com/help` (ordering, payment, delivery, returns, sizes, care, FAQs, contact) |
| `api/products.js` | Reads and saves the product list |
| `api/upload.js` | Uploads product photos |
| `api/content.js` | Reads and saves the Customer Care text and contact details |
| `api/_store.js` | Shared storage helpers (Vercel Blob) |
| `products-seed.js` | Starter products, shown until the admin saves real data |
| `content-seed.js` | Starter Customer Care text, shown until the admin saves her own |
| `care-render.js` | Turns the Customer Care text into formatted HTML |
| `img/` | Starter product photos |

## Deploy on Vercel (one time)

1. **Import the repo:** in Vercel choose **Add New → Project**, pick `pjs-beauty-bar`, set Framework Preset to **Other**, leave the build command empty, then **Deploy**.
2. **Connect storage:** open the project → **Storage** → **Create** → **Blob** → connect it to this project (all environments). This adds `BLOB_READ_WRITE_TOKEN` automatically.
3. **Redeploy:** go to **Deployments** → latest → **Redeploy**, so the API picks up the token.
4. **Load the products:** open `yourdomain.com/admin` and tap **Load starter products**. From then on, the homepage shows whatever is saved in the admin.

Until step 2 is done, the homepage shows the starter products and `/admin` runs in demo mode (changes only stay on that device).

## Using the admin

- **Add product:** photo, name, category, price (optional) and in-stock switch. Photos are resized on the phone before uploading.
- **Edit:** tap a product to change anything, mark it sold out, or delete it.
- **Reorder:** pick a category, then use the up/down arrows. The site shows products in that order.
- Prices are in naira. An empty price shows "Price on request" on the site.
- Changes show on the homepage within about 15 seconds.

## Customer Care

In `/admin`, open the **Customer Care** tab. Each of the 8 topics can be edited: title, short description and the full text. FAQs are added and removed as question/answer pairs. **Contact Us** holds the WhatsApp number (used by every Order and Chat button on the site), Instagram, email, opening hours and location.

Formatting in the text box: an empty line starts a new paragraph, `- ` starts a bullet point, `## ` makes a small heading, and `**word**` makes it bold. The Preview button shows how it will look.

## Optional passcode

There is no login by default; `/admin` is simply not linked anywhere. Anyone who learns the address can still edit products. To add a passcode, set an environment variable `ADMIN_KEY` in Vercel (Settings → Environment Variables) and redeploy. The admin will ask for it once on each device.

## Local preview

Open `index.html` in a browser for the homepage (it uses the starter products). For the API, use `npx vercel dev` with the Blob token in `.env.local`.
