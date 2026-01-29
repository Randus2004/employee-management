import { useEffect, useState } from "react";
import { deleteEmployee, listEmployees } from "./Services/EmployeeServices";
import { useNavigate } from "react-router-dom";

const ListEmployeeComponent = () => {
  const [employees, setEmployees] = useState([]);
  const navigate = useNavigate();

  const getAllEmployees = () => {
    listEmployees()
      .then((response) => setEmployees(response.data))
      .catch((error) => console.log("List error:", error));
  };

  useEffect(() => {
    getAllEmployees();
  }, []);

  const addNewEmployee = () => navigate("/add-employee");

  const editEmployee = (id) => navigate(`/edit-employee/${id}`);

  const removeEmployee = (id) => {
    if (!window.confirm("Delete this employee?")) return;

    deleteEmployee(id)
      .then(() => getAllEmployees())
      .catch((error) => {
        console.log("Delete error:", error);
        alert("Delete failed!");
      });
  };

  return (
    <div className="container">
      <h2 className="text-center mt-3">List of Employees</h2>

      <button className="btn btn-primary mb-2" onClick={addNewEmployee}>
        Add Employee
      </button>

      <table className="table table-striped table-bordered">
        <thead>
          <tr>
            <th>Employee Id</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.firstname}</td>
              <td>{emp.lastname}</td>
              <td>{emp.email}</td>
              <td>
                <button className="btn btn-info" onClick={() => editEmployee(emp.id)}>
                  Update
                </button>
                <button className="btn btn-danger ms-2" onClick={() => removeEmployee(emp.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ListEmployeeComponent;
