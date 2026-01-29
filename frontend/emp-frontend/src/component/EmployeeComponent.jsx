import { useEffect, useState } from "react";
import { createEmployee, getEmployeeById, updateEmployee } from "../Services/EmployeeServices";
import { useNavigate, useParams } from "react-router-dom";

const EmployeeComponent = () => {
  const [firstname, setFirstName] = useState("");
  const [lastname, setLastName] = useState("");
  const [email, setEmail] = useState("");

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (!id) return;

    getEmployeeById(id)
      .then((response) => {
        setFirstName(response.data.firstname);
        setLastName(response.data.lastname);
        setEmail(response.data.email);
      })
      .catch((error) => console.log(error));
  }, [id]);

  function saveOrUpdateEmployee(e) {
    e.preventDefault();

    const employee = { firstname, lastname, email };

    console.log("ID from URL =", id);

    if (id) {
      updateEmployee(id, employee)
        .then(() => {
          console.log("✅ Updated Successfully");
          navigate("/employees");
        })
        .catch((error) => console.log(error));
    } else {
      createEmployee(employee)
        .then(() => {
          console.log("✅ Created Successfully");
          navigate("/employees");
        })
        .catch((error) => console.log(error));
    }
  }

  return (
    <div className="container">
      <br /><br />
      <div className="row">
        <div className="card col-md-6 offset-md-3">
          <h2 className="text-center">{id ? "Update Employee" : "Add Employee"}</h2>
          <div className="card-body">
            <form onSubmit={saveOrUpdateEmployee}>
              <div className="form-group mb-2">
                <label className="form-label">First Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={firstname}
                  onChange={(e) => setFirstName(e.target.value)}
                />
              </div>

              <div className="form-group mb-2">
                <label className="form-label">Last Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={lastname}
                  onChange={(e) => setLastName(e.target.value)}
                />
              </div>

              <div className="form-group mb-2">
                <label className="form-label">Email</label>
                <input
                  type="text"
                  className="form-control"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <button type="submit" className="btn btn-success">
                Submit
              </button>
              <button
                type="button"
                className="btn btn-danger ms-2"
                onClick={() => navigate("/employees")}
              >
                Cancel
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeComponent;
