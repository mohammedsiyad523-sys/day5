import React, { useEffect, useState } from 'react'
import { Button, TextField } from '@mui/material'
import axios from 'axios'
import { useLocation, useNavigate } from 'react-router-dom'

const Addt = () => {
  var [data, setdata] = useState({ name: "", age: "", department: "", year: "" })
  var navigate = useNavigate()
  var location = useLocation()
  console.log(location.state)

  const handleinput = ((e) => {
    setdata({ ...data, [e.target.name]: e.target.value })
    console.log(data)
  })

  const handleadd = (() => {
    if (location.state != null) {
      //update
      axios.put("http://localhost:3010/edit/" + location.state.val._id, data)
        .then((res) => {
          alert(res.data)
          navigate("/View")
        })
    }

    else {
      //add
      axios.post("http://localhost:3010/add", data)
        .then((res) => {
          alert(res.data)
          navigate("/View")

        })
    }
  })

  useEffect(() => {
    if (location.state != null) {
      setdata({  ...data,
        name: location.state.val.name,
        age: location.state.val.age,
        department: location.state.val.department,
        year: location.state.val.year,

      })
    }
  }, [])

  return (
    <div>
      <h3>Add Student Details</h3>
      <TextField variant="filled" label="Name"
        name="name" value={data.name} onChange={handleinput} /><br /><br />

      <TextField variant="filled" label="Age"
        name="age" value={data.age} onChange={handleinput} /><br /><br />


      <TextField variant="filled" label="Department"
        name="department" value={data.department} onChange={handleinput} /><br /><br />

      <TextField variant="filled" label="Year"
        name="year" value={data.year} onChange={handleinput} /><br /><br />

      <Button variant="contained" onClick={handleadd}>Add</Button>
    </div>
  )
}

export default Addt