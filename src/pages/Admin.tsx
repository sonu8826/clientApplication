import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

interface Lead {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  message: string;
  createdAt: string;
}

const Admin = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    // 🔐 If no token → kick to login
    if (!token) {
      navigate("/AdminLogin");
      return;
    }

    fetch("https://clientbackend-5az6.onrender.com/api/leads", {
      headers: {
        Authorization: token,   // 🔐 Send JWT to backend
      },
    })
      .then((res) => {
        if (res.status === 401) {
          localStorage.removeItem("token");
          navigate("/admin-login");
        }
        return res.json();
      })
      .then((data) => {
        setLeads(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
        navigate("/admin-login");
      });
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/admin-login");
  };

  if (loading) {
    return <p style={{ padding: "20px" }}>Loading leads...</p>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h2 style={{ fontSize: "24px" }}>📋 Admin Panel – Contact Leads</h2>
        <button onClick={logout}>Logout</button>
      </div>

      <table border={1} cellPadding={10} cellSpacing={0} width="100%">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Company</th>
            <th>Message</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {leads.map((lead) => (
            <tr key={lead._id}>
              <td>{lead.name}</td>
              <td>{lead.email}</td>
              <td>{lead.phone || "-"}</td>
              <td>{lead.company || "-"}</td>
              <td>{lead.message}</td>
              <td>{new Date(lead.createdAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Admin;
