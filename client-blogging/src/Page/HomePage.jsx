import { useEffect, useState } from "react";
import Master from "./Layout/Master";
import axios from "axios";
import host from "../data/data";
import { Link } from "react-router-dom";
import PageLoader from "../Components/PageLoader";
const HomePage = () => {
  const [article, setArticle] = useState([]);
  const [mostComment, setMostComment] = useState({});
  const [loader, setLoader] = useState(true);

  useEffect(() => {
    axios.get('/get-latest-article').then((d) => {
      setLoader(false);
      setArticle(d.data.latest);
      setMostComment(d.data.mostComment);
      console.log(d.data);
    });
  }, [])
  return (

    <Master>

      <div className="mt-4">
        <input
          placeholder="Search Blog..."
          type="text"
          className="form-control rounded bg-card"
        />
      </div>
      {loader && <PageLoader />}
      {!loader && (
        <>
          {/* first blog */}
          <div className="mt-4">
            <div className="d-flex rounded bg-card">
              {/* <img
                style={{ width: 400 }}
                src="https://toka.b-cdn.net/wp-content/uploads/2022/01/black-man-looking-stock-market-exchange-information-computer-crypto-currency.png"
                className="rounded"
              /> */}
              <img
                style={{ width: 400 }}
                src={`${host.host}/images/${mostComment.image}`}
                className="rounded"
              />
              <Link to={`/article/${mostComment._id}`} className="p-3">
                {mostComment.tags.map((d) => (
                  <b key={d._id} className="text-warning">{d.name}</b>
                ))}
                <h3 className="text-white">{mostComment.title}</h3>
                <div className="text-muted" dangerouslySetInnerHTML={{ __html: mostComment.description.slice(0, 200) + "...", }}></div>

                {/* <div dangerouslySetInnerHTML={{__html:mostComment.description}}>
                  MERN Stackဆိုတာဘာလည်း ဘယ်လိုအလုပ်လုပ်တာလည်းအပြင် သူ့ကိုလေ့လာဖို့
                  road map ပါ တစ်ခါတည်းရှင်းပြပေးသွားမှာဖြစ်ပါတယ်။ MERN
                  Stackဆိုတာဘာလည်း ဘယ်လိုအလုပ်လုပ်တာလည်းအပြင် သူ့ကိုလေ့လာဖို့ road
                  map ပါ တစ်ခါတည်းရှင်းပြပေးသွားမှာဖြစ်ပါတယ်။ MERN Stackဆိုတာဘာလည်း
                  ဘယ်လိုအလုပ်လုပ်တာလည်းအပြင် သူ့ကိုလေ့လာဖို့ road map ပါ
                  တစ်ခါတည်းရှင်းပြပေးသွားမှာဖြစ်ပါတယ်။
                </div> */}

                <div className="d-flex justify-content-between">
                  <div>
                    <a href="" className="text-muted">
                      <i className="bx bx-user" />
                      <small>{mostComment.user.username}</small>
                    </a>
                  </div>
                  <div>
                    <a href="" className="text-muted">
                      <i className="bx bx-happy-heart-eyes" />
                      <small>{mostComment.view_count}</small>
                    </a>
                  </div>
                </div>
              </Link>
            </div>


          </div>

          <div className="mt-4 blog-list">
            <div className="row p-0 m-0">
              {
                article.map(a => (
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
              {/* <div className="col-6  pl-0 mt-4">
            <div className="rounded bg-card">
              <img
                className="rounded"
                src="images/1.webp"
                style={{ width: "100%" }}
                alt=""
              />
              <div className="p-4 text-white">
                <h4 className="text-white">MERN Stack တစ်ယောက်ဖြစ်ဖို့ </h4>
                <div className="d-flex justify-content-between">
                  <button className="btn btn-dark">
                    <span className="text-success">
                      <i className="bx bx-happy-heart-eyes" />
                    </span>{" "}
                    : 100
                  </button>
                  <button className="btn btn-dark">
                    <span className="text-success">
                      <i className="bx bx-heart" />
                    </span>{" "}
                    : 100
                  </button>
                  <button className="btn btn-dark">
                    <span className="text-success">
                      <i className="bx bx-message-square-dots" />
                    </span>{" "}
                    : 100
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="col-6  pl-0 mt-4">
            <div className="rounded bg-card">
              <img
                className="rounded"
                src="images/2.webp"
                style={{ width: "100%" }}
                alt=""
              />
              <div className="p-4 text-white">
                <h4 className="text-white">
                  Laravel Developer တစ်ယောက်ဖြစ်ဖို့{" "}
                </h4>
                <div className="d-flex justify-content-between">
                  <button className="btn btn-dark">
                    <span className="text-success">
                      <i className="bx bx-happy-heart-eyes" />
                    </span>{" "}
                    : 100
                  </button>
                  <button className="btn btn-dark">
                    <span className="text-success">
                      <i className="bx bx-heart" />
                    </span>{" "}
                    : 100
                  </button>
                  <button className="btn btn-dark">
                    <span className="text-success">
                      <i className="bx bx-message-square-dots" />
                    </span>{" "}
                    : 100
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="col-6  pl-0 mt-4">
            <div className="rounded bg-card">
              <img
                className="rounded"
                src="images/3.webp"
                style={{ width: "100%" }}
                alt=""
              />
              <div className="p-4 text-white">
                <h4 className="text-white">
                  Laravel Developer တစ်ယောက်ဖြစ်ဖို့{" "}
                </h4>
                <div className="d-flex justify-content-between">
                  <button className="btn btn-dark">
                    <span className="text-success">
                      <i className="bx bx-happy-heart-eyes" />
                    </span>{" "}
                    : 100
                  </button>
                  <button className="btn btn-dark">
                    <span className="text-success">
                      <i className="bx bx-heart" />
                    </span>{" "}
                    : 100
                  </button>
                  <button className="btn btn-dark">
                    <span className="text-success">
                      <i className="bx bx-message-square-dots" />
                    </span>{" "}
                    : 100
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="col-6  pl-0 mt-4">
            <div className="rounded bg-card">
              <img
                className="rounded"
                src="images/5.webp"
                style={{ width: "100%" }}
                alt=""
              />
              <div className="p-4 text-white">
                <h4 className="text-white">
                  Laravel Developer တစ်ယောက်ဖြစ်ဖို့{" "}
                </h4>
                <div className="d-flex justify-content-between">
                  <button className="btn btn-dark">
                    <span className="text-success">
                      <i className="bx bx-happy-heart-eyes" />
                    </span>{" "}
                    : 100
                  </button>
                  <button className="btn btn-dark">
                    <span className="text-success">
                      <i className="bx bx-heart" />
                    </span>{" "}
                    : 100
                  </button>
                  <button className="btn btn-dark">
                    <span className="text-success">
                      <i className="bx bx-message-square-dots" />
                    </span>{" "}
                    : 100
                  </button>
                </div>
              </div>
            </div>
          </div> */}
            </div>
          </div>

        </>
      )}

    </Master>
  );
};

export default HomePage;