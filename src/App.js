import React from 'react' ;
import {Navbar,} from './components';
import {Header, AboutUs,SpecialMenu, Laurels,Chef,FindUs, Footer} from './container' ;
import './App.css' ;
import './index.css';


const App = () => {
  return (
    <div>
      <Navbar/>
      <Header/>
      <AboutUs/>
      <SpecialMenu/>
      <Chef/>
      <FindUs/>
      <Laurels/>
      <Footer/>
    </div>
  )
}

export default App
