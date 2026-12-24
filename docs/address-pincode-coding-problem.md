# Coding Problem – Address Pincode Does Not Drive State/City

**Module:** Checkout / Address  
**Primary files:**  
- `src/pages/address.jsx`  
- `src/pages/addaddress.jsx`  
- `src/services/General-service.js`  
- `src/services/BlueDart-service.js`  
- `src/pages/payment.jsx`  

**Related site doc:** `docs/address-pincode-site-problem.md`  

---

## 1. Problem statement (coding)

On Add Shipping Address, the **Zip/Postal Code** field only updates local React state. There is **no API call, no `useEffect`, and no handler** that:

- looks up pincode, or  
- sets / filters **State** / **City** from the pincode.

State dropdown is loaded once as a **full list** from `/state_list` with empty params. Zip and state are independent fields submitted together to `addaddress`.

---

## 2. Current behaviour in code

### 2.1 Zip field (`address.jsx`)

```jsx
onChange={(e) => setZipCode(e.target.value)}
```

- Only calls `setZipCode`.
- No length check (e.g. 6 digits).
- No `onBlur` lookup.
- No call to BlueDart or any pincode API.
- Same pattern in `addaddress.jsx`.

### 2.2 State dropdown load (`address.jsx` / `addaddress.jsx`)

```js
const getStateList = () => {
  stateList('')   // empty payload
    .then((data) => setStatesList(data.data));
};

useEffect(() => {
  getCountryList();
  getStateList();
}, []);
```

- Runs **once on mount**.
- Does **not** depend on `zipcode`.
- User selects state manually via `<select value={states} onChange={...}>`.

### 2.3 APIs used today

| Service | Endpoint | Used for address form? |
|---------|----------|------------------------|
| `countryList()` | `GET /country_list` | Yes – country dropdown (filtered to India in UI) |
| `stateList()` | `GET /state_list` | Yes – full state list once |
| `addaddress()` | `POST` add address | Yes – saves zip + state as separate fields |
| `getBlueDartShippingInfo()` | `POST /bluedart/shipping-info` | **No** – not used on address pages |
| Pincode → state/city API | — | **Does not exist in frontend** |

### 2.4 Submit payload

`handleaddAddressSubmit` sends:

- `zipcode`, `city`, `states`, `country`, etc.

No validation that `zipcode` matches `states` / `city`.

---

## 3. BlueDart code – what it is and why it does not fix this

**File:** `src/services/BlueDart-service.js`

### What it does

- Posts to backend: `/bluedart/shipping-info`
- Inputs: origin pincode, destination pincode, weight, credentials
- Returns: shipping time, expected delivery date, service type
- Fallback: hardcoded “3–5 working days” if API fails

### What it does **not** return

- State name  
- City name  
- State list filtered by pincode  

### Where it is referenced

| File | Usage |
|------|--------|
| `BlueDart-service.js` | Defines `getBlueDartShippingInfo`, `getShippingTimeAndDeliveryDate` |
| `payment.jsx` | **Import only** + unused `shippingInfo` / `loadingShipping` state |
| `address.jsx` | **Not imported, not called** |
| `addaddress.jsx` | **Not imported, not called** |

### Coding conclusion for BlueDart

BlueDart is **dead / unused on the frontend flow**. Even if called, it is designed for **delivery ETA**, not **address autofill**. It will **not** solve pincode → state dropdown without a new API contract and UI wiring.

---

## 4. Root cause (technical)

1. **Missing feature wiring:** No pincode-change handler that calls a lookup API.  
2. **Wrong tool for the job:** Existing BlueDart service is ETA-only.  
3. **State list is static:** `stateList('')` never receives pincode/country filter.  
4. **No client validation:** Zip and state are not cross-checked before submit.  
5. **Incomplete payment integration:** BlueDart imported in `payment.jsx` but never invoked (unused state).

---

## 5. Expected coding behaviour (to fix)

When zip becomes a valid 6-digit Indian pincode:

1. Call a **pincode lookup API** (new backend endpoint or third-party; **not** current BlueDart ETA as-is).  
2. On success, set:
   - `setCity(...)`
   - `setStates(...)` (match option in `stateslist` by name)
3. Optionally disable/lock state if autofilled, or filter `stateslist`.  
4. Optionally then call BlueDart with that zip to show delivery ETA on address/payment.  
5. Optionally block submit if zip/state mismatch.

### Suggested frontend touch points

| File | Change |
|------|--------|
| `address.jsx` | Add zip `onChange`/`onBlur` or `useEffect` on `zipcode`; set city/state from response |
| `addaddress.jsx` | Same logic (shared helper preferred) |
| New service e.g. `Pincode-service.js` | `GET/POST` pincode → `{ city, state }` |
| `General-service.js` | Only if backend extends `/state_list?pincode=` |
| `payment.jsx` | Optionally call `getShippingTimeAndDeliveryDate(zip)` and render ETA |
| `BlueDart-service.js` | Keep for ETA only; do not overload for state autofill unless backend extends response |

---

## 6. Impact on bugs / QA

| Scenario | Current result |
|----------|----------------|
| Enter pincode `700001` | State stays whatever user picked / first option; city empty until typed |
| Pick wrong state for pincode | Address still saves |
| Expect delivery date on address | Nothing from BlueDart (not called) |
| Expect delivery date on payment | Import present; **no call / no UI** |

---

## 7. Summary (one line)

**Coding problem:** Zip only updates `zipcode` state; state comes from a one-time `/state_list` load; there is no pincode→state/city API usage; BlueDart exists for shipping ETA but is unused and would not fill the state dropdown anyway.

---

*End of coding problem document*
