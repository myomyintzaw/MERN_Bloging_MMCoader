import axios from 'axios';
import React, { useState } from 'react'
import { toast } from 'react-toastify';

const Setting = () => {
    const [currentPassword,setCurrentPassword]=useState("");
    const [newPassword,setNewPassword]=useState("");

    const changePassword=()=>{
        const data={currentPassword,newPassword};
        axios.post('/auth/change-password',data).then(d=>{
            if(d.data=='wrong_password'){
                toast.error("Wrong Current Password");
                return;
            }
            if(d.data=='success'){
                toast.success("Password Changed Successfully.");
                return;
            }
        });

    };
    return (
        <div className='row mt-3'>
            <div className='col-12'>
                <div className='form-group'>
                    <label htmlFor=''>Enter Current Password</label>
                    <input type='text' className='form-control' onChange={e=>setCurrentPassword(e.target.value)} />
                </div>
                <div className='form-group'>
                    <label htmlFor=''>Enter New Password</label>
                    <input type='text' className='form-control' onChange={e=>setNewPassword(e.target.value)} />
                </div>
                <button className='btn btn-info' onClick={changePassword}>Change</button>
            </div>
        </div>
    )
}

export default Setting