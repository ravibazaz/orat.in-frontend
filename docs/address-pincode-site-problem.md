# ORAT Site Issue – Shipping Address & Pincode

## Problem (what the customer sees)

On the checkout **Add Shipping Address** screen (`/address`), the customer enters:

- First name / Last name
- Street address
- **Zip / Postal Code**
- City
- **State** (dropdown)
- Country
- Mobile number

**Expected (typical e‑commerce behaviour):**  
After entering a valid Indian pincode, the site should help by filling or narrowing **State** (and often **City**) automatically.

**Actual behaviour today:**  
- Zip/Postal Code is only a text box. Typing a pincode does **nothing** to State or City.
- The customer must **manually** choose State from a full list.
- City must also be typed by hand.
- Wrong state + pincode combinations are possible (e.g. pincode for West Bengal with State selected as Maharashtra).

This causes friction at checkout, more address errors, and possible shipping / delivery confusion.

---

## Related capability that exists but does not fix this

The project has a **BlueDart** shipping check (pincode-based).

**What it is meant for:**  
Estimate delivery time (e.g. “3–5 working days”) using origin and destination pincode.

**What it does *not* do:**  
It does **not** detect or fill State / City from the pincode on the address form.

**Current site status:**  
That BlueDart check is **not active** for the customer on the address or payment screens (not shown / not running in the live flow). So it does not help with the address problem above.

---

## Impact

| Area | Impact |
|------|--------|
| Checkout UX | Extra manual steps; easy to pick wrong state |
| Data quality | Addresses may be inconsistent |
| Shipping | Risk of wrong delivery estimates or failed deliveries if address is wrong |
| Support | More “wrong address / can’t deliver” cases |

---

## Desired behaviour (product goal)

1. Customer enters a **6-digit Indian pincode**.
2. Site looks up the pincode.
3. **State** (and ideally **City**) auto-fills or is limited correctly.
4. Optionally, show **expected delivery time** (BlueDart) after a valid address/pincode is set.
5. Block continue if pincode and state do not match (optional but recommended).

---

## Summary in one line

**Site problem:** On Add Shipping Address, Zip/Postal Code does not drive State (or City); customers must select State manually, and BlueDart delivery lookup is not solving this on the live address flow.
