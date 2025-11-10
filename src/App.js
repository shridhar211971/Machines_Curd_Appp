import React, { useEffect, useState } from "react";
import MachineTable from "./components/MachineTable";
import machinesData from "./data/machines.json";


function App() {
  const [machines, setMachines] = useState([]);

  useEffect(() => {
    // Get from localStorage
    const stored = localStorage.getItem("machines");

    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        // Ensure it's an array and has required keys (schema validation)
        const requiredKeys = [
          "machineId",
          "machineName",
          "manfDate",
          "machineDescription",
          "machineLife",
          "machineBreakdownPeriod",
          "machineOperatorName",
          "operatorMob",
          "operatorEmail",
        ];

        const isValidArray = Array.isArray(parsed);
        const hasValidSchema = isValidArray
          ? parsed.every((m) =>
              requiredKeys.every((k) => Object.prototype.hasOwnProperty.call(m, k))
            )
          : false;

        if (isValidArray && hasValidSchema) {
          setMachines(parsed);
        } else {
          setMachines(machinesData);
          localStorage.setItem("machines", JSON.stringify(machinesData));
        }
      } catch  {
        setMachines(machinesData);
        localStorage.setItem("machines", JSON.stringify(machinesData));
      }
    } else {
      setMachines(machinesData);
      localStorage.setItem("machines", JSON.stringify(machinesData));
    }
  }, []);

// function App(){
    
//     const [machines, setMachines] =useState([]);


//     useEffect(()=>{
//         const sorted = localStorage.getItem("machines");
//         if(sorted){
//             setMachines(JSON.parse(sorted)||[]);

//         }else{
//             setMachines(machinesData||[]);
//             localStorage.setItem("machines", JSON.stringify(machinesData));
//         }
//     },[]);

    return(
        <div style={{padding: "20px"}}>
            <h1>Machine Curd App</h1>
            <MachineTable machines={machines} setMachines={setMachines}/>
        </div>
    );
}

export default App;