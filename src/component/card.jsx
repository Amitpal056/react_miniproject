import React from 'react'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBookmark } from "@fortawesome/free-regular-svg-icons";
const card = (props) => {
  return (
    <div className="outerDiv">
        <div className="header">
          
            <img
              src= {props.logo}
              alt="not loaded"
            />
          
          <button>
            <p>Save</p>
            <FontAwesomeIcon icon={faBookmark} />
          </button>
        </div>
        <div className="body">
          <div className="first">
            <h3 id="meta"> {props.company} </h3>
            <h3 className="posting-date"> {props.date} </h3>
          </div>
          <h2 id="role"> {props.profile} </h2>
          <div className="last">
            <span> {props.t1} </span>
            <span> {props.t2} </span>
          </div>
        </div>
        <div className="footer">
          <div className="working">
            <h3> {props.pay} </h3>
            <p> {props.loc} </p>
          </div>
          <button>Apply Now</button>
        </div>
      </div>
  )
}

export default card
