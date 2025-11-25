import logo from './logo.svg';
import './App.css';
import { useEffect, useState } from 'react';
import ListCoins from './ListCoins';
import Pagination from './Pagination';
import DynamicForm from './DynamicForm';
import CRUD from './CRUD/CRUD';
import ButtonAction from './ButtonAction';
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Add from './UserCRUD/Add';
import Edit from './UserCRUD/Edit';
import Home from './UserCRUD/Home';
import Read from './UserCRUD/Read';
import 'bootstrap/dist/css/bootstrap.min.css'

function App() {

  const [data, setData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [postPerPage, setPostPerPage] = useState(10);

  const lastPostIndex = currentPage * postPerPage;
  const firstPostIndex = lastPostIndex - postPerPage;
  const currentPosts = data.slice(firstPostIndex, lastPostIndex);
  // useEffect(()=>{
  //   fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&sparkline=false')
  //   .then(res=>res.json())
  //   .then((rslt) => {
  //     setData(rslt);
  //     console.log(rslt); 
  //   })
    
  // },[]);
  
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/usersCRUD/" element={<Home />} />
          <Route path="/usersCRUD/read/:id" element={<Read />} />
          <Route path="/usersCRUD/add" element={<Add />} />
          <Route path="/usersCRUD/edit/:id" element={<Edit />} />
        </Routes>
      </BrowserRouter>
      {/* <ButtonAction /> */}
      {/* <CRUD /> */}
      {/* <DynamicForm /> */}
      {/* <ListCoins coinsData = {currentPosts} />
      <Pagination totalPosts = {data.length} 
      postsPerPage={postPerPage} setCurrentPage={setCurrentPage} /> */}
    </div>
  );
}

export default App;
