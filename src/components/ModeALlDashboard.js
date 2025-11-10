import React, { useState } from "react";

import { Box, Card, CardContent, CardHeader, Grid, TextField, Typography } from "@mui/material";
import { Bar,BarChart, CartesianGrid, Cell, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

function parseLifeToMonths(lifeStr){
    if(!lifeStr){
        return 0;
    }
    
    const yearsMatch = lifeStr.match(/(\d+)\s*year/);
    const monthsMatch = lifeStr.match(/(\d+)\s*month/);
    const years = yearsMatch ? parseInt(yearsMatch[1], 10) : 0;
    const months = monthsMatch ? parseInt(monthsMatch[1], 10) : 0;
    return years * 12 + months;
}

function makeChartData(machine){
    const lifeMonths = parseLifeToMonths(machine.machineLife);
    const breakdownMonths = parseLifeToMonths(machine.machineBreakdownPeriod);
    return[
        {name:"Life (months)", value: lifeMonths},
        { name: "Breakdown", value: breakdownMonths },
    ];
}


export default function ModeALlDashboard({machines}){

      const [search, setSearch] = useState("");
      

  // Filter machines by search term
  const filteredMachines = (machines || []).filter(
    (m) =>
      m.machineName.toLowerCase().includes(search.toLowerCase()) ||
      m.machineOperatorName.toLowerCase().includes(search.toLowerCase())
  );
    return(
    <Box sx={{mt:2,  width: '100%'}}>


        <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          mb: 3, // margin bottom
        }}>
      
        <TextField
        label="Search by Machine Name or Operator Name"
        variant="outlined"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{
            width: "40%", 
            minWidth: "300px", 
          }}
      />
      </Box>

        <Grid container spacing={3} justifyContent="center" alignItems="flex-start"  sx={{ width: "100%", flexWrap: "wrap" }}>
            {filteredMachines.length > 0 ? (
          filteredMachines.map((m) => (
                <Grid item
              key={m.machineId}
              sx={{
                flex: "0 0 30%", 
                maxWidth: "30%",
                display: "flex",
                justifyContent: "center",
              }}>
                <Card variant="outlined"   
                sx={{
                  width: "500px", 
                  height: "450px", 
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: 3,
                  borderRadius: 3,
                  transition: "transform 0.3s",
                  "&:hover": {cursor:"pointer",border: "1px solid black" , transform: "scale(1.03)" },
                }}>
                        <CardHeader title={m.machineName} subheader={`ID: ${m.machineId}`}/>
                        <CardContent  sx={{ flexGrow: 1 }}>

                            <Typography variant="body2" gutterBottom>
                                <strong>Operator :</strong>{m.machineOperatorName}
                            </Typography>

                            <Typography variant="body2" gutterBottom>
                                <strong>MAnufactured :</strong>{m.manfDate}
                            </Typography>

                            <Typography variant="body2" gutterBottom>
                                <strong>Description :</strong>{m.machineDescription}
                            </Typography>

                            <Box sx={{height: 200, mt:1}}>
                                <ResponsiveContainer width={"100%"} height={"100%"}>
                                    <BarChart data={makeChartData(m)} barCategoryGap="30%">
                                        
                                        <CartesianGrid strokeDasharray={"3 3"}/>
                                        <XAxis dataKey={"name"}/>
                                        <YAxis/>
                                        <Tooltip/>
                                        <Legend/>
                                        {/* <Bar dataKey="value" name="Months" fill="#1976d2" barSize={40}/> */}
                                        <Bar dataKey="value" name="Months" barSize={40}>
                                          {makeChartData(m).map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={index === 0 ? "#1976d2" : "#ff9800"} />
                                          ))}
                                        </Bar>
                                    </BarChart>

                                </ResponsiveContainer>
                            </Box>

                            <Typography variant="caption" display={"block"} sx={{mt:1}}>
                                <strong>Life:</strong>{m.machineLife} (
                                    {parseLifeToMonths(m.machineLife)}months)  
                            </Typography>

                            <Typography variant="caption" display={"block"} sx={{ mt: 0.5 }}>
                              <strong>Breakdown:</strong> {m.machineBreakdownPeriod} (
                              {parseLifeToMonths(m.machineBreakdownPeriod)} months)
                            </Typography>

                        </CardContent>
                    </Card>
                </Grid>

            ))
        ):(
            <Grid item xs={12}>
            <Typography align="center">No machines found.</Typography>
          </Grid>
        )}
        </Grid>
    </Box>
    );
}