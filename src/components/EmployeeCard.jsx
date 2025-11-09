import { EmployeeContext } from "../store/DataProviderStore";
import { useContext } from "react";
function EmployeeCard({ empData, onSelect }) {
  const { deleteEmployee } = useContext(EmployeeContext);

  return (
    <div className="empCard" onClick={() => onSelect(empData)}>
      <div className="img">
        <img
          src="https://th.bing.com/th?id=OIF.7wfGIBv4TAX8%2bU9ubZG94A&w=288&h=180&c=7&r=0&o=7&cb=ucfimg2&dpr=1.5&pid=1.7&rm=3&ucfimg=1"
          alt="Employee Image"
        ></img>
        <span>{empData.employee_name}</span>
      </div>

      <div className="empDetail">
        <div className="row">
          <span>Salary</span>
          <span>{empData.employee_salary}</span>
        </div>
        <div className="row">
          <span>age</span>
          <span>{empData.employee_age}</span>
        </div>
        <div className="buttons">
          <button className="editBtn">Edit</button>
          <button
            className="deleteBtn"
            onClick={(e) => deleteEmployee(e, empData.id)}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default EmployeeCard;
