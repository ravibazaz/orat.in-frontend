import React, { useState, useEffect, useRef } from 'react';
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { categoryList } from '../services/General-service';
import { productColor, productSize, occassionList, getReadyToShipProducts } from '../services/Product-service';
import { useSearchParams } from 'react-router-dom';
import ReactSlider from 'react-slider';

//         Number(searchParams.get('max_price')) || max
//     ]);
//     const [categoryArr, setCategoryArr] = useState([]);
//     const [colorArr, setColorArr] = useState([]);
//     const [sizeArr, setSizeArr] = useState([]);
//     const [occassionArr, setOccassionArr] = useState([]);
//     const [categories, setcategories] = useState([]);
//     const [readyProducts, setreadyProducts] = useState([]);
//     const [searchTerm, setSearchTerm] = useState('');
//     const [searchColor, setSearchColor] = useState('');
//     const [searchSize, setSearchSize] = useState('');
//     const [searchOccassion, setSearchOccassion] = useState('');

//     // Fetch data
//     useEffect(() => {
//         const fetchData = async () => {
//             try {
//                 categoryList('').then(data => setCategoryArr(data.data));
//                 productColor('').then(data => setColorArr(data.data));
//                 productSize('').then(data => setSizeArr(data.data));
//                 occassionList('').then(data => setOccassionArr(data.data));
//                 getReadyToShipProducts('').then(data => setreadyProducts(data?.data?.product_count));
//             } catch (error) {
//                 console.error('Error fetching data:', error);
//             }
//         };
//         fetchData();
//     }, []);

//     // Sync priceRange with URL query parameters
//     useEffect(() => {
//         const minPrice = Number(searchParams.get('min_price')) || min;
//         const maxPrice = Number(searchParams.get('max_price')) || max;
//         setPriceRange([minPrice, maxPrice]);
//     }, [searchParams, min, max]);

//     // Update searchParams when priceRange changes
//     useEffect(() => {
//         const newParams = new URLSearchParams(searchParams);
//         if (priceRange[0] !== min) {
//             newParams.set('min_price', priceRange[0]);
//         } else {
//             newParams.delete('min_price');
//         }
//         if (priceRange[1] !== max) {
//             newParams.set('max_price', priceRange[1]);
//         } else {
//             newParams.delete('max_price');
//         }
//         setSearchParams(newParams);
//     }, [priceRange, min, max, searchParams, setSearchParams]);

//     // Price handlers
//     const handleInputChange = (index, value) => {
//         const updated = [...priceRange];
//         updated[index] = Number(value) || 0;
//         if (index === 0 && updated[0] > updated[1]) updated[0] = updated[1];
//         if (index === 1 && updated[1] < updated[0]) updated[1] = updated[0];
//         setPriceRange(updated);
//         onChange?.({ min: updated[0], max: updated[1] });
//     };

//     const handleSliderChange = values => {
//         setPriceRange(values);
//         onChange?.({ min: values[0], max: values[1] });
//     };

