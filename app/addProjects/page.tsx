"use client"
import axios from 'axios';
import React from 'react'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

const AddProjects = () => {

    const { register, handleSubmit, reset, formState: { errors } } = useForm();
    const redirect = useRouter()
    const signup = async (data:any) => {
        await axios.post(`/api/Project`, data)
            .then((res) => {
                reset()
                toast.success("data has been inserted")
                redirect.push('/viewProjects')
            })
            .catch((err) => {
                console.log(err)
            })
    };
    return (
        <>
            <div className="col-lg-6 mx-auto my-5 p-5 shadow">
                <form action="" method="post" onSubmit={handleSubmit(signup)}>
                    <div className="mt-4">
                        <input type="text" {...register('title')} placeholder='enter project title' className='form-control' />
                    </div>
                    <div className="mt-4">
                        <input type="text" {...register('description')} placeholder='enter project description' className='form-control' />
                    </div>
                    <div className="mt-4">
                        <select
                            {...register('status')}
                            className="form-control"
                        >
                            <option value="">Select Status</option>
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                        </select>
                    </div>
                    <div className="mt-4">
                        <button className='btn btn-success'>submit</button>
                    </div>
                </form>
            </div>
        </>
    )
}

export default AddProjects