import React, { useContext, useEffect, useState } from "react";
import { Link, Navigate, useNavigate, useSearchParams } from "react-router-dom";

import "./Jobs.css";
import { Appcontext } from "../../contextApi/AppContext";
import axios from "axios";



const Jobs = () => {
  const { isAuth } = useContext(Appcontext);
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [tempSearchQuery, setTempSearchQuery] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [page, setPage] = useState(parseInt(searchParams.get('page')) || 1);
  const [totalPages, setTotalPages] = useState(1);
  const navigateTo = useNavigate();
  const [jobsdata, setJobsdata] = useState([])


  useEffect(() => {
    const params = {};
    if (searchQuery) params.search = searchQuery;
    if (category) params.category = category;
    if (page > 1) params.page = page;
    setSearchParams(params);

    fetchJobs();
  }, [searchQuery, category, page])

  const fetchJobs = async () => {
    try {
      const res = await axios.get(`http://localhost:3000/api/getalljobs?search=${searchQuery}&category=${category}&page=${page}&limit=6`);
      setJobsdata(res.data.jobs);
      setTotalPages(res.data.totalPages || 1);
    } catch (error) {
      console.error(error);
    }
  }

  const handleSearchKeyDown = (e) => {
    if (e.key === 'Enter') {
      setSearchQuery(tempSearchQuery);
      setPage(1);
    }
  }

  if (!isAuth) {
    return <Navigate to={'/login'} />
  }

  return (
    <section className="jobs page py-5">
      <div className="container">
        <div className="d-flex justify-content-center align-items-center flex-column">
          <h1 className="text-center  text-primary">All Available Jobs</h1>
          <div className="d-flex gap-3 w-50 mb-4">
            <input
              type="text"
              className="form-control border border-2 border-primary"
              placeholder="Search by Title (Press Enter)"
              value={tempSearchQuery}
              onChange={(e) => setTempSearchQuery(e.target.value)}
              onKeyDown={handleSearchKeyDown}
            />
            <select className="form-select border border-2 border-primary" value={category} onChange={(e) => { setCategory(e.target.value); setPage(1); }}>
              <option value="">All Categories</option>
              <option value="Graphics & Design">Graphics & Design</option>
              <option value="Mobile App Development">Mobile App Development</option>
              <option value="Frontend Web Development">Frontend Web Development</option>
              <option value="MERN Stack Development">MERN Stack Development</option>
              <option value="Account & Finance">Account & Finance</option>
              <option value="Artificial Intelligence">Artificial Intelligence</option>
              <option value="Video Animation">Video Animation</option>
              <option value="MEAN Stack Development">MEAN Stack Development</option>
              <option value="MEVN Stack Development">MEVN Stack Development</option>
              <option value="Data Entry Operator">Data Entry Operator</option>
            </select>
          </div>
        </div>

        <div className="banner row g-4">
          {jobsdata.length > 0 ? (
            jobsdata.map((element) => (
              <div className="col-lg-4 col-md-6" key={element._id}>
                <div className="card h-100 border-0">
                  <div className="card-body p-4">
                    <h5 className="card-title fw-bold mb-3">{element.title}</h5>
                    <p className="card-text mb-2">
                      <strong>Category:</strong> {element.category}
                    </p>
                    <p className="card-text mb-3">
                      <strong>Country:</strong> {element.country}
                    </p>
                    <Link
                      to={`/job/${element._id}`}
                      className="btn btn-primary btn-sm"
                    >
                      View Job Details
                    </Link>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-12 text-center">
              <p className="text-white">No jobs available at the moment.</p>
            </div>
          )}
        </div>
        {totalPages > 1 && (
          <div className="d-flex justify-content-center mt-5 gap-3">
            <button className="btn btn-primary" disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</button>
            <span className="d-flex align-items-center fw-bold text-white">Page {page} of {totalPages}</span>
            <button className="btn btn-primary" disabled={page === totalPages} onClick={() => setPage(page + 1)}>Next</button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Jobs;