//     // Search handlers
//     const handleSearchChange = type => e => {
//         const setters = {
//             category: setSearchTerm,
//             color: setSearchColor,
const Filter = ({ min = 0, max = 50000, onChange }) => {
    const filterRef = useRef(null);
    const [searchParams, setSearchParams] = useSearchParams();
    const [priceRange, setPriceRange] = useState([
        Number(searchParams.get('min_price')) || min,
        Number(searchParams.get('max_price')) || max
    ]);
    const [categoryArr, setCategoryArr] = useState([]);
    const [colorArr, setColorArr] = useState([]);
    const [sizeArr, setSizeArr] = useState([]);
    const [occassionArr, setOccassionArr] = useState([]);
    const [categories, setcategories] = useState([]);
    const [readyProducts, setreadyProducts] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [searchColor, setSearchColor] = useState('');
    const [searchSize, setSearchSize] = useState('');
    const [searchOccassion, setSearchOccassion] = useState('');

    // Fetch data
    useEffect(() => {
        const fetchData = async () => {
            try {
                categoryList('').then(data => setCategoryArr(data.data));
                productColor('').then(data => setColorArr(data.data));
                productSize('').then(data => setSizeArr(data.data));
                occassionList('').then(data => setOccassionArr(data.data));
                getReadyToShipProducts('').then(data => setreadyProducts(data?.data?.product_count));
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };
        fetchData();
    }, []);

    // Sync priceRange with URL query parameters
    useEffect(() => {
        const minPrice = Number(searchParams.get('min_price')) || min;
        const maxPrice = Number(searchParams.get('max_price')) || max;
        setPriceRange([minPrice, maxPrice]);
    }, [searchParams, min, max]);

    // Debounce searchParams update for priceRange
    useEffect(() => {
        const timer = setTimeout(() => {
            const newParams = new URLSearchParams(searchParams);
            if (priceRange[0] !== min) {
                newParams.set('min_price', priceRange[0]);
            } else {
                newParams.delete('min_price');
            }
            if (priceRange[1] !== max) {
                newParams.set('max_price', priceRange[1]);
            } else {
                newParams.delete('max_price');
            }
            // Skip no-op updates — they were pushing a duplicate history entry
            // so the header ← needed two clicks to leave the category page.
            if (newParams.toString() === searchParams.toString()) return;
            setSearchParams(newParams, { replace: true });
        }, 1000); // 1000ms debounce
        return () => clearTimeout(timer);
    }, [priceRange, min, max, searchParams, setSearchParams]);

    // Price handlers
    const handleInputChange = (index, value) => {
        const numValue = Number(value);
        if (isNaN(numValue) || numValue < 0) return; // Basic validation
        const updated = [...priceRange];
        updated[index] = numValue;
        if (index === 0 && updated[0] > updated[1]) updated[0] = updated[1];
        if (index === 1 && updated[1] < updated[0]) updated[1] = updated[0];
        setPriceRange(updated);
        onChange?.({ min: updated[0], max: updated[1] });
    };

    const handleSliderChange = values => {
        setPriceRange(values);
        onChange?.({ min: values[0], max: values[1] });
    };

    // Search handlers
    const handleSearchChange = type => e => {
        const setters = {
            category: setSearchTerm,
            color: setSearchColor,
            size: setSearchSize,
            occasion: setSearchOccassion
        };
        setters[type](e.target.value);
    };

    // Filter data based on search
    const filteredCategories = categoryArr.filter(data =>
        data.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    const filteredColor = colorArr.filter(data =>
        data.title.toLowerCase().includes(searchColor.toLowerCase())
    );
    const filteredSize = sizeArr.filter(data =>
        data.size.toLowerCase().includes(searchSize.toLowerCase())
    );
    const filteredOccassion = occassionArr.filter(data =>
        data.title.toLowerCase().includes(searchOccassion.toLowerCase())
    );

    // Filter change handlers
    const handleFilterChange = (type, id, paramKey) => {
        const currentIds = searchParams.get(paramKey)?.split('-') || [];
        if (!currentIds.includes(String(id))) {
            searchParams.set(paramKey, [...currentIds, id].join('-'));
            if (type === 'category') setcategories([...categories, id]);
        } else {
            searchParams.set(paramKey, currentIds.filter(item => item !== String(id)).join('-'));
            if (type === 'category') setcategories(categories.filter(item => item !== id));
        }
        setSearchParams(searchParams);
    };

    const handleReadyToShip = () => {
        searchParams.set('ready_to_ship', searchParams.get('ready_to_ship') === '1' ? '0' : '1');
        setSearchParams(searchParams);
    };

    // Render checkbox list
    const renderCheckboxList = (title, items, type, search, paramKey) => {
        // Get selected IDs from URL params
        const selectedIds = searchParams.get(paramKey)?.split('-').map(id => String(id)) || [];

        // Custom fixed order for sizes
        const sizeOrder = ['S', 'M', 'L', 'XL', '2XL', '3XL'];

        // Sort items: for size filter use fixed visual order, otherwise keep original
        const sortedItems = type === 'size'
            ? [...items].sort((a, b) => {
                const aLabel = (a.size || a.title || '').toUpperCase();
                const bLabel = (b.size || b.title || '').toUpperCase();
                const aIndex = sizeOrder.indexOf(aLabel);
                const bIndex = sizeOrder.indexOf(bLabel);

                // Known sizes follow our fixed order; unknown stay at end
                const safeAIndex = aIndex === -1 ? Number.MAX_SAFE_INTEGER : aIndex;
                const safeBIndex = bIndex === -1 ? Number.MAX_SAFE_INTEGER : bIndex;
                return safeAIndex - safeBIndex;
            })
            : items;

        return (
            <div className="CheckboxList">
                <h5 className={`CheckboxListTitle demi-bold ${title === 'Category' ? 'category_fil' : ''}`}>
                    {title}
                </h5>

                {search !== undefined && (
                    <div className="CheckboxListSearch">
                        <input
                            type="text"
                            value={search}
                            onChange={handleSearchChange(type)}
                            placeholder="Search"
                        />
                    </div>
                )}
                <div className="CheckboxListOptions layout row align-start wrap">
                    {sortedItems.map(data => (
                        <div key={data.id} className="flex xs12 CheckboxColorOptions">
                            <div className="PslCheckbox flex">
                                <label>
                                    <input
                                        type="checkbox"
                                        name={`${type}Ids`}
                                        className="PslCheckboxInput"
                                        checked={selectedIds.includes(String(data.id))}
                                        onChange={() => handleFilterChange(type, data.id, paramKey)}
                                    />
                                    <span
                                        className="PslCheckboxCheckmark"
                                        style={type === 'color' ? { background: data.color, borderColor: data.color } : {}}
                                    />
                                    <span className="PslCheckboxText m-l-5 m-r-5 ellipsis p2">{data.title || data.size}</span>
                                    {/* <span className="PslCheckboxCount p2">({data.products_count})</span> */}
                                </label>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="CheckboxListFooter layout align-center">
                    <button className="btn-icon orat-color" />
                </div>
            </div>
        );
    };

    const shippingTimes = [
        '48 Hours', '7 Days', '10 Days', '1-2 Weeks',
        '2-3 Weeks', '3-4 Weeks', '4-5 Weeks', 'Above 5 Weeks'
    ];

    // Page scroll moves products and the filter together.
    // The filter shifts up just enough to reveal the rest of its content.
    // No inner scrollbar on the left panel.
    useEffect(() => {
        const sidebar = filterRef.current;
        if (!sidebar) return;

        const mq = window.matchMedia('(min-width: 960px)');
        const topGap = 120;
        const bottomGap = 16;
        let frame = 0;
        let staticDocTop = 0;
        let measuring = false;
        let followOffset = 0;
        let lastScrollY = window.scrollY;

        const measureStaticTop = () => {
            const prev = {
                position: sidebar.style.position,
                top: sidebar.style.top,
                transform: sidebar.style.transform,
            };
            sidebar.style.position = 'relative';
            sidebar.style.top = '0px';
            sidebar.style.transform = 'none';
            staticDocTop = sidebar.getBoundingClientRect().top + window.scrollY;
            sidebar.style.position = prev.position;
            sidebar.style.top = prev.top;
            sidebar.style.transform = prev.transform;
        };

        const update = () => {
            frame = 0;
            const scrollY = window.scrollY;
            const delta = scrollY - lastScrollY;
            lastScrollY = scrollY;

            if (!mq.matches) {
                followOffset = 0;
                sidebar.style.transform = '';
                return;
            }

            const parent = sidebar.parentElement;
            const available = window.innerHeight - topGap - bottomGap;
            const sidebarHeight = sidebar.offsetHeight;
            const hidden = sidebarHeight - available;

            if (!parent || hidden <= 1) {
                followOffset = 0;
                sidebar.style.transform = 'none';
                return;
            }

            // Scroll down reveals the lower filters. Scroll up, from anywhere
            // in the product list, brings the top of the filter back.
            followOffset = Math.max(0, Math.min(hidden, followOffset + delta));

            const naturalTop = staticDocTop - scrollY;
            if (naturalTop >= topGap - 1) {
                followOffset = 0;
            }

            const parentBottom = parent.getBoundingClientRect().bottom;
            const pushedUp = Math.max(0, topGap + sidebarHeight - parentBottom);
            const offset = Math.max(0, followOffset - pushedUp);

            sidebar.style.transform = offset > 0 ? `translate3d(0, ${-Math.round(offset)}px, 0)` : 'none';
        };

        const requestUpdate = () => {
            if (frame) return;
            frame = window.requestAnimationFrame(update);
        };

        measureStaticTop();
        update();

        const onResize = () => {
            if (measuring) return;
            measuring = true;
            measureStaticTop();
            measuring = false;
            requestUpdate();
        };

        window.addEventListener('scroll', requestUpdate, { passive: true });
        window.addEventListener('resize', onResize);
        mq.addEventListener?.('change', onResize);

        const resizeObserver = new ResizeObserver(onResize);
        resizeObserver.observe(sidebar);

        return () => {
            window.removeEventListener('scroll', requestUpdate);
            window.removeEventListener('resize', onResize);
            mq.removeEventListener?.('change', onResize);
            resizeObserver.disconnect();
            if (frame) window.cancelAnimationFrame(frame);
            sidebar.style.transform = '';
        };
    }, []);

    return (
        <div className="FilterContainer" ref={filterRef}>
            <div className="Filter">
                <div className="Breadcrumbs layout align-center">
                    <a href="" className="orat-color-hover ellipsis">Home</a>
                    <MdOutlineKeyboardArrowRight className="m-l-5 m-r-5" />
                    <a href="" className="ellipsis">Sale</a>
                </div>

                <div className="FilterContent">
                    {/* Ready to Ship */}
                    <div className="CheckboxList">
                        <div className="CheckboxListOptions layout row align-start wrap">
                            <div className="flex xs12 CheckboxColorOptions">
                                <div className="PslCheckbox flex">
                                    <label>
                                        <input
                                            type="checkbox"
                                            name="ready_to_ship"
                                            className="PslCheckboxInput"
                                            checked={searchParams.get('ready_to_ship') === '1'}
                                            onChange={handleReadyToShip}
                                        />
                                        <span className="PslCheckboxCheckmark" />
                                        <span className="PslCheckboxText m-l-5 m-r-5 ellipsis p2">Ready To Ship</span>
                                        {/* <span className="PslCheckboxCount p2">({readyProducts})</span> */}
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Occasion Filter (temporarily disabled as per requirement: NEW -> ETERNAL KNOT) */}
                    {/*
                    <div className="CheckboxList">
                        <h3 className="demi-bold mt-3" style={{ fontWeight: '700' }}>NEW</h3>
                        {renderCheckboxList('SHOP BY OCCASION', filteredOccassion, 'occasion', searchOccassion, 'occasion_ids')}
                    </div>
                    */}

                    {/* Category Filter */}
                    {renderCheckboxList('Category', filteredCategories, 'category', searchTerm, 'category_ids')}

                    {/* Size Filter */}
                    {renderCheckboxList('Size', filteredSize, 'size', undefined, 'size_ids')}

                    {/* Color Filter */}
                    {renderCheckboxList('Color', filteredColor, 'color', undefined, 'color_ids')}



                    {/* Price Filter */}
                    <div className="PriceFilterContainer CheckboxList my-4">
                        <h5 className="demi-bold mb-3">Price</h5>
                        <div className="layout">
                            <div className="flex xs5">
                                <p className="m-b-5">Min</p>
                                <div className="layout align-center">
                                    ₹
                                    <input
                                        type="text"
                                        value={priceRange[0]}
                                        onChange={e => handleInputChange(0, e.target.value)}
                                        min={min}
                                        max={priceRange[1]}
                                        className="full-width p2"
                                    />
                                </div>
                            </div>
                            <div className="flex xs6 offset-xs1">
                                <p className="m-b-5">Max</p>
                                <div className="layout align-center">
                                    ₹
                                    <input
                                        type="text"
                                        value={priceRange[1]}
                                        onChange={e => handleInputChange(1, e.target.value)}
                                        min={priceRange[0]}
                                        max={max}
                                        className="full-width p2"
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="m-t-10">
                            <ReactSlider
                                className="horizontal-slider"
                                thumbClassName="example-thumb"
                                trackClassName="example-track"
                                value={priceRange}
                                min={min}
                                max={max}
                                onChange={handleSliderChange}
                                ariaLabel={['Lower thumb', 'Upper thumb']}
                                pearling
                                minDistance={1}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Filter;