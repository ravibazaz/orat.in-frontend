import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { giftaidList } from '../services/Product-service';
import Footer from '../components/footer';
import Loader from "../components/Loader";
import { blogsList } from '../services/General-service';

const sanitizeText = (str) => {
    if (!str) return '';
    return str.replace(/\uFFFD/g, '');
};

function Blogs() {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);

    const getBlogsList = () => {
        blogsList({limit: 1000})
            .then((data) => {

                setBlogs(data.data);
                setLoading(false);
            })
            .catch((error) => {
                console.error("Error fetching blog list:", error);
                setLoading(false);
            });
    };

    useEffect(() => {
        getBlogsList();
    }, []);
    return (
        loading ? (
            <Loader />
        ) : (
            <>
                <div className='App other-page-top blogs-list-page'>
                    <div className="BreakPointContainer AppContent">
                        <div className="CategoryHeader layout justify-space-between align-center pt-3 pb-3 mb-3 gift-card-heading" style={{ borderBottom: '1px solid #212121', }}>
                            <div className="layout align-center">
                                <h4 className="CategoryTitle ellipsis demi-bold">Blogs </h4>
                                <p className="CategoryProductCount p5 font-normal m-t-5 m-l-5">  ({blogs.length > 0 && <>{blogs.length}</>} blogs)</p>
                            </div>
                        </div>
                        <div className="blogs-all-div">
                            <div id="main-content" className="blog-page">
                                <div className="container">
                                    <div className="row clearfix justify-content-center" >
                                        <div className="col-lg-8 col-md-12 left-box mb-2">
                                            {blogs.map((data, index) => (
                                                <div className="card single_post mb-2" key={index}>
                                                    <div className="body">
                                                        <div className="img-post">
                                                            <img loading="lazy" decoding="async" className="d-block img-fluid" src={data.blog_img} alt={sanitizeText(data.blog_title)}
                                                                onError={(e) => { e.currentTarget.parentElement.style.display = 'none'; }} />
                                                        </div>
                                                        <h3><Link to={`/blogdetails/${data.id}`}>{sanitizeText(data.blog_title)}</Link></h3>
                                                        <p>
                                                            {sanitizeText(data.blog_desc_list)}<span className="demi-bold p4 "> ...<Link to={`/blogdetails/${data.id}`}>Read More </Link></span>
                                                        </p>
                                                        <div className="read-more-txt demi-bold m-t-10">{data.blog_date}</div>
                                                    </div>
                                                    <div className="footer">
                                                        <div className="actions">
                                                            <Link to={`/blogdetails/${data.id}`} className="continue-reading-link blog-white-color text-decor-none d-flex items-center justify-center p5 blog-white-color  ls-2-0 font-medium text-uppercased">Continue Reading</Link>
                                                        </div>

                                                    </div>
                                                </div>
                                            ))
                                            }
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <Footer />
            </>
        )
    )
}


export default Blogs;