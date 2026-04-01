"use client";
import axios from "axios";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useParams } from "next/navigation";
import { toast } from "react-hot-toast";

const EditProject = () => {
  const params = useParams<{ id: string }>(); 
  const { id } = params;
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const redirect = useRouter();
  const showApi = async () => {
    await axios
      .get(`/api/Project/${params.id}`)
      .then((res) => {
        console.log(res.data.project);
        reset(res.data.project);
      })
      .catch((err) => {
        console.log(err);
      });
  };
  useEffect(() => {
    showApi();
  }, []);

  const update = async (data: any) => {
    await axios
      .put(`/api/Project/${params.id}`, data)
      .then((res) => {
        toast.success("update your data");
        redirect.push("/viewProjects");
      })
      .catch((err) => {});
  };
  return (
    <>
      <div className="col-lg-6 mx-auto my-5 p-5 shadow">
        <form action="" method="post" onSubmit={handleSubmit(update)}>
          <div className="mt-4">
            <input
              type="text"
              {...register("title")}
              placeholder="enter project title"
              className="form-control"
            />
          </div>
          <div className="mt-4">
            <input
              type="text"
              {...register("description")}
              placeholder="enter project description"
              className="form-control"
            />
          </div>
          <div className="mt-4">
            <select {...register("status")} className="form-control">
              <option value="">Select Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
          <div className="mt-4">
            <button className="btn btn-warning">Update</button>
          </div>
        </form>
      </div>
    </>
  );
};

export default EditProject;
