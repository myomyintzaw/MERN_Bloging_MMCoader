import { useState } from "react";
import Master from "./Layout/Master";
import CreateArticle from "./Profile/CreateArticle";
import AllArticle from "./Profile/AllArticle";
import Setting from "./Profile/Setting";

const ProfilePage = () => {

    const [type, setType] = useState("createArticle"); //allArticle setting

    return (
        <Master>
            <button onClick={() => setType('createArticle')} className={`btn btn${type != "createArticle" ? "-outline text-dark" :"" }-warning`}>Create New Article</button>
            <button onClick={() => setType('allArticle')} className={`btn btn${type != "allArticle" ? "-outline text-dark" :"" }-warning`}>Your Articles</button>
            <button onClick={() => setType('setting')} className={`btn btn${type != "setting" ? "-outline text-dark" :"" }-warning`}>Account Setting</button>

            {type == 'createArticle' && <CreateArticle />}
            {type == 'allArticle' && <AllArticle />}
            {type == 'setting' && <Setting />}

        </Master>
    );
};

export default ProfilePage