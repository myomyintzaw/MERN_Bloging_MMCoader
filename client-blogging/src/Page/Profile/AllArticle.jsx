import axios from 'axios';
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import PageLoader from '../../Components/PageLoader';
import { ImBin } from "react-icons/im";
import { CiEdit } from 'react-icons/ci';
import { toast } from 'react-toastify';

const AllArticle = () => {
    const [page, setPage] = useState(1);
    const [article, setArticle] = useState([]);
    const [loader, setLoader] = useState(true);
    const [totalPage, setTotalPage] = useState(null);
    const [reomvenum, setremovenum] = useState();

    // setLoader(true);
    useEffect(() => {
        // axios.get("/auth/article?page=" + page)
            axios.get(`/auth/article?page=${page}`)
        .then((d) => {
            setLoader(false);
            setArticle(d.data.article);
            console.log(d.data.article);
            setTotalPage(d.data.total_page);
            setremovenum(d.data.current_page);

        });
    }, [page,]);


    // useEffect(() => {
    //     const takeData = async () => {
    //         try {
    //             setLoader(true);

    //             const [listRes, articleRes] = await Promise.all([
    //                 axios.get(`/auth/article?page=${page}`),
    //                 axios.delete(`/auth/article/${id}`)
    //             ]);

    //             setLoader(false);

    //             // From list response
    //             setArticle(listRes.data.article);
    //             setTotalPage(listRes.data.total_page);

    //             // From article response
    //                 setPage(res.data);
    //             if (articleRes.data === "delete") {
    //                 toast.warning("Article Deleted");
    //                 return;
    //             }

    //             if (articleRes.data.error) {
    //                 toast.error("Something went wrong");
    //             }

    //         } catch (err) {
    //             setLoader(false);
    //             toast.error("Server Error");
    //             console.error(err);
    //         }
    //     };

    //     takeData();
    // }, [page, id]);


    // useEffect(() => {
    //     const takeData = async () => {
    //         try {
    //             const promises = [];
    //             // promises.push(await axios.get("/auth/article?page=" + page));
    //             // promises.push(await axios.delete("/auth/article/" + id));
    //           promises.push(await axios.get(`/auth/article?page=${page}`));
    //           promises.push(await axios.delete(`/auth/article/${id}`));

    //             // axios.get("/auth/article?page=" + page).then((d) => {});
    //             Promise.all(promises).then((res) => {
    //                 setLoader(false);
    //                 setArticle(res.data.article);
    //                 console.log(res.data.article);
    //                 setTotalPage(res.data.total_page);


    //                 // axios.delete('/auth/article/' + id).then((d) => {    });
    //                 console.log(res.data);
    //                 setPage(res.data);

    //                 if (res.data == "delete") {
    //                     toast.warning("Article Deleted");
    //                     return;
    //                 }
    //                 toast.error("Wrong Something");


    //             });

    //         } catch (err) {
    //             setLoader(false);
    //             toast.error("Server Error");
    //             console.error(err);
    //         }
    //     };
    //     takeData();
    // }, [page, id]);



    // const id = reomve;
    const destory = (id) => {
        axios.delete('/auth/article/' + id).then((d) => {
            console.log(d.data);

            // setPage(page);
            // setremove(null);
            if (d.data === "delete") {
                // Re-fetch current page
                fetchPage()
                toast.warning("Article Deleted");
                return;
            }
            // else{
            toast.error("Wrong Something");
            // }

        },);
    };


    const fetchPage = () => {
        axios.get(`/auth/article?page=${reomvenum}`)
            .then(res => {
                const current_page = parseInt(res.data.current_page);
                setPage(current_page);
                setTotalPage(res.data.total_page);
                setArticle(res.data.article);
            }).catch(err => console.error(err));
    };



    return (
        <>
            {loader && <PageLoader />}
            {!loader && (
                <div className='row mt-5'>
                    {article.map((ar) => (

                        <div key={ar._id} className='col-12 mt-2'>
                            <div className='card bg-dark d-flex flex-row'>
                                {/* <img src='https://i.ibb.co/r02t4Nz/4dd01134bceb.jpg' className='w-50' /> */}
                                <img src={"http://localhost:3000/images/" + ar.image} className='w-50' />

                                <div className='ml-2 p-3'>
                                    <h3 className='text-white'>{ar.slug}</h3>
                                    <div className='d-flex flex-column'>
                                        <div>
                                            <b>Like Count:</b>
                                            <span className='text-danger'>{ar.like_count}</span>
                                        </div>

                                        <div>
                                            <b>View Count:</b>
                                            <span className='text-danger'>{ar.view_count}</span>
                                        </div>

                                        <div>
                                            <b>Comment Count:</b>
                                            <span className='text-danger'>{ar.comment_count}</span>
                                        </div>
                                    </div>
                                    <div className='flex justify-between items-center '>
                                        <Link className='btn btn-secondary  mt-5'>View</Link>
                                        <Link to={`/article/edit/${ar._id}`} className='btn btn-success mt-5'>Edit<CiEdit size={23} /></Link>


                                        {/* <Link to="" className='btn btn-danger mt-5' onClick={() => setremove(ar._id)}><ImBin /></Link> */}
                                        <Link to="" className='btn btn-danger mt-5' onClick={() => destory(ar._id)}><ImBin /></Link>

                                    </div>
                                </div>

                            </div>

                        </div>

                    ))}


                    {/* load more */}
                    <div className='col-12 col-sm-12 mt-5'>
                        <div className='d-flex justify-content-center'>
                            <button disabled={page <= totalPage ? false : true} className='btn btn-info' onClick={() => setPage(page + 1)}>Load more</button>

                        </div>
                    </div>

                </div>

            )}
        </>

    );
};

export default AllArticle;