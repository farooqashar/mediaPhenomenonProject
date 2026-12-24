import Head from 'next/head';
import Link from 'next/link';
import React, { useState, useEffect } from "react";
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import Avatar from '@mui/material/Avatar';
import CardHeader from '@mui/material/CardHeader';
import IconButton from '@mui/material/IconButton';
import styles from './app.module.css';

export default function App() {

  return (
    
    <div className = {styles.body}>

      <Head>
        <title>Media Phenomenon</title>
      </Head>

      <main className = {styles.body}>
        
    <Card style={{
        backgroundColor: 'lightgrey',
      }} variant="outlined">

          <CardHeader 

          avatar={
            <Avatar aria-label="">
              MP
            </Avatar>
          } 

          action={
            <IconButton aria-label="Media Infrastructure">
            </IconButton>
          }
          title="Media Phenomenon"
          subheader="2021"
        ></CardHeader>

          <CardContent>

            <Typography className = {styles.cardLarge} variant="h1" component="h2" color="blue" gutterBottom>
                <center>Media Phenomenon: Personal Websites</center>        
            </Typography>

            <Typography className = {styles.cardMain} variant="h4" component="h2" color="blue" gutterBottom>
                <center>Personal websites have been revolutionizing the way that individuals seek to maintain a digital identity, especially for economic purposes.</center>        
            </Typography>

          </CardContent>

          <center><img width="500" height="300" src = "https://cdn.dribbble.com/users/1411165/screenshots/9396004/media/e63670638e6b16643dfd9731e55348d6.png"></img></center>
        <CardActions style={{justifyContent: 'center'}}>

          <Button component={Link} href="/Main" variant="contained" color="primary">Click To Get Started</Button>

      </CardActions>

    </Card>

   </main>

    </div>
  )

}
