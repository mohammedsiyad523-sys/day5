import React from 'react'
import { TextField, Button } from '@mui/material';
const Add = () => {
}
const deleteHandler = (id) => {
    console.log(id)
    axios.delete("" + id)
        .then((res) => {
        alert
    })
    return (
        <div>
            <TextField label="name" variant="filled" onChange={deleteInput}  />
            <br /><br />
            <TextField label="department" variant="filled" onChange={deleteInput}  />
            <br /><br />
            <TextField label="semester" variant="filled" onChange={deleteInput}  />
            <br /><br />
            <TextField label="year" variant="filled" onChange={deleteInput} />
            <br /><br />
            <Button variant='contained' onClick={deleteHandler(val._id)}>CHANGE NAME</Button> 
        </div>
    )

}

export default Add