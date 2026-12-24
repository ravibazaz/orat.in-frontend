# ORAT Website – Full Site Documentation

**Project:** ORAT Frontend (Customer Storefront)  
**Live site:** https://orat.in/  
**Document type:** Site overview (product / pages / flows — not developer code guide)  
**Last updated:** 25 September 2026  

---

## 1. What the site is

ORAT is an online fashion and lifestyle storefront. Customers can browse designer wear, sarees, jewellery, wedding collections, kidswear, decor, gift cards, and related content; add items to cart/wishlist; check out with address and payment; and manage their account.

The public website is the **customer-facing shop**. Product data, login, cart, orders, and content are driven by a separate admin/backend system.

---

## 2. Who uses the site

| User type | What they do |
|-----------|----------------|
| Guest shopper | Browse home, categories, products, blogs; may need login for checkout/wishlist sync |
| Registered customer | Login (email/OTP/Google/Facebook), cart, wishlist, addresses, orders, profile, credits, gift cards |
| Appointment seeker | Book stylist / store appointment |
| Content reader | Blogs, FAQs, shipping/return policies, about us |

---

## 3. Global layout (every page)

- **Header** – logo, navigation/menu, search, account, wishlist, cart  
- **Main content** – changes per page  
- **Footer** – links, policies, payment logos, app badges (where shown)  
- **Mobile footer** – bottom navigation on phones (hidden on product detail and wishlist)  
- **Toasts** – short success/error messages (top-right)  
- **Login / signup modals** – available from header when not logged in  
- **Timer / promo modal** – can appear site-wide  

---

## 4. Complete page map (URLs)

### 4.1 Shopping & catalogue

| URL | Page | What the customer sees |
|-----|------|------------------------|
| `/` | Home | Hero banners and many shop sections (controlled by admin show/hide) |
| `/category` | Category | Category browsing |
| `/products` | Products listing | Product grid with filters/sort |
| `/products/productdetails/:id` | Product detail (PDP) | Images, price, size/colour, add to cart/wishlist, similar items |
| `/designers` | Designers | Designer listing / highlights |
| `/best-sellers` | Best sellers | Best-selling products |
| `/giftcards` | Gift cards | Gift card catalogue |
| `/giftdetails/:id` | Gift card detail | Single gift card purchase details |

### 4.2 Cart & checkout

| URL | Page | What the customer sees |
|-----|------|------------------------|
| `/checkout` | Checkout / cart | Cart items, totals, coupons, proceed to address |
| `/address` | Shipping & billing address | Select or add address, then continue to payment |
| `/payment` | Payment | Review totals, agree T&C, pay via Razorpay |
| `/ordersuccess/:id` | Order thank you | Order confirmation after success |

**Typical purchase path:**  
Home / Products → Product detail → Add to cart → Checkout → Address → Payment → Success  

### 4.3 Account & customer area

| URL | Page | What the customer sees |
|-----|------|------------------------|
| `/myaccount` | My account | Account hub / overview |
| `/personalDetails` | Personal details | Name, contact, profile update |
| `/orderhistory` | Order history | Past orders |
| `/addaddress` | Manage addresses | Add / edit / delete saved addresses (account area) |
| `/wishlist` | Wishlist | Saved products |
| `/credits` | Credits / wallet | Store credits balance / history |
| `/settings` | Settings | Account settings (e.g. password) |

### 4.4 Content & services

| URL | Page | What the customer sees |
|-----|------|------------------------|
| `/blogs` | Blogs list | Blog articles |
| `/blogdetails/:id` | Blog detail | Single article |
| `/book-appointment` | Book appointment | Form to book consultation / store visit |

### 4.5 CMS / help / legal

| URL | Page |
|-----|------|
| `/about-us` | About Us |
| `/how-to-shop` | How to Shop |
| `/contact` | Contact |
| `/shipping-information` | Shipping Information |
| `/return-and-exchange` | Return & Exchange |
| `/faqs` | FAQs |
| `/terms-and-conditions` | Terms & Conditions |
| `/privacy-cookie-policy` | Privacy & Cookie Policy |

---

## 5. Homepage sections (what can appear)

The home page is built from many merchandising blocks. Admin can turn sections on/off. Typical sections include:

- Main banner / sub-banner  
- Flash sale / last chance to buy  
- Recently viewed products  
- Wedding tales  
- Designers on discount / highlight designer  
- Celebrating sarees / shop by occasion  
- Eid picks / handpicked deals  
- Jewellery cabinet  
- Decor / junior (kids)  
- Celebrity closet / celebratory must-haves  
- Best-selling designers  
- Stores / studio  
- Watch and shop / other promo strips  

If a section is off in admin, the customer does not see it.

---

## 6. Main customer journeys

### 6.1 Browse & buy

