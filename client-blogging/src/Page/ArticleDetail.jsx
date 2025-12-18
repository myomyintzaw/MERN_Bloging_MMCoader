import React, { useContext, useEffect, useState } from 'react'
import Master from './Layout/Master'
import PageLoader from '../Components/PageLoader';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import host from '../data/data';
import { toast } from 'react-toastify';
import BtnLoader from '../Components/BtnLoader';
import moment from 'moment';
import AuthContext from '../Context/AuthContext';

const ArticleDetail = () => {
    const [loader, setLoader] = useState(true);
    const [article, setArticle] = useState({});

    //comment
    const [comment, setComment] = useState('');
    const [commentLoader, setCommentLoader] = useState(false);
    const [comments, setComments] = useState([]);

    const params = useParams();
    const { authUser } = useContext(AuthContext);

    // const Authconext=useContext(AuthContext);
    // console.log(Authconext);


    console.log(params);
    useEffect(() => {
        axios.get("/article/" + params.id).then((d) => {
            setLoader(false);
            setArticle(d.data.article);
            setComments(d.data.comments);
        });
    }, [params]);

    const storeComment = () => {
        setCommentLoader(true);
        axios.post("/article/comment", { comment, article_id: article._id }).then((d) => {
            setCommentLoader(false);
            if (d.data == 'not_auth') {
                toast.error("Please Login first");
                return;
            }
            // console.log(d.data);
            setComment("");
            const createComment = {
                ...d.data,
                user: { username: authUser.username },
            };
            // console.log(d.data);
            setComments([createComment, ...comments]);
            toast.success("Comment Created.");
        });
    };

    const like = () => {
        axios.post('/article/like', { article_id: article.id }).then((d) => {
            if (d.data == 'success') {
                setArticle({ ...article, like_count: article.like_count + 1 });
                toast.success("Liked!");
            }
        })
    }

    return (
        <Master>
            {loader && <PageLoader />}
            {!loader && (
                <>

                    <div>
                        <img src={`${host.host}/images/${article.image}`} className='w-100' />
                        <h3 className='text-white'>{article.title}</h3>
                        <div className='card p-2 bg-dark'>
                            <div className='d-flex justify-content-between'>

                                <div>
                                    Tags:
                                    <div>
                                        {article.tags.map((d) => (
                                            <span key={d._id} className='badge badge-danger'>{d.name}</span>
                                        ))}

                                    </div>
                                    Languages:
                                    <div>
                                        {article.languages.map((L) => (
                                            <span key={L._id} className='badge badge-primary'>{L.name}</span>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <div><button onClick={like} className='btn btn-sm btn-danger'>
                                        <i className='bx bxs-heart'></i></button>:{article.like_count}
                                    </div>
                                    <div>Comment :{article.comment_count}</div>
                                    <div>View :{article.view_count}</div>
                                </div>

                            </div>



                        </div>
                        <div className='text-white mt-3' dangerouslySetInnerHTML={{ __html: article.description }}>
                        </div>
                    </div>
                    <div className='card bg-dark'>
                        {/* create comment */}
                        <textarea value={comment} onChange={(e) => setComment(e.target.value)} className='form-control' placeholder="enter comment"></textarea>
                        <div className='mt-2'><button disabled={commentLoader} onClick={storeComment} className='btn btn-primary'>{commentLoader && <BtnLoader />}  Create Comment</button></div>

                        {/* list comment */}
                        <h4 className='p-0 m-0 mt-3 text-white'>Comment List:</h4>
                        <ul className='list-group'>
                            {
                                comments.map((d) => (
                                    <li key={d._id} className='list-group-item mt-1'>
                                        <div>
                                            <b>{d.user.username}</b>
                                            <small className='text-muted ml-1'>{moment(d.createAt).fromNow()}</small>
                                        </div>
                                        <div className='mt-2'>
                                            {d.comment}
                                        </div>
                                    </li>

                                ))
                            }

                            {/* <li className='list-group-item'>comment</li> */}
                        </ul>
                    </div>
                </>
            )}

        </Master>
    )
}

export default ArticleDetail