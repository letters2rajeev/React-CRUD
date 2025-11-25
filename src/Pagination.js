import React from 'react'

const Pagination = ({totalPosts, postsPerPage, setCurrentPage}) => {
    let pages = [];
    for(let i=1; i<= Math.ceil(totalPosts/postsPerPage);i++){
        pages.push(i);
    }
  return (
    <div>Pages:
      {
      pages.map((page, index)=>{
        return <button onClick={()=>setCurrentPage(page)} key={index}>{page}</button>
      })
      }
    </div>
  )
}

export default Pagination
