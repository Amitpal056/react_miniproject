import "./app.css";
import Card from './component/card.jsx'
import Jobs from './component/jobs.js'
// import Introd from "./component/intro.jsx";
// import Navbar from "./component/navbar.jsx";


const App = () => {
  return(
      Jobs.map((val) =>{
        return <Card company = {val.companyName} logo = {val.companyLogo} date={val.postDate} profile={val.profile} t1={val.tag1} t2={val.tag2} pay={val.stipend} loc={val.location} />
      })
    
  )
};

export default App;
