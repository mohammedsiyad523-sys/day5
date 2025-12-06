import React, { useState } from 'react'
import { Button } from '@mui/material';
import { TableContainer, TableHead, TableCell, TableRow, TableBody, Table } from '@mui/material'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
const Viewtrail = () => {
    var [student, setStudent] = useState([])
    var navigate = useNavigate()
    axios.get("http://localhost:3044/view")
        .then((res) => {
            console.log(res.data)
            setStudent(res.data)

        })

    const deleteHandler = (id) => {
        console.log(id)
        axios.delete("http://localhost:3044/del/" + id)
            .then((res) => {
                alert(res.data)
            })
    }

    const updateHandler = (val) => {
        navigate("/add", { state: { val } })
    }

    return (
        <div>
            <TableContainer>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>NAME</TableCell>
                            <TableCell>AGE</TableCell>
                            <TableCell>DEPT</TableCell>
                            <TableCell>YEAR</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {student.map((val) => {
                            return (
                                <TableRow>
                                    <TableCell>{val.name}</TableCell>
                                    <TableCell>{val.age}</TableCell>
                                    <TableCell>{val.department}</TableCell>
                                    <TableCell>{val.year}</TableCell>
                                    <Button variant='contained' onClick={() => { deleteHandler(val._id) }}>DELETE</Button>&nbsp;&nbsp;
                                    <Button variant='contained' onClick={() => { updateHandler(val) }}>UPDATE</Button>
                                </TableRow>
                            )
                        })}
                    </TableBody>
                </Table>
            </TableContainer>
        </div>
    )
}

export default Viewtrail
