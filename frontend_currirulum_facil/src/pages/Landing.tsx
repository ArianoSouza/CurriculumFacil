import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import Container from '@mui/material/Container';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import '../styles/lading.css' 

export default function Lading(){
   return(
    <>
    <header>
        <img src="" alt="" />
        <div className='desktop-header-buttons'>
            <button>Cadastro</button>
            <button>Login</button>
        </div>
        <div className='mobile-accordion'>
            <button>open</button>
        </div>
    </header>
    </>
   )

}