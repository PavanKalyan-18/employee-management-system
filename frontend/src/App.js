import React, { useState, useEffect } from "react";
import axios from "axios";

const API = "http://127.0.0.1:5000";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({ name: "", role: "", salary: "" });
  const [auth, setAuth] = useState({ username: "", password: "" });
  const [isLogin, setIsLogin] = useState(true);

  // Fetch employees
  useEffect(() => {
    if (token) fetchEmployees();
  }, [token]);

  const fetchEmployees = async () => {
    const res = await axios.get(`${API}/employees`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setEmployees(res.data);
  };

  const handleAuth = async () => {
    const url = isLogin ? "/login" : "/register";
    const res = await axios.post(API + url, auth);
    if (res.data.access_token) {
      localStorage.setItem("token", res.data.access_token);
      setToken(res.data.access_token);
    } else {
      alert(res.data.msg);
    }
  };

  const addEmployee = async () => {
    await axios.post(`${API}/employees`, form, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setForm({ name: "", role: "", salary: "" });
    fetchEmployees();
  };

  const deleteEmployee = async (id) => {
    await axios.delete(`${API}/employees/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchEmployees();
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  // AUTH UI
  if (!token) {
    return (
      <div className="container mt-5 col-md-4">
        <h3 className="text-center">{isLogin ? "Login" : "Register"}</h3>
        <input
          className="form-control mb-2"
          placeholder="Username"
          onChange={(e) => setAuth({ ...auth, username: e.target.value })}
        />
        <input
          type="password"
          className="form-control mb-2"
          placeholder="Password"
          onChange={(e) => setAuth({ ...auth, password: e.target.value })}
        />
        <button className="btn btn-primary w-100" onClick={handleAuth}>
          {isLogin ? "Login" : "Register"}
        </button>
        <p
          className="text-center mt-2 text-primary"
          style={{ cursor: "pointer" }}
          onClick={() => setIsLogin(!isLogin)}
        >
          {isLogin ? "Create account" : "Already have an account?"}
        </p>
      </div>
    );
  }

  // DASHBOARD UI
  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between">
        <h2>Employee Management</h2>
        <button className="btn btn-danger" onClick={logout}>Logout</button>
      </div>

      <div className="card p-3 mt-3">
        <h5>Add Employee</h5>
        <input
          className="form-control mb-2"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          className="form-control mb-2"
          placeholder="Role"
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
        />
        <input
          type="number"
          className="form-control mb-2"
          placeholder="Salary"
          value={form.salary}
          onChange={(e) => setForm({ ...form, salary: e.target.value })}
        />
        <button className="btn btn-success" onClick={addEmployee}>
          Add
        </button>
      </div>

      <table className="table table-bordered mt-4">
        <thead>
          <tr>
            <th>Name</th>
            <th>Role</th>
            <th>Salary</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((e) => (
            <tr key={e.id}>
              <td>{e.name}</td>
              <td>{e.role}</td>
              <td>₹{e.salary}</td>
              <td>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => deleteEmployee(e.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
