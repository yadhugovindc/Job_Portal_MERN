import axios from "axios";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

const Offcanvas = () => {
  const [profile, setProfile] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({ name: "", phone: "", profileImage: null });

  const token = localStorage.getItem('token');
  const reqHeader = {
    "Content-Type": "multipart/form-data",
    "Authorization": `Bearer ${token}`
  }

  const getUserProfile = async () => {
    try {
      const res = await axios.get('http://localhost:3000/api/profile', {
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        }
      });
      if (res.status == 200) {
        setProfile(res.data);
        setEditData({ name: res.data.name, phone: res.data.phone, profileImage: null });
        console.log('user profiledata', res.data);
      }
    } catch (error) {
      if (error.response) {
        if (error.response.status == 404) {
          toast.error(error.response.data)
        } else if (error.response.status == 500) {
          toast.error(error.response.data)
        } else {
          toast.error('something went wrong')
        }
      }
    }
  }

  useEffect(() => {
    getUserProfile()
  }, [])

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("name", editData.name);
      formData.append("phone", editData.phone);
      if (editData.profileImage) {
        formData.append("profileImage", editData.profileImage);
      }

      const res = await axios.put('http://localhost:3000/api/updateprofile', formData, {
        headers: reqHeader
      });

      if (res.status === 200) {
        toast.success(res.data.message);
        setProfile(res.data.profile);
        setIsEditing(false); // Close edit mode
      }
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data || "Failed to update profile.");
    }
  };

  const imageBase = "http://localhost:3000/uploads/";

  return (
    <>
      {profile &&
        <div
          className="offcanvas offcanvas-end"
          tabIndex="-1"
          id="offcanvasRight"
          aria-labelledby="offcanvasRightLabel"
        >
          <div className="offcanvas-header pb-0 border-bottom">
            <h5 id="offcanvasRightLabel" className="fw-bold">My Profile</h5>
            <button
              type="button"
              className="btn-close text-reset"
              data-bs-dismiss="offcanvas"
              aria-label="Close"
            ></button>
          </div>
          <div className="offcanvas-body">
            <div className="container px-0">
              <div className="d-flex flex-column align-items-center mb-4 text-center">
                {profile.profileImage ? (
                  <img
                    src={`${imageBase}${profile.profileImage}`}
                    alt="Profile"
                    className="rounded-circle shadow object-fit-cover"
                    style={{ width: "120px", height: "120px", border: "4px solid white" }}
                  />
                ) : (
                  <i className="fa-solid fa-circle-user text-primary mb-2 shadow rounded-circle bg-white" style={{ fontSize: "120px" }}></i>
                )}
                <h4 className="mt-3 mb-0 fw-bold">{profile.name}</h4>
                <p className="text-muted mb-0">{profile.role}</p>
              </div>

              {isEditing ? (
                <form onSubmit={handleUpdateProfile} className="p-3 bg-light rounded shadow-sm border">
                  <h6 className="fw-bold mb-3 text-primary">Edit Information</h6>

                  <div className="mb-3">
                    <label className="form-label text-muted small fw-bold mb-1">Name</label>
                    <input type="text" className="form-control" value={editData.name} onChange={(e) => setEditData({ ...editData, name: e.target.value })} required />
                  </div>

                  <div className="mb-3">
                    <label className="form-label text-muted small fw-bold mb-1">Phone Number</label>
                    <input type="number" className="form-control" value={editData.phone} onChange={(e) => setEditData({ ...editData, phone: e.target.value })} required />
                  </div>

                  <div className="mb-4">
                    <label className="form-label text-muted small fw-bold mb-1">Upload Profile Picture</label>
                    <input type="file" accept="image/*" className="form-control" onChange={(e) => setEditData({ ...editData, profileImage: e.target.files[0] })} />
                  </div>

                  <div className="d-flex gap-2">
                    <button type="submit" className="btn btn-primary flex-grow-1 fw-bold">Save Changes</button>
                    <button type="button" className="btn btn-outline-secondary fw-bold" onClick={() => setIsEditing(false)}>Cancel</button>
                  </div>
                </form>
              ) : (
                <div className="px-3">
                  <div className="p-4 bg-light rounded shadow-sm border d-flex justify-content-center flex-column">
                    <div className="d-flex align-items-center mb-3">
                      <i className="fa-solid fa-envelope text-primary me-3 fs-5" style={{ width: "20px" }}></i>
                      <div>
                        <p className="text-muted small fw-bold mb-0">Email Address</p>
                        <p className="fw-medium text-dark mb-0">{profile.email}</p>
                      </div>
                    </div>

                    <div className="d-flex align-items-center">
                      <i className="fa-solid fa-phone text-success me-3 fs-5" style={{ width: "20px" }}></i>
                      <div>
                        <p className="text-muted small fw-bold mb-0">Phone Number</p>
                        <p className="fw-medium text-dark mb-0">{profile.phone}</p>
                      </div>
                    </div>
                  </div>

                  <button className="btn btn-primary w-100 mt-4 fw-bold shadow-sm" onClick={() => setIsEditing(true)}>
                    <i className="fa-solid fa-pen-to-square me-2"></i> Edit Profile
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      }
    </>
  );
};

export default Offcanvas;
