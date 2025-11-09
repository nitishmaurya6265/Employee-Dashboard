import { useRef } from "react";
import { EmployeeContext } from "../store/DataProviderStore";
import { useContext } from "react";
function SearchBar() {
  const employee_id = useRef("");
  const { searchEmployee } = useContext(EmployeeContext);

  const searchHandle = () => {
    const id = employee_id.current.value;
    searchEmployee(id);
  };
  return (
    <div className="SearchBar">
      <input
        type="search"
        placeholder="Search Employee By EmployeeId"
        ref={employee_id}
      ></input>
      <button className="searchBtn" onClick={searchHandle}>
        Search
      </button>
    </div>
  );
}

export default SearchBar;
