import { Link, useNavigate, useSearchParams } from "react-router-dom"
import Master from "./Layout/Master"
import { useEffect, useState } from "react"
import axios from "axios";
import host from '../data/data';
import PageLoader from "../Components/PageLoader";

const AllArticlePage = () => {
    const [loader, setLoader] = useState(true);
    const [tags, setTags] = useState([]);
    const [langs, setLangs] = useState([]);

    const [selectedTag, setSelectedTag] = useState('');
    const [selectedLang, setSelectedLang] = useState('');
    const [searchTitle, setSearchTitle] = useState('');

    const [articles, setArticles] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPage, setTotalpage] = useState('');

    //hooks
    const go = useNavigate();
    const [searchParams] = useSearchParams();
    console.log(searchParams.get("title"));

    const titleQuery = searchParams.get("title") ? searchParams.get("title") : "";
    const tagQuery = searchParams.get("tag") ? searchParams.get("tag") : "";
    const languageQuery = searchParams.get("language") ? searchParams.get("language") : "";

    const queryStringApi = `?title=${titleQuery}&tag=${tagQuery}&language=${languageQuery}`;

    useEffect(() => {
        getData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [queryStringApi, page]);

    const getData = async () => {
        const promises = [];
        promises.push(await axios.get("/get-taglang"));
        promises.push(await axios.get("/articles" + queryStringApi + `&page=${page}`));
        Promise.all(promises).then((res) => {
            // console.log(res[0]);
            setLoader(false);
            setTags(res[0].data.tags);
            setLangs(res[0].data.langs);
            setArticles(res[1].data.articles);
            setTotalpage(res[1].data.totalPage);

        });

    };

    //search
    const renderSearch = () => {
        setPage(1);
        go(`/articles?title=${searchTitle}&tag=${selectedTag}&language=${selectedLang}`);
    }

    return (
        <Master>

            <div className="mt-4">
                <input
                    defaultValue={searchTitle} onChange={(e) => setSearchTitle(e.target.value)}
                    placeholder="Search Blog..."
                    type="text"
                    className="btn btn-secondary"
                />

                <select defaultValue={selectedTag} onChange={(e) => setSelectedTag(e.target.value)} className="btn btn-secondary  m-1">
                    <option value="">Tags </option>
                    {tags.map((d) => (
                        <option key={d._id} value={d._id}>{d.name}</option>
                    ))}
                </select>

                <select defaultValue={selectedLang} onChange={(e) => setSelectedLang(e.target.value)} className="btn btn-secondary m-1">
                    <option value="">Languages</option>
                    {langs.map((d) => (
                        <option key={d._id} value={d._id}>{d.name}</option>
                    ))}
                </select>

                <button onClick={renderSearch} className="btn btn-danger m-1">Search</button>

            </div>


                    {loader && <PageLoader/>}
                    {!loader && <>

     <div className="mt-4 blog-list">
                <div className="row p-0 m-0">

                    {
                        articles.map(a => (
                            <div key={a._id} className="col-6  pl-0 mt-4">
                                <Link to={`/article/${a._id}`} className="rounded bg-card">
                                    {/* <img
                    className="rounded"
                    src="images/5.webp"
                    style={{ width: "100%" }}
                    alt=""
                  /> */}
                                    <img className="rounded" src={`${host.host}/images/${a.image}`} style={{ width: "100%" }} alt="" />
                                    <div className="p-4 text-white">
                                        <h4 className="text-white">
                                            {/* Laravel Developer တစ်ယောက်ဖြစ်ဖို့{" "} */}
                                            {a.title}
                                        </h4>
                                        <div className="d-flex justify-content-between">
                                            <button className="btn btn-dark">
                                                <span className="text-success">
                                                    <i className="bx bx-happy-heart-eyes" />
                                                </span>{" "}
                                                : {a.view_count}
                                            </button>
                                            <button className="btn btn-dark">
                                                <span className="text-success">
                                                    <i className="bx bx-heart" />
                                                </span>{" "}
                                                : {a.like_count}
                                            </button>
                                            <button className="btn btn-dark">
                                                <span className="text-success">
                                                    <i className="bx bx-message-square-dots" />
                                                </span>{" "}
                                                : {a.comment_count}
                                            </button>
                                        </div>
                                    </div>
                                </Link>
                            </div>
                        ))
                    }





                </div>

                {/* paginate */}
                <div className="row">
                    <div className="col-12">
                        <div className="d-flex justify-content-center">
                            <button disabled={page == totalPage ? true : false} onClick={() => setPage(page + 1)} className="btn btn-primary">
                                <i className="bx bx-down-arrow-alt"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
                    </>}

       

        </Master>
    )
}

export default AllArticlePage