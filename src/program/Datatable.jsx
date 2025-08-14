import React, { useEffect, useState } from 'react';
import { userdata } from '../data';
import './Datatable.css';


const Datatable = () => {
    const [data, setData] = useState(userdata);
    const [search, setSearch] = useState("");

    // pagination
    const [perPageRecord, setPerPageRecord] = useState(10);
    const [currentPage, setCurrentPage] = useState(1);
    const [pageBtn, setPageBtn] = useState([]);

    // it create pagination button count
    const handlePaginationBtn = () => {
        let res = [];
        for (let i = 1; i <= Math.ceil(1000 / perPageRecord); i++) {
            res.push(i);
        }
        setPageBtn(res);
    };

    // it slice the array
    const handlePaginationRecord = () => {
        let last = currentPage * perPageRecord;
        let first = last - perPageRecord;

        let result = userdata.slice(first, last);
        setData(result);
    }

    useEffect(() => {
        handlePaginationBtn();
        handlePaginationRecord();
    }, [currentPage, perPageRecord]);

    // pagination : javascript
    const handleSearch = () => {
        let res = userdata.filter((item) => {
            if (
                item.first_name.toLowerCase().includes(search.toLowerCase()) ||
                item.last_name.toLowerCase().includes(search.toLowerCase()) ||
                item.email.toLowerCase().includes(search.toLowerCase()) ||
                item.gender.toLowerCase().includes(search.toLowerCase()) ||
                item.ip_address.toLowerCase().includes(search.toLowerCase())
            ) {
                return true;
            }
            return false;
        });
        setData(res);
    };

    console.log(data);
    return <div>
        <h2 align="center">Datatable</h2>

        <p align="center" className='search-bar'>Search : <input type="text" onChange={(e) => setSearch(e.target.value)} />
            <button onClick={handleSearch}>Search</button></p>

<div className='button-container' >
        { pageBtn.map((item, index) => {
                return(
                 <button key={index} onClick={() => setCurrentPage(item)}>
                    {item}
                    </button>
                );
            })}
        </div>

<p align="center">
    <select onChange={(e) => setPerPageRecord(e.target.value)}>
    <option value={10}>10</option>
    <option value={50}>50</option>
    <option value={100}>100</option>
    <option value={500}>500</option>
    </select>
    </p>
        <table border="2" cellPadding={5} cellSpacing={5} rules='all' align='center'>
            <thead>
                <tr>
                    <th>Id</th>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Email</th>
                    <th>Gender</th>
                    <th>Ip Address</th>
                </tr>
            </thead>
            <tbody>
                {data.map((item, index) => {
                    return (
                        <tr key={item.id || index}>
                            <td data-label="Id">{item.id}</td>
                            <td data-label="First Name">{item.first_name}</td>
                            <td data-label="Last Name">{item.last_name}</td>
                            <td data-label="Email">{item.email}</td>
                            <td data-label="Gender">{item.gender}</td>
                            <td data-label="Ip Address">{item.ip_address}</td>
                        </tr>
                    )
                })}
            </tbody>
        </table>
        </div>
 

}

export default Datatable;