1. Land on Home or open Category / Products / Best sellers / Designers.  
2. Open a product.  
3. Choose size/colour (if required), add to cart or wishlist.  
4. Open cart/checkout, review price, discount, tax, shipping line.  
5. Login if required.  
6. Choose or add shipping (and billing) address.  
7. Pay with Razorpay (cards, UPI, netbanking, etc.).  
8. See order success / thank you.

### 6.2 Account management

1. Login (password, OTP, Google, or Facebook where enabled).  
2. Update personal details.  
3. Manage addresses.  
4. View order history.  
5. Use wishlist and credits.  
6. Change password / settings.

### 6.3 Gift cards

1. Open Gift cards.  
2. Open a gift card detail.  
3. Complete purchase flow as offered on that page.

### 6.4 Appointment

1. Open Book Appointment.  
2. Submit preferred details for store/stylist visit.

### 6.5 Content & help

1. Read blogs.  
2. Use Contact / FAQ / Shipping / Returns / Policies from footer or menu.

---

## 7. Key site features (customer view)

| Feature | Description |
|---------|-------------|
| Catalogue | Products with images, price, sale price, filters |
| Search | Product search from header |
| Cart | Add, update qty, remove; totals with discount/tax |
| Coupons | Coupon can apply on checkout/payment totals |
| Wishlist | Save products (login preferred) |
| Addresses | Multiple shipping/billing addresses |
| Payments | Razorpay checkout popup |
| Orders | Place order after payment; history in account |
| Auth | Register, login, OTP, social login, forgot password |
| Responsive | Desktop + mobile layouts; mobile footer nav |
| Blogs & CMS | Content and policy pages |
| Appointment booking | Lead/form for appointments |
| Shipping estimate (planned) | BlueDart pincode-based delivery time — **not fully live on address/payment UI** |

---

## 8. Checkout & payment (site behaviour)

### Address step (`/address`)

- Select an existing shipping address, or open **Add Shipping Address**.  
- Fields: First name, Last name, Street, **Zip/Postal Code**, City, **State (dropdown)**, Country (India), Mobile.  
- Option: billing same as shipping.  
- Continue to payment.

### Payment step (`/payment`)

- Shows user details, shipping summary, cart summary, product summary.  
- Customer agrees to T&C and clicks **PAY NOW**.  
- Razorpay payment window opens.  
- On success, order is placed and customer is guided to success/checkout confirmation.

### Payment modes

- **Test / sandbox:** Test Key ID (for local testing; no real money).  
- **Live:** Live Key ID (real customer payments on production).  

Key is configured via environment for the frontend (Key ID only). Secret stays on backend.

---

## 9. Known site problems / gaps (product view)

### 9.1 Pincode does not set State/City

**Where:** Add Shipping Address on `/address` (and similar on account address form).  

**Problem:** Entering Zip/Postal Code does not auto-fill or filter State/City. Customer must pick State manually; mismatched pincode + state is possible.  

**Detail document:** `docs/address-pincode-site-problem.md`

### 9.2 BlueDart delivery ETA not shown in live address/payment flow

BlueDart support exists to estimate delivery from pincode, but it is **not actively shown/used** on the address or payment screens for the customer today. So customers do not reliably see “expected delivery in X days” from that integration at checkout.

### 9.3 Manual address quality risk

Because city/state are manual, wrong addresses can reach shipping and support.

---

## 10. Environments (site deployment view)

| Environment | Purpose |
|-------------|---------|
| Local (developer machine) | `npm start` → usually http://localhost:3000; API pointed via `.env` |
| Production | https://orat.in/ |
| Admin / API | Backend such as admin.orat.in (or local backend when testing) |

Frontend needs working API connectivity for products, login, cart, and orders. If API is down, pages may open but data will fail to load.

---

## 11. Site map (simple tree)

```
ORAT Site
├── Home
├── Shop
│   ├── Category
│   ├── Products
│   ├── Product Detail
│   ├── Designers
│   ├── Best Sellers
│   └── Gift Cards → Gift Card Detail
├── Checkout
│   ├── Cart / Checkout
│   ├── Address
│   ├── Payment
│   └── Order Success
├── Account
│   ├── My Account
│   ├── Personal Details
│   ├── Order History
│   ├── Addresses
│   ├── Wishlist
│   ├── Credits
│   └── Settings
├── Services
│   └── Book Appointment
├── Content
│   ├── Blogs → Blog Detail
│   ├── About Us
│   ├── How to Shop
│   ├── Contact
│   └── FAQs
└── Legal / Policy
    ├── Shipping Information
    ├── Return & Exchange
    ├── Terms & Conditions
    └── Privacy & Cookie Policy
```

---

## 12. One-page summary

ORAT is a full e-commerce fashion site: browse merchandised home and catalogue pages, manage cart and wishlist, check out with address and Razorpay payment, and use account, blogs, policies, and appointment booking.  

The main documented UX gap on the live address flow is that **pincode does not drive state/city**, and **BlueDart delivery estimates are not fully wired into what the customer sees** at address/payment.

---

*End of document*
