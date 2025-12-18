
import axios from "axios";
import { useEffect, useState } from "react";

import host from '../../data/data';
import { Link } from "react-router-dom";

const MostTrendingArticle = () => {
    const [article, setArticle] = useState([]);
    useEffect(() => {
        axios.get('/get-trending-article').then(d => {
            setArticle(d.data);
        })
    }, [])
    return (
        <div className="bg-card p-3 mt-4">
            <h5 className="text-primary"> Top Trending Articles</h5>
            <div className="row">
                {
                    article.map(d => (
                        <div key={d._id} className="col-6">
                            <Link to={`/article/${d._id}`} className="bg-dark rounded">
                                <img
                                    src={`${host.host}/images/${d.image}`}
                                    className="w-100 rounded"
                                />
                                <p className="text-white text-center p-2">{d.title}</p>
                            </Link>
                        </div>

                    ))
                }


            </div>
        </div>
    )
}

export default MostTrendingArticle