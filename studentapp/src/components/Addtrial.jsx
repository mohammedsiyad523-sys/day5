import React, { useEffect, useState } from 'react'
import { TextField, Button } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom'
import axios from 'axios'
const Addtrial = () => {
  var [data, setData] = useState({ name: "", age: "", department: "", year: "" })
  var navigate = useNavigate()
  var location = useLocation()

  const handleInput = ((e) => {
    setData({ ...data, [e.target.name]: e.target.value })
    console.log(data)
  })
  const addHandler = (() => {
    if (location.state != null) {
      axios.put("http://localhost:3044/edit/" + location.state.val._id, data)
        .then((res) => {
          alert(res.data)
          navigate("/")
        })
    }

    else {
      axios.post("http://localhost:3044/add", data)
        .then((res) => {
          alert(res.data)
          navigate("/")
        })
    }

    useEffect(() => {
      if (location.state != null) {
        setData({
          ...data,
          name: location.state.val.name,
          age: location.state.val.age,
          department: location.state.val.department,
          year: location.state.val.year,
        })
      }

    }, [])

    return (
      <div>
        <h1>add</h1>
        <TextField label="name" variant="filled" name="name" value={data.name} onChange={handleInput} />
        <br /><br />
        <TextField label="age" variant="filled" name="age" value={data.age} onChange={handleInput} />
        <br /><br />
        <TextField label="department" variant="filled" name="department" value={data.department} onChange={handleInput} />
        <br /><br />
        <TextField label="year" variant="filled" name="year" value={data.year} onChange={handleInput} />
        <br /><br />
        <Button variant='contained' onClick={addHandler} >ADD</Button>
      </div>)
  }
  )
}

export default Addtrial
