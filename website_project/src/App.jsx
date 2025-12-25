import React from 'react'
import Page1 from "../src/component/Page1/Page1"

const App = () => {
  const users = [
    {
      img: "https://plus.unsplash.com/premium_photo-1731355866971-42046925bb95?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8d29ya2luZyUyMHByb2Zlc3Npb25hbHN8ZW58MHx8MHx8fDA%3D",
      info: "A Data Scientist is a software industry specialist who analyzes large amounts of data to help companies make better decisions. They use programming, statistics, and machine learning techniques to find patterns and trends in data.",
      tag: "Satisfied",
      color: "red",
    },
    {
      img: "https://media.istockphoto.com/id/1477871401/photo/portrait-of-happy-young-businesswoman-arms-crossed-with-looking-at-camera-on-white-background.webp?a=1&b=1&s=612x612&w=0&k=20&c=Yv0Xx4Sl54NsId-FNpm8Bd2YlM56gCK3VBmmx-CR_uw=",
      info: "A Cyber Security Expert is a professional who specializes in protecting software systems and networks from cyber threats. They work on securing applications, preventing hacking attempts, and ensuring data privacy.",
      tag: "Underserved",
      color: "green"
    },
    {
      img: "https://media.istockphoto.com/id/1413766112/photo/successful-mature-businessman-looking-at-camera-with-confidence.webp?a=1&b=1&s=612x612&w=0&k=20&c=774fm_pppNJj-S1mSrArKVe08CLr4C1S2wZaImayyng=",
      info: "A Software Developer is a specialist who designs, builds, and maintains software applications used by millions of people. They are experts in programming languages such as Java, Python, JavaScript, or C++",
      tag: "Underbanked",
      color: "blue",
    }
  ];
  
  return (
    <div>
      <Page1 users={ users } />
    </div>
  )
}

export default App
