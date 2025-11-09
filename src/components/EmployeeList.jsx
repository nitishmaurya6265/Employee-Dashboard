import EmployeeCard from "./EmployeeCard";
import { useEffect, useState, useContext } from "react";
import { EmployeeContext } from "../store/DataProviderStore";
function EmployeeList() {
  const { empInfo } = useContext(EmployeeContext);
  const [selectedEmp, setSelectedEmp] = useState(null);

  const handleSelectEmployee = (emp) => {
    setSelectedEmp(emp);
  };

  const handleBack = (e) => {
        e.stopPropagation();
    setSelectedEmp(null);
  };
  return (
    <div>
      {selectedEmp ? (
        <div className="cardContainer">
          <EmployeeCard empData={selectedEmp} />
          <button onClick={handleBack} className="backBtn">
            Back
          </button>
        </div>
      ) : (
        <div className="cardContainer">
          {empInfo.map((emp) => (
            <EmployeeCard
              key={emp.id}
              empData={emp}
              onSelect={handleSelectEmployee}
            />
          ))}
        </div>
      )}
    </div>

    // <div className="cardContainer">
    //   {empInfo.map((emp) => (
    //     <EmployeeCard  key={emp.id} empData={emp}></EmployeeCard>
    //   ))}
    // </div>
  );
}

export default EmployeeList;
