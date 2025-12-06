import React from 'react'
import { AppBar, Toolbar, Button } from '@mui/material';
import { Link } from 'react-router-dom'
const Navbar = () => {
  return (
    <div>
          <AppBar>
              <Toolbar>
                  <h4>STUDENT APP   </h4>&nbsp;&nbsp;
                  <Link to="/add
        ">
            <Button variant='contained'>ADD</Button> &nbsp;&nbsp;
        </Link> &nbsp;&nbsp;
        <Link to="/">
            <Button variant='contained'>VIEW</Button>
        </Link>&nbsp;&nbsp;
              </Toolbar>
          </AppBar>
          <br /><br /><br /><br />
      </div>
  )
}

export default Navbar
