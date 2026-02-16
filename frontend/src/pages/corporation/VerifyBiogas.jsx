import { useEffect, useState } from "react";
import axios from "axios";
import "../css/verify.css";
import AdminHeader from "./corpHeader";
import api from "../../api/axios";

export default function AdminBiogasList() {
  const [applications, setApplications] = useState([]);

  // Load dummy applications
  useEffect(() => {
    verificationForm();
   
  }, []);
  

  async function verificationForm() {
    
    let res = await api.get("/api/getBiogasApplications");
    //console.log(res.data);
    
    setApplications(res.data);
    
  }

  // Handle verify click
  async function verifyApplication(id) {
    console.log("hi");
   let res= await api.put(`/api/verifyBiogasApplication/${id}`);
   console.log(res.data);
   

   setApplications((prev) =>
  prev.map((app) =>
    app._id === id ? { ...app, status: true } : app
  )
);

    alert("Application Verified!");
  }

  return (
    <>
    <AdminHeader />
   
    <div className="bioadmin-page">
      
      <h1 className="title">📝 Biogas Partnership Applications</h1>
      <p className="subtitle">Review and verify partnership requests</p>

      <div className="bioadmin-table">
        <div className="table-header">
          <span>Organization</span>
          <span>Owner</span>
          <span>Email</span>
          <span>Phone</span>
          <span>Address</span>
         
          <span>Action</span>
        </div>

        {applications.map((app) => (
          <div key={app._id} className="table-row">
            <span>{app.orgname}</span>
            <span>{app.username}</span>
            <span>{app.email}</span>
            <span>{app.phone}</span>
            <span>{app.address}</span>

          

            <button
  disabled={app.status === true}
  className="verify-btn"
  onClick={() => verifyApplication(app._id)}
>
  {app.status === true ? "✔ Verified" : "Verify"}
</button>

          </div>
        ))}
      </div>
    </div>
     </>
  );
}
