
import Select from 'react-select';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import PageLoader from '../../Components/PageLoader';



const CreateArticle = () => {
    const [tag, setTag] = useState([]);
    const [language, setLanguage] = useState([]);

    const [title, setTitle] = useState("");
    const [image, setImage] = useState({});
    const [description, setDescription] = useState("");
    const [tags, setTags] = useState([]);
    const [languages, setLanguages] = useState([]);
    const [loader, setLoader] = useState(true);

    useEffect(() => {
        const getData = async () => {
            axios.get('/auth/article/tag-language').then((d) => {
                setLoader(false);
                setTag(d.data.tag);
                setLanguage(d.data.language);
            });
        };
        getData();
    }, []);

/* store */
const isQuillEmpty = (value) => {
    // strip HTML and check if any non-whitespace text exists
    const div = document.createElement('div');
    div.innerHTML = value || '';
    return div.textContent.trim().length === 0;
};

// const store = () => {

//     // if (isQuillEmpty(description)) {
//     //     toast.error("Description is required");
//     //     return;
//     // }
//     var data = new FormData();  
//     data.append('title', title);
//     data.append('image', image);
//     data.append('description', description);
//     data.append('tags', JSON.stringify(tags));
//     data.append('languages', JSON.stringify(languages));
  
//     axios.post('/auth/article', data).then((d) => {
//         if (d.data == 'success') {
//             toast.success("Article Created");
//             return;
//         }          
//     }).catch(err => {
//         if (err.response?.data?.error) {
//             toast.error(err.response.data.error);
//         } else {
//             toast.error("Something went wrong");
//         }});
// };


const store = () => {

    // Validate title
    if (!title.trim()) {
        toast.warning("Title is required");
        return;
    }

    // Validate ReactQuill
    if (isQuillEmpty(description)) {
        toast.warning("Description is required");
        return;
    }

    if (!image) {
        toast.warning("Image is required");
        return;
    }

    if (!tags.length) {
        toast.warning("At least one tag is required");
        return;
    }

    if (!languages.length) {
        toast.warning("Select at least one language");
        return;
    }

    // All good → send data
    const data = new FormData();
    data.append('title', title);
    data.append('image', image);
    data.append('description', description);
    data.append('tags', JSON.stringify(tags));
    data.append('languages', JSON.stringify(languages));

    axios.post('/auth/article', data)
        .then((d) =>{
            if(d.data=='success')
                { toast.success("Article Created")}
        })
        .catch(err => toast.error(err.response?.data?.error || "Something went wrong"));
};


    return (
        <>
            {loader && <PageLoader />}
            {!loader && (
                <>
                    <div className="row mt-3">
                        <div className="col-6">
                            <input type="text" className="form-control bg-dark" placeholder="enter title" onChange={(e) => setTitle(e.target.value)} />
                        </div>

                        <div className="col-6">
                            <input type="file" className="form-control bg-dark"  onChange={(e) => setImage(e.target.files[0])} />
                        </div>
                        <div className="col-6">
                            <Select options={tag} placeholder="choose tags" isMulti={true} className="mt-2" onChange={(data) => setTags(data)} />
                        </div>
                        <div className="col-6">
                            <Select options={language} placeholder="choose languages" isMulti={true} className="mt-2" onChange={(data) => setLanguages(data)} />
                        </div>

                        <div className="col-12">
                            <ReactQuill className="mt-2 text-white" theme="snow" onChange={(data)=>setDescription(data)} value={description} />
                        </div>

                    </div>
                    <button className="btn btn-info mt-2" onClick={store}>Create</button>
                </>
            )}


        </>
    )
};

export default CreateArticle;