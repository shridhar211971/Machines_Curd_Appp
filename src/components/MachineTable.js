import React, { useState } from "react";
import {IconButton, Button, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TableSortLabel, TextField, Stack, Drawer, Box, Typography } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import ModeIcon from "@mui/icons-material/ViewModule"
import TableIcon from "@mui/icons-material/TableChart";
import MachineForm from "./MachineForm";
import ModeAllDashboard from "./ModeALlDashboard";
import MenuIcon from"@mui/icons-material/Menu";



 function MachineTable ({machines, setMachines}){
    const[ serach, setSearch] = useState("");
    const[orderBy, setOrderBy] = useState("machineName");
    const [ order, setOrder] = useState("ascending");
    const [openForm, setOpenForm] = useState(false);
    const [selectedMachine, setSelectedMachine] = useState(null);
    const [mode, setMode] = useState("table");
    const [isDrawerOpen, setIsDrawerOpen] = useState(false)

//fileting
const filteredMachines = Array.isArray(machines)
  ? machines.filter(
      (m) =>
        m.machineName.toLowerCase().includes(serach.toLowerCase()) ||
        m.machineOperatorName.toLowerCase().includes(serach.toLowerCase())
    )
  : [];

    // console.log("filteredMachines",filteredMachines)



//sortin
  const sortedMachines = filteredMachines.sort((a, b) => {

    const aVal = (a[orderBy] ?? "").toString();
    const bVal = (b[orderBy] ?? "").toString();

    if (order === "ascending") {
        return aVal.localeCompare(bVal);
    }
    else {
        return bVal.localeCompare(aVal);
    }
  })

  //sortHandeer
const handelSort =(column) =>{
    if(orderBy === column){
        setOrder(order==="ascending" ? "descending":"ascending");
    }else{
        setOrderBy(column);
        setOrder("ascending");
    }
};
    //adding CUred funcation....
    const handleAdd=()=>{
        setSelectedMachine(null);
        setOpenForm(true);
    };

     const handleEdit = (machine) => {
    setSelectedMachine(machine);
    setOpenForm(true);
    };

    const handleDelete = (id) => {
    if (window.confirm("Are you sure to delete?")) {
      const updated = machines.filter((m) => m.machineId !== id);
      setMachines(updated);
      localStorage.setItem("machines", JSON.stringify(updated));
    }
  };

  const saveMachine = (machine) => {
    let updatedList=[...(machines || [] )];
    const Index = updatedList.findIndex((m) => m.machineId === machine.machineId);
    
    if (Index >= 0) {
      // Editing
      
      updatedList[Index] = machine;
    } else {
      // Add
    //   // Add — ensure unique id if empty
    //   if (!machine.machineId) {
    //     // Basic id generation (M + timestamp) — simple for demo
    //     machine.machineId = `M${Date.now()}`;
    //   }
      updatedList.push(machine);
    }
    setMachines(updatedList);
    localStorage.setItem("machines", JSON.stringify(updatedList));
  };

  const toggleMode = () =>{
    setMode ((prev) => (prev === "table" ? "modeAll" :"table"));
  };

  // render if n modeAll shown dasbhboard, else table
  if(mode === "modeAll"){
    return(
        <div>
        <Stack direction={"row"} spacing={2} sx={{mb:2}}>
            <Button startIcon= {<TableIcon/>} variant="outlined" onClick={toggleMode}>
            Back TO Table
            </Button>
            <Button variant="contained" onClick={handleAdd}>
                Add MAchine
            </Button>
        </Stack>

        <ModeAllDashboard machines={machines || []}/>

         {/* Keep the form available while in dashboard mode */}
        <MachineForm
          open={openForm}
          handleClose={() => setOpenForm(false)}
          saveMachine={saveMachine}
          machine={selectedMachine}
        />
      </div>
    );
  }


return(

    
    <div>
        <Stack direction="row" spacing={2} sx={{mb:2}}>

            <IconButton
        onClick={() => setIsDrawerOpen(true)}
        size='large'
        edge='start'
        color='inherit'
        aria-label='logo'>
        <MenuIcon />
      </IconButton>
      <Drawer
        anchor='left'
        open={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}>
        <Box p={2} width='250px' role='presentation' textAlign='center'>
          <Typography variant='h6' component='div'>
            Side Panel
          </Typography>
        </Box>
      </Drawer>

        <Button startIcon={<ModeIcon />} variant="outlined" onClick={toggleMode}>
          Mode All (Dashboard)
        </Button>

        <Button variant="contained" color="primary" onClick={handleAdd} style={{marginBottom: "10px"}}>
            ADD MACHINE
         </Button>
         </Stack>

        <TextField
        label="Serach By  MachineName Or OpreatoeName"
        variant="outlined"
        fullWidth margin="normal"
        value={serach}
        onChange={(e)=> setSearch(e.target.value)}/>

        <TableContainer component={Paper}>
            <Table>

                <TableHead>
                    <TableRow>

                        <TableCell>
                            <TableSortLabel 
                            active={orderBy==="machineId"}
                            direction={order}
                            onClick={()=>handelSort("machineId")}
                            >
                                ID
                            </TableSortLabel>
                        </TableCell>

                        <TableCell>
                            <TableSortLabel 
                            active={orderBy==="machineName"}
                            direction={order}
                            onClick={()=>handelSort("machineName")}>
                                NAME
                            </TableSortLabel>
                        </TableCell>

                        <TableCell>MANUFACTURE DATE</TableCell>

                        <TableCell>DESCRIPTION</TableCell>

                        <TableCell>LIFE</TableCell>

                        <TableCell>BREAKDOWN (Months)</TableCell>

                        <TableCell>
                            <TableSortLabel 
                            active={orderBy === "machineOperatorName"}
                              direction={order}
                              onClick={() => handelSort("machineOperatorName")}
                              >
                              OPRATORNAME
                           </TableSortLabel>
                        </TableCell>

                        <TableCell>MOBILE</TableCell>

                        <TableCell>EMAIL</TableCell>

                        <TableCell>ACTIONS</TableCell>

                    </TableRow>
                </TableHead>

                <TableBody>
                    {sortedMachines.map((machine)=>(
                        <TableRow key={machine.machineId}>
                            <TableCell>{machine.machineId}</TableCell>
                            <TableCell>{machine.machineName}</TableCell>
                            <TableCell>{machine.manfDate}</TableCell>
                            <TableCell>{machine.machineDescription}</TableCell>
                            <TableCell>{machine.machineLife}</TableCell>
                            <TableCell>{machine.machineBreakdownPeriod}</TableCell>
                            <TableCell>{machine.machineOperatorName}</TableCell>
                            <TableCell>{machine.operatorMob}</TableCell>
                            <TableCell>{machine.operatorEmail}</TableCell>

                             <TableCell>
                               <IconButton onClick={() => handleEdit(machine)}>
                                 <EditIcon />
                               </IconButton>
                               <IconButton onClick={() => handleDelete(machine.machineId)}>
                                 <DeleteIcon />
                               </IconButton>
                             </TableCell>
                        </TableRow>
                        
                    ))}
                        {sortedMachines.length === 0 && (
                        <TableRow>
                          <TableCell colSpan={9} align="center">
                            No machines found.
                          </TableCell>
                        </TableRow>
                    )}
                </TableBody>

            </Table>
        </TableContainer>


        <MachineForm
        open={openForm}
        handleClose={() => setOpenForm(false)}
        saveMachine={saveMachine}
        machine={selectedMachine}/>
      
      
    </div>
);
}
export default MachineTable;