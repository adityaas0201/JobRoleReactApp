import React from 'react'

const BtnContainer = ({jobs,setCurrentItem,currentItem}) => {
  return (
    <div className='btn-conatiner'>
      {jobs.map((job,index)=>{
        return <button onClick={()=>setCurrentItem(index)} key={job.id} className={index===currentItem ? 'job-btn active-btn':'job-btn'}>{job.company}</button>
      })}
    </div>
  )
}

export default BtnContainer
