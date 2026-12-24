import React, { useState, useEffect } from 'react';
import Singleproductimg from '../components/SingleProductImg';
import { Link } from 'react-router-dom';
import Similar from '../components/similar';
import Complete from '../components/complete';
import Fatiz from '../components/fatiz';
import { useParams } from 'react-router-dom';
import { blogDetailsd } from '../services/General-service';
import Loader from "../components/Loader";
import Footer from '../components/footer';

const sanitizeText = (str) => {
    if (!str) return '';
    return str.replace(/\uFFFD/g, '');
};

function BlogDetails() {

    const { id } = useParams();
    const [blog, setBlog] = useState();
    const [loading, setLoading] = useState(true);
    const [html, setHTML] = useState({__html: ""});
    const getBlogDetails = () => {
        const blogDetails = {
            blog_id: id,
        }
        blogDetailsd(blogDetails).then((data) => {
            setBlog(data.data);
            setHTML({__html: sanitizeText(data.data.blog_long_desc)});
            setLoading(false);
        }).catch(() => {
            setLoading(false);
        });
    }

    useEffect(() => {
        getBlogDetails(id);
    }, [id])

    return (
        <>
            {
                loading ? (
                    <Loader />
                ) : (
                    <>
                        <div>
                            <div className="App other-page-top singleproductimg_mobile blog-details-page">
                                <div className="Product">
                                    <div className="ProductDetail BreakPointContainer">
                                        <div className="Breadcrumbs layout align-center">
                                            <div>
                                                <Link className="orat-color-hover ellipsis">Home</Link>
                                                <span className="m-l-5 m-r-5">&gt;</span>
                                            </div>
                                            <div>
                                                <span className="ellipsis">{sanitizeText(blog.blog_title)}</span>
                                            </div>
                                        </div>
                                        <div className="layout secpage">
                                            <div className="blog-single gray-bg">
                                                <div className="container">
                                                    <div className="row align-items-start justify-content-center">
                                                        <div className="col-lg-8 m-15px-tb ">
                                                            <article className="article">
                                                                <div className="article-img">
                                                                    <img loading="lazy" decoding="async" src={blog.blog_img} title="" alt="" />
                                                                </div>
                                                                <div className="article-title">
                                                                    <h2>{sanitizeText(blog.blog_title)}</h2>
                                                                    <div className="media">

                                                                        <div className="media-body">
                                                                            <label>ORAT</label>
                                                                            <span>{blog.blog_date}</span>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                                <div className="article-content">
                                                                    
                                                                    <div dangerouslySetInnerHTML={html} />
                                                                </div>

                                                            </article>

                                                        </div>

                                                    </div>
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
            }
        </>
    )
}
export default BlogDetails;