import Link from 'next/link';
import Head from 'next/head';
import React, { useState, useEffect } from "react";
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import styles from './app.module.css';
import Breadcrumbs from '@mui/material/Breadcrumbs';


export default function Bibliography(props) {

    return (
        <div style={{
        backgroundColor: 'lightgrey',
      }} >
            <Head>
                <title>Bibliography</title>
            </Head>

            <Breadcrumbs aria-label="breadcrumb">

            <Link href="/Main">
              Main Page
            </Link>
            <Link href="/Evolution">
            Evolution of Personal Web Pages
            </Link>
            <Link href="/JobMarket">
            Job Market
            </Link>
            <Link href="/CaseStudy">
            Case Study
            </Link>
            <Link href="/Bibliography" aria-current="page">
            Bibliography
            </Link>

            </Breadcrumbs>

            <Typography className = {styles.cardLarge} variant="h3" component="h2" color="blue" gutterBottom>
                      <center>Bibliography</center>        
            </Typography>  

            <center>

            <Typography className = {styles.cardLarge} variant="h5" component="h2" color="blue" gutterBottom>
            <div className="csl-bib-body">
  <div className="csl-entry">Djajadiningrat, J. P., et al. “Interaction Relabelling and Extreme Characters: Methods for Exploring Aesthetic Interactions.” <i>Proceedings of the Conference on Designing Interactive Systems Processes, Practices, Methods, and Techniques - DIS ’00</i>, ACM Press, 2000, pp. 66–71. <i>DOI.org (Crossref)</i>, doi:10.1145/347642.347664.</div>
  <br></br>
  <div className="csl-entry">“How My Personal Website Helped Me Land My Dream Job.” <i>The Muse</i>, https://www.themuse.com/advice/how-my-personal-website-helped-me-land-my-dream-job. Accessed 3 May 2021.</div>
    <br></br>
  <div className="csl-entry">Manovich, Lev. “The Language of Cultural Interfaces.” <i>New Media, Old Media</i>.</div>
    <br></br>
  <div className="csl-entry">“Personal Web Page.” <i>Wikipedia</i>, 18 Dec. 2020. <i>Wikipedia</i>, https://en.wikipedia.org/w/index.php?title=Personal_web_page&amp;oldid=995000126.</div>
    <br></br>
  <div className="csl-entry">Sigelman, Jeffrey Selingo and Matt. “The Crisis of Unemployed College Graduates.” <i>Wall Street Journal</i>, 4 Feb. 2021. <i>www.wsj.com</i>, https://www.wsj.com/articles/the-crisis-of-unemployed-college-graduates-11612454124.</div>
    <br></br>
  <div className="csl-entry"><i>The Labor Market for Recent College Graduates - FEDERAL RESERVE BANK of NEW YORK</i>. https://www.newyorkfed.org/research/college-labor-market/index.html. Accessed 3 May 2021.</div>
    <br></br>
  <div className="csl-entry">thomasfrank. “The Essential Components of a Personal Website (Examples Included).” <i>College Info Geek</i>, 27 Mar. 2014, https://collegeinfogeek.com/essential-components-of-personal-websites/.</div>
</div>
           </Typography>
           </center>

        </div>
      )
  }