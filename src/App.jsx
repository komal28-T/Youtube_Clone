import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import MainBox from './components/MainBox'
import Style from './css/App.module.css'

const App = () => {


  let [toggle, setToggle] = useState(true);

  return (
    <>
      <div className={Style.layout}>
        <Navbar setToggle={ setToggle} toggle={toggle} />
        <div className={Style.mainLayout}>
          <Sidebar toggle={ toggle} />
            <MainBox/>
       </div>
      </div>
    </>
  )
}

export default App