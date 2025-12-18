
import Select from 'react-select';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import PageLoader from '../../Components/PageLoader';
import Master from '../Layout/Master';
import { useParams } from 'react-router-dom';
import globalData from '../../data/data';



const EditArticle = () => {
    const [tag, setTag] = useState([]);
    const [language, setLanguage] = useState([]);

    const [title, setTitle] = useState("");
    const [image, setImage] = useState({});
    const [description, setDescription] = useState({});
    const [tags, setTags] = useState([]);
    const [languages, setLanguages] = useState([]);
    const [loader, setLoader] = useState(true);

    const [dbImage, setDbImage] = useState("");
    const [dbTags, setDbTags] = useState([]);
    const [dbLanguages, setDbLanguages] = useState([]);

    const { id } = useParams();
    console.log(id);

    useEffect(() => {
        // const getData = async () => {
        //     axios.get("/auth/article/" + id).then((d) => {
        //         console.log(d.data);
        //     });
        //     axios.get('/auth/article/tag-language').then((d) => {
        //         setLoader(false);
        //         setTag(d.data.tag);
        //         setLanguage(d.data.language);
        //     });
        // };
        // getData();

        const getData = async () => {
            const promises = [];
            promises.push(await axios.get('/auth/article/tag-language'));
            promises.push(await axios.get("/auth/article/" + id));
            Promise.all(promises).then((res) => {
                setLoader(false);
                setTag(res[0].data.tag);
                setLanguage(res[0].data.language);

                const { data } = res[1];
                setTitle(data.title);
                setDbImage(data.image);
                setDescription(data.description);

                setDbTags(data.tags);
                setDbLanguages(data.languages);
            });
        };
        getData();
    }, []);

    const selectedTags = () => {
        const data = [];
        tag.map((sTag) => {
            dbTags.map((sDbTag) => {
                if (sDbTag.slug == sTag.value) {
                    data.push(sTag);
                }
            });
        });
        setTags(data);
        return data;
    };

    const selectedLanguages = () => {
        const data = [];
        language.map((sLag) => {
            dbLanguages.map((sDbTag) => {
                if (sDbTag.slug == sLag.value) {
                    data.push(sLag);
                }
            });
        });
        setLanguages(data);
        return data;
    };

    /* store */
    const store = () => {
        var data = new FormData();
        data.append('title', title);
        data.append('image', image);
        data.append('description', description);
        data.append('tags', JSON.stringify(tags));
        data.append('languages', JSON.stringify(languages));
        axios.post('/auth/article/' + id, data).then((d) => {
            console.log(d.data);

            if (d.data) {
                setDbImage(d.data);
                toast.success("Article Updated");
                return;
            }
            toast.error("Wrong Something");
        });
    };


    return (
        <Master>
            {loader && <PageLoader />}
            {!loader && (
                <>
                    <div className="row mt-3">
                        <div className="col-6">
                            <input type="text" className="form-control bg-dark" value={title} placeholder="enter title" onChange={(e) => setTitle(e.target.value)} />
                        </div>

                        <div className="col-6">
                            <input type="file" className="form-control bg-dark" name="image" onChange={(e) => setImage(e.target.files[0])} />
                            <img src={`${globalData.host}/images/${dbImage}`} style={{ width: 100 }} className='mt-2' alt='' />
                        </div>

                        <div className="col-6">
                            <Select options={tag} defaultValue={selectedTags} placeholder="choose tags" isMulti={true} className="mt-2" onChange={(data) => setTags(data)} />
                        </div>
                        <div className="col-6">
                            <Select options={language} defaultValue={selectedLanguages} placeholder="choose languages" isMulti={true} className="mt-2" onChange={(data) => setLanguages(data)} />
                        </div>

                        <div className="col-12">
                            <ReactQuill className="mt-2 text-white" theme="snow" onChange={setDescription} value={description} />
                        </div>

                    </div>
                    <button className="btn btn-info mt-2" onClick={store}>Update</button>
                </>
            )}


        </Master>
    )
};

export default EditArticle;