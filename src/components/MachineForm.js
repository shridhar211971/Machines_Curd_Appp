import React, { useEffect, useState } from "react";
// import{Dialog}from "@mui/material";
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField } from "@mui/material";


//State and Initail state
function MachineForm({open, handleClose, saveMachine, machine}){
    const [formData, setFormData] = useState({
    machineId: "",
    machineName: "",
    manfDate: "",
    machineDescription: "",
    machineLife: "",
    machineBreakdownPeriod: "",
    machineOperatorName: "",
    operatorMob: "",
    operatorEmail: "",
    });

    //Fill the DAta
useEffect(() => {
  if (machine) setFormData(machine);
  else
    setFormData({
      machineId: "",
      machineName: "",
      manfDate: "",
      machineDescription: "",
      machineLife: "",
      machineBreakdownPeriod: "",
      machineOperatorName: "",
      operatorMob: "",
      operatorEmail: "",
    });
}, [machine]);

//Input Handdle
const handleChange = (e) => {
    setFormData({ 
        ...formData, 
        [e.target.name]: e.target.value 
    });
};

const handleSubmit = () => {
    saveMachine(formData);
    handleClose();

    setFormData({
    machineId: "",
    machineName: "",
    manfDate: "",
    machineDescription: "",
    machineLife: "",
    machineBreakdownPeriod: "",
    machineOperatorName: "",
    operatorMob: "",
    operatorEmail: "",
  });
};




return(
    <Dialog open={open} onClose={handleClose} fullWidth>
        <DialogTitle>
        {machine ? "Edit Machine Details" : "Add New Machine"}
      </DialogTitle>
      <DialogContent dividers>
        <TextField
          label="Machine ID"
          name="machineId"
          fullWidth
          margin="dense"
          value={formData.machineId}
          onChange={handleChange}
        />
        <TextField
          label="Machine Name"
          name="machineName"
          fullWidth
          margin="dense"
          value={formData.machineName}
          onChange={handleChange}
        />
        <TextField
          label="Manufacture Date"
          name="manfDate"
          fullWidth
          margin="dense"
          type="date"
          InputLabelProps={{ shrink: true }}
          value={formData.manfDate}
          onChange={handleChange}
        />
        <TextField
          label="Description"
          name="machineDescription"
          fullWidth
          margin="dense"
          value={formData.machineDescription}
          onChange={handleChange}
        />
        <TextField
          label="Life"
          name="machineLife"
          fullWidth
          margin="dense"
          value={formData.machineLife}
          onChange={handleChange}
        />
        <TextField
          label="Breakdown Period (e.g. 30 or 2 years 6 months)"
          name="machineBreakdownPeriod"
          fullWidth
          margin="dense"
          value={formData.machineBreakdownPeriod}
          onChange={handleChange}
        />
        <TextField
          label="Operator Name"
          name="machineOperatorName"
          fullWidth
          margin="dense"
          value={formData.machineOperatorName}
          onChange={handleChange}
        />
        <TextField
          label="Operator Mobile"
          name="operatorMob"
          fullWidth
          margin="dense"
          value={formData.operatorMob}
          onChange={handleChange}/>

        <TextField
          label="Operator Email"
          name="operatorEmail"
          fullWidth
          margin="dense"
          value={formData.operatorEmail}
          onChange={handleChange}
        />
      </DialogContent>

      <DialogActions>
        <Button onClick={handleClose} color="error" variant="outlined">
          Cancel
        </Button>
        <Button onClick={handleSubmit} color="primary" variant="contained">
          Save
        </Button>
      </DialogActions>
    </Dialog>

);
}

export default MachineForm;

