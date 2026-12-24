// import logo from './logo.svg';
import { BrowserRouter as Router, Route, Routes, useLocation, useNavigationType } from 'react-router-dom';
import { lazy, Suspense, useEffect, useRef } from 'react';
import Loader from './components/Loader';
import '../src/css/style.css';
import '../src/css/font.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from '../src/components/header';
import Footer from '../src/components/footer';
import Home from './pages/home';
import Mobilefooter from '../src/components/mobilefooter';
import { ToastContainer } from 'react-toastify';
import { startMediaAlt } from './utils/mediaAlt';
import { refreshRecentlyViewedFromApi } from './utils/refreshRecentlyViewed';
import { store } from './app/store';
import 'react-toastify/dist/ReactToastify.css';
// Load a page on demand. If its file is missing (a new version was deployed while this tab was
// open), reload once to get the new version instead of showing a blank page.
const lazyPage = (load) =>
  lazy(() =>
    load()
      .then((module) => {
        try { sessionStorage.removeItem("orat-chunk-reload"); } catch (e) { /* ignore */ }
        return module;
      })
      .catch((error) => {
        let reloaded = false;
        try { reloaded = sessionStorage.getItem("orat-chunk-reload") === "1"; } catch (e) { /* ignore */ }
        if (!reloaded) {
          try { sessionStorage.setItem("orat-chunk-reload", "1"); } catch (e) { /* ignore */ }
          window.location.reload();
          return new Promise(() => {});
        }
        throw error;
      })
  );

const Category = lazyPage(() => import(/* webpackPrefetch: true */ './pages/category'));
const Designers = lazyPage(() => import('./pages/designers'));
const Checkout = lazyPage(() => import(/* webpackPrefetch: true */ './pages/checkout'));
const Address = lazyPage(() => import('./pages/address'));
const Payment = lazyPage(() => import('./pages/payment'));
const Myaccount = lazyPage(() => import('./pages/myaccount'));
const Orderhistory = lazyPage(() => import('./pages/orderhistory'));
const Orderdetails = lazyPage(() => import('./pages/orderdetails'));
const Addaddress = lazyPage(() => import('./pages/addaddress'));
const Credits = lazyPage(() => import('./pages/credits'));
const Wishlist = lazyPage(() => import('./pages/wishlist'));
const Settings = lazyPage(() => import('./pages/settings'));
const Giftcards = lazyPage(() => import('./pages/giftcards'));
const Products = lazyPage(() => import('./pages/Products'));
const ProductDetails = lazyPage(() => import(/* webpackPrefetch: true */ './pages/ProductDetails'));
const BestSellers = lazyPage(() => import('./pages/BestSellers'));
const GiftcardsDetails = lazyPage(() => import('./pages/GiftcardsDetails'));
const ShippingInformation = lazyPage(() => import('./pages/cms/ShippingInformation'));
const TermsCondition = lazyPage(() => import('./pages/cms/TermsCondition'));
const ReturnExchange = lazyPage(() => import('./pages/cms/ReturnExchange'));
const PrivacyPolicy = lazyPage(() => import('./pages/cms/PrivacyPolicy'));
const Faq = lazyPage(() => import('./pages/cms/Faq'));
const AboutUs = lazyPage(() => import('./pages/cms/AboutUs'));
const HowToShop = lazyPage(() => import('./pages/cms/HowToShop'));
const Contact = lazyPage(() => import('./pages/cms/Contact'));
const OrderThankYou = lazyPage(() => import('./pages/OrderThankYou'));
const BookAppointment = lazyPage(() => import('./pages/BookAppointment'));
const Blogs = lazyPage(() => import('./pages/Blogs'));
const BlogDetails = lazyPage(() => import('./pages/BlogDetails'));
const PersonalDetails = lazyPage(() => import('./pages/PersonalDetails'));

// Component to handle scroll to top on route change
function ScrollToTop() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const prevKeyRef = useRef(null);

  useEffect(() => {
    const prevKey = prevKeyRef.current;
    if (prevKey) {
      try {
        sessionStorage.setItem(`scroll:${prevKey}`, String(window.scrollY || 0));
      } catch (e) {
        // ignore
      }
    }

    const nextKey = location.key;
    prevKeyRef.current = nextKey;

    if (navigationType === 'POP') {
      let y = 0;
      try {
        const raw = sessionStorage.getItem(`scroll:${nextKey}`);
        y = raw ? parseInt(raw, 10) : 0;
      } catch (e) {
        y = 0;
      }
      window.scrollTo({ top: Number.isFinite(y) ? y : 0, left: 0, behavior: 'auto' });
      return;
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [location.key, navigationType]);

  return null;
}

function App() {
  // Alt text set in admin → Media Library, applied to matching images on every page
  useEffect(() => { startMediaAlt(); }, []);
  // Saved "Recently viewed" products: refresh images (S3) and prices once per page load
  useEffect(() => { refreshRecentlyViewedFromApi(store); }, []);
  return (
        <Router basename="/">
        <ScrollToTop />
        <Header />
        <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar
        newestOnTop
        closeOnClick
        draggable={false}
        pauseOnHover={false}
        toastStyle={{ background: '#000000', color: '#ffffff', borderRadius: '4px' }}
      />
        {/* Pages are loaded on demand (code splitting); Home stays in the main bundle */}
        <Suspense fallback={<Loader />}>
        <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/category" element={<Category />} />
        <Route path="/designers" element={<Designers />} />
        <Route path="/products" element={<Products />} />
        {/* <Route path="/singleproduct/:id" element={<ProductDetails />} /> */}
        {/* Product page: /products/{slug} (e.g. /products/zahira). Old /products/productdetails/{id} links redirect to it. */}
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/products/productdetails/:id" element={<ProductDetails />} />
        <Route path="/giftdetails/:id" element={<GiftcardsDetails />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/address" element={<Address />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/myaccount" element={<Myaccount />} />
        <Route path="/orderhistory" element={<Orderhistory />} />
        <Route path="/orderdetails/:id" element={<Orderdetails />} />
        <Route path="/addaddress" element={<Addaddress />} />
        <Route path="/best-sellers" element={<BestSellers />} />
        <Route path="/credits" element={<Credits />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/giftcards" element={<Giftcards />} />   
        <Route path="/shipping-information" element={<ShippingInformation />} /> 
        <Route path="/how-to-shop" element={<HowToShop />} /> 
        <Route path="/contact" element={<Contact />} /> 
        <Route path="/return-and-exchange" element={<ReturnExchange />} />   
        <Route path="/terms-and-conditions" element={<TermsCondition />} />   
        <Route path="/privacy-cookie-policy" element={<PrivacyPolicy />} />   
        <Route path="/faqs" element={<Faq />} />  
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/book-appointment" element={<BookAppointment />} />
        <Route path="/ordersuccess/:id" element={<OrderThankYou />} /> 
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/blogdetails/:id" element={<BlogDetails />} /> 
        <Route path="/personalDetails" element={<PersonalDetails />} /> 
       
      </Routes>
        </Suspense>
      <MobileFooterWrapper />
     
    </Router>
    
  );
}

function MobileFooterWrapper() {
  const location = useLocation();
  const pathname = location?.pathname || "";
  // Hide only on wishlist; keep Home/Explore bar on product details
  const hide = pathname.startsWith("/wishlist");
  return hide ? null : <Mobilefooter />;
}

export default App;
