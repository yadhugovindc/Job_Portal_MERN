import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import './Dashboard.css';
import axios from 'axios';

const Dashboard = () => {
  const [users, setUsers] = useState([]);
  const [applications, setApplications] = useState([]);

  const getApplications = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/getallapplications");
      if (res.status === 200) {
        setApplications(res.data);
      }
    } catch (error) {
      console.error("Error fetching applications:", error);
    }
  };

  const getUsers = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/getallusers");
      setUsers(res.data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  useEffect(() => {
    getUsers();
    getApplications();
  }, []);

  // Compute Metrics
  const employees = users?.filter((item) => item.role === 'employer') || [];
  const jobseekers = users?.filter((item) => item.role === 'job seeker') || [];

  const userDistributionData = [
    { name: 'Employers', count: employees.length, fill: '#8884d8' },
    { name: 'Job Seekers', count: jobseekers.length, fill: '#82ca9d' }
  ];

  // Assuming application objects have a 'jobStatus' field like "pending", "accepted", "rejected"
  // Safe extraction or default grouping if statuses don't exist
  const pendingApps = applications.filter(a => a.jobStatus === 'submitted').length || applications.length;
  const acceptedApps = applications.filter(a => a.jobStatus === 'accepted').length || 0;
  const rejectedApps = applications.filter(a => a.jobStatus === 'rejected').length || 0;

  const applicationStatusData = [
    { name: 'Submitted/Pending', value: pendingApps },
    { name: 'Accepted', value: acceptedApps },
    { name: 'Rejected', value: rejectedApps }
  ];

  const COLORS = ['#FFBB28', '#00C49F', '#FF8042'];

  return (
    <div className="container py-4">
      <div className="d-flex align-items-center mb-4">
        <i className="fa-solid fa-chart-line text-primary fs-3 me-3"></i>
        <h2 className="mb-0 fw-bold text-dark">Platform Analytics</h2>
      </div>

      {/* Top Metrics Row */}
      <div className="row g-4 mb-5">
        <div className="col-md-4">
          <div className="card shadow-sm border-0 h-100 bg-white rounded-4 overflow-hidden position-relative">
            <div className="position-absolute top-0 start-0 w-100 bg-primary" style={{ height: "4px" }}></div>
            <div className="card-body d-flex align-items-center p-4">
              <div className="bg-primary bg-opacity-10 p-3 rounded-circle me-4">
                <i className="fa-solid fa-building text-primary fs-3"></i>
              </div>
              <div>
                <p className="text-muted mb-1 fw-semibold text-uppercase small">Total Employers</p>
                <h3 className="mb-0 fw-bold text-dark">{employees.length}</h3>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm border-0 h-100 bg-white rounded-4 overflow-hidden position-relative">
            <div className="position-absolute top-0 start-0 w-100 bg-success" style={{ height: "4px" }}></div>
            <div className="card-body d-flex align-items-center p-4">
              <div className="bg-success bg-opacity-10 p-3 rounded-circle me-4">
                <i className="fa-solid fa-user-tie text-success fs-3"></i>
              </div>
              <div>
                <p className="text-muted mb-1 fw-semibold text-uppercase small">Total Job Seekers</p>
                <h3 className="mb-0 fw-bold text-dark">{jobseekers.length}</h3>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm border-0 h-100 bg-white rounded-4 overflow-hidden position-relative">
            <div className="position-absolute top-0 start-0 w-100 bg-warning" style={{ height: "4px" }}></div>
            <div className="card-body d-flex align-items-center p-4">
              <div className="bg-warning bg-opacity-10 p-3 rounded-circle me-4">
                <i className="fa-solid fa-file-lines text-warning fs-3"></i>
              </div>
              <div>
                <p className="text-muted mb-1 fw-semibold text-uppercase small">Total Applications</p>
                <h3 className="mb-0 fw-bold text-dark">{applications.length}</h3>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="row g-4 mb-4">
        {/* User Distribution Bar Chart */}
        <div className="col-lg-6">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-header bg-white border-bottom-0 pt-4 pb-0 px-4">
              <h5 className="fw-bold text-dark mb-0">User Distribution</h5>
              <p className="text-muted small">Comparison of Employers vs Job Seekers</p>
            </div>
            <div className="card-body p-4" style={{ height: "300px" }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={userDistributionData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <RechartsTooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Bar dataKey="count" radius={[4, 4, 0, 0]} barSize={50} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Application Status Pie Chart */}
        <div className="col-lg-6">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-header bg-white border-bottom-0 pt-4 pb-0 px-4">
              <h5 className="fw-bold text-dark mb-0">Application Outcomes</h5>
              <p className="text-muted small">Distribution of active vs accepted and rejected applications</p>
            </div>
            <div className="card-body p-4 d-flex justify-content-center align-items-center" style={{ height: "300px" }}>
              {applications.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={applicationStatusData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {applicationStatusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <RechartsTooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                    <Legend verticalAlign="bottom" height={36} />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="text-center text-muted">
                  <i className="fa-solid fa-chart-pie fs-1 mb-2 opacity-50"></i>
                  <p>Not enough data to display pie chart.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
