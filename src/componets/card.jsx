import React from 'react'

const card = (props) => {

  console.log(props.company);
  return (
    <div>
       <div className="card">
        <div className="top">
          <img src={props.brand} alt="" />
          <button>save  </button>
        </div>
       
         <div className="center">
            <h3>{props.company} <span>5 days ago</span></h3>
            <h2>{props.post}</h2>
            <div className='tag'>
          <h4>{props.tag1}</h4>
          <h4>{props.tag2}</h4>
        </div>
        </div>
       
        
        <div className="bottom">
          <div>
            <h3>{props.pay}</h3>
            <p>Mumbai, India</p>
          </div>
          <div>
            <button>Apply Now</button>
          </div>

        </div>
      </div>
    </div>
  )
}

export default card
