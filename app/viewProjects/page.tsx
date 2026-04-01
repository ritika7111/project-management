"use client";

import { useEffect, useState } from 'react';
import axios from 'axios';
import Link from 'next/link';
const ViewProjects = () => {
    const [projects, setProjects] = useState([]);

    const fetchProjects = async () => {
        const res = await axios.get('/api/Project');
        setProjects(res.data.project);
    };
    useEffect(() => {
        fetchProjects();
    }, []);

    const trash = async (id) => {
        if (confirm("do you want to delete this item?")) {
            await axios.delete(`/api/Project?id=${id}`)
                .then(() => {
                    fetchProjects()
                })
                .catch((err) => {
                    console.log(err)
                })
        }
    }
    return (
        <>
            <div className="container my-5">
                <table className="table table-striped table-hover table-success">
                    <thead className="table-dark">
                        <tr>
                            <th>S.No</th>
                            <th>Title</th>
                            <th>Description</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {projects.length > 0 ? (
                            projects.map((project, index) => (
                                <tr key={index}>
                                    <td>{index + 1}</td>
                                    <td>{project.title}</td>
                                    <td>{project.description}</td>
                                    <td>{project.status}</td>
                                    <td>
                                        <button onClick={() => trash(project._id)} className='btn btn-danger mx-2'>Delete</button>
                                        <Link href={`/editProjects/${project._id}`} className="btn btn-warning">Edit</Link>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="4" className="text-center">No Projects Found</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </>
    );
};

export default ViewProjects;