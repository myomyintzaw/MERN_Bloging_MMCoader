import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PageLoader from "../../Components/PageLoader";

function TagLan() {
    const [tag, setTag] = useState([]);
    const [lang, setLang] = useState([]);
    const [loader, setLoader] = useState(true);

    useEffect(() => {
        axios.get("/get-taglang").then((d) => {
            setLoader(false);
            setTag(d.data.tags);
            setLang(d.data.langs);
        });
    }, []);
    return (
        <>
            {loader && <PageLoader />}
            {!loader && (
                <>
                    <div className="bg-card p-3 mt-4">

                        <h5 className="text-primary">Tags</h5>
                        {
                            tag.map(d => (
                                <Link key={d._id} to={`/articles?tag=${d._id}`} className="btn btn-sm btn-dark mt-1">{d.name} </Link>
                            ))
                        }
                        {/* <Link key={d._id} to={`/article?tag=${d.slug}`} className="btn btn-sm btn-dark mt-1">{d.name} </Link> */}
                    </div>


                    <div className="bg-card p-3 mt-4">
                        <h5 className="text-primary">Programming</h5>

                        {
                            lang.map(L => (
                                <Link key={L._id} to={`/articles?language=${L._id}`} className="btn btn-sm btn-dark mt-1">{L.name} </Link>
                            ))
                        }
                        {/* <Link key={L._id} to={`/article?lang=${L.slug}`} className="btn btn-sm btn-dark mt-1">{L.name} </Link> */}
                    </div>
                </>
            )}

        </>
    )
}

export default TagLan