import { createContext, useState, useEffect } from "react";

export const EmployeeContext = createContext({
  empInfo: [],
  deleteEmployee: () => {},
  searchEmployee: () => {},
});

const Container = ({ children }) => {
  const [empInfo, setEmpInfo] = useState([]);

  const [allEmployee, setAllEmployee] = useState([]);

  // const empInfo=[{name:"Akash Maurya",salary:"202020",age:"20"},{name:"Manoj Maurya",salary:"202020",age:"20"},{name:"Abhishake Maurya",salary:"202020",age:"20"}];


  // fetching Data from Api
  const URL = "https://dummy.restapiexample.com/api/v1/employees";

  useEffect(() => {
    fetch(URL)
      .then((res) => res.json())
      .then((data) => {
        setEmpInfo(data.data);
        setAllEmployee(data.data);
      })
      .catch((err) => console.log("Errro Occurs", err));
  }, []);


  // Deleteing the Employee with the help of id
  const deleteEmployee = (e,id) => {
     e.stopPropagation();
    const updatedInfo = empInfo.filter((item) => item.id !== id);
    setEmpInfo(updatedInfo);
  };

  // Searching Employee by employee id
  const searchEmployee = (id) => {
    if ((id =="")) {
      setEmpInfo(allEmployee);
    } else {
      console.log("employee id", id);
      setEmpInfo(allEmployee.filter((item) => item.id == id));
    }
  };
  return (
    <EmployeeContext.Provider
      value={{ empInfo, deleteEmployee, searchEmployee }}
    >
      {children}
    </EmployeeContext.Provider>
  );
};

export default Container;
