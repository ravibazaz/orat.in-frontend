import { localAxios, privateAxios } from "./Axios";

export const homeProducts = async (data) => {
  const response = await localAxios
    .get("home_products", data)
    .then((response) => response.data);
  return response;
};

export const products_list = async (params) => {
  try {
    const response = await localAxios.get("/products", { params });
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

export const productColor = (data) => {
  return localAxios
    .post("/product-color", data)
    .then((response) => response.data);
};

export const productSize = (data) => {
  return localAxios
    .post("/product-size", data)
    .then((response) => response.data);
};

export const occassionList = (data) => {
  return localAxios
    .post("/occassion_list", data)
    .then((response) => response.data);
};

export const productDetails = (id) => {
  return localAxios
    .get(`/single-product/${id}`)
    .then((response) => response.data);
};

/*
 * Size/price data for a product card: resolves to { productvariants: [...] } (same fields
 * as productDetails(id).productvariants). Calls made within ~15ms are sent as ONE request
 * (product_card_prices) and results are remembered for this visit, so a page with 60 cards
 * makes 1 request instead of 60, and rows showing the same products share it.
 */
const cardInfoCache = new Map();
let cardInfoQueue = new Map();
let cardInfoTimer = null;

const flushCardInfo = () => {
  cardInfoTimer = null;
  const queue = cardInfoQueue;
  cardInfoQueue = new Map();
  const ids = [...queue.keys()];
  for (let i = 0; i < ids.length; i += 100) {
    const chunk = ids.slice(i, i + 100);
    localAxios
      .post("/product_card_prices", { ids: chunk })
      .then((response) => {
        const data = response.data?.data || {};
        chunk.forEach((id) => queue.get(id).resolve(data[id] || {})); // {} = card falls back to product.price
      })
      .catch((error) => {
        chunk.forEach((id) => {
          cardInfoCache.delete(id); // allow a retry next time
          queue.get(id).reject(error);
        });
      });
  }
};

export const productCardInfo = (id) => {
  const key = String(id);
  if (cardInfoCache.has(key)) return cardInfoCache.get(key);
  const promise = new Promise((resolve, reject) => cardInfoQueue.set(key, { resolve, reject }));
  cardInfoCache.set(key, promise);
  if (!cardInfoTimer) cardInfoTimer = setTimeout(flushCardInfo, 15);
  return promise;
};

export const recentproductList = async (params) => {
  
  
  try {
    const response = await localAxios.post("/home_recent_products", { params });
    //console.log("home recent products", response.data);
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};
export const homeweddingtaleList = (data) => {
  return localAxios
    .post("/home_wedding_tale", data)
    .then((response) => response.data);
};
export const homedesignerdiscountList = (data) => {
  return localAxios
    .post("/home_designer_discount", data)
    .then((response) => response.data);
};
export const homedesignerhighlightList = (data) => {
  return localAxios
    .post("/home_highlight_designer", data)
    .then((response) => response.data);
};
export const homedesignerhighlightSpotList = (data) => {
  return localAxios
    .post("/home_highlight_designer_spot", data)
    .then((response) => response.data);
};
export const homedesignersareeList = (data) => {
  return localAxios
    .post("/home_designer_saree", data)
    .then((response) => response.data);
};
export const homeeidpicksList = (data) => {
  return localAxios
    .post("/home_eid_picks", data)
    .then((response) => response.data);
};
export const homehandpicksList = (data) => {
  return localAxios
    .post("/home_handpicked_designer", data)
    .then((response) => response.data);
};
export const giftaidList = (data) => {
  return localAxios
    .get("/giftcards_list", data)
    .then((response) => response.data);
};
export const giftDetails = (id) => {
  return localAxios.get(`/giftdetails/${id}`).then((response) => response.data);
};
// Checkout step 1: server creates the Razorpay order (amount computed from the cart on the server)
export const createPaymentOrder = () => {
  return privateAxios
    .post("/create_payment_order", {})
    .then((response) => response.data);
};
// Admin dashboard → Payments: tell the server a payment failed or the window was closed (never blocks checkout)
export const reportPaymentAttempt = (razorpayOrderId, status, reason) => {
  return privateAxios
    .post("/payment_attempt_status", { razorpay_order_id: razorpayOrderId, status, reason })
    .catch(() => {});
};
// Checkout step 2: server verifies the Razorpay payment, then places the order
export const placeorder = (data) => {
  return privateAxios
    .post("/place_order", data)
    .then((response) => response.data);
};
export const searchDetails = (data) => {
  return localAxios
    .post("/search_products", data)
    .then((response) => response.data);
};
export const addCustomTailored = (data) => {
  return privateAxios
    .post("/add_custom_tailored", data)
    .then((response) => response.data);
};
export const addDontKnowCustomTailored = (data) => {
  return privateAxios
    .post("/add_custom_tailored_dontknow", data)
    .then((response) => response.data);
};
export const addBookAppointment = (data) => {
  return privateAxios
    .post("/add_query_management", data)
    .then((response) => response.data);
};

export const getBookAppointmentImage = () => {
  return localAxios
    .get("/book_appointment_image")
    .then((response) => response.data);
};

export const getProductPageBanner = () => {
  return localAxios
    .get("/product-page-banner")
    .then((response) => response.data);
};
export const getReadyToShipProducts = (data) => {
  return localAxios
    .post("/readytoship_products", data)
    .then((response) => response.data);
};
export const getProductColorImage = (data) => {
  return localAxios
    .post("/get_productcolor_images", data)
    .then((response) => response.data);
};

export const best_seller = () => {
  return localAxios.get("/best-sellers").then((response) => response.data);
};

export const bestSellingProducts = () => {
  return localAxios
    .get("/best-selling-products")
    .then((response) => response.data);
};

export const productColorsWithImage = () => {
  return localAxios
    .get("/product-colors-with-image")
    .then((response) => response.data);
};

export const getBestSellerBanner = () => {
  return localAxios
    .get("/best-seller-banner")
    .then((response) => response.data);
};

export const getEditList = () => {
  return localAxios
    .get("/edit_list")
    .then((response) => response.data);
};

// Filter sheet counts for the current listing (campaign, designer, ...) + its price range
export const productFilterCounts = (params) => {
  return localAxios
    .get("/products-filter-counts", { params })
    .then((response) => response.data);
};
