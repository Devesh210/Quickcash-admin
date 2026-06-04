import { useState, useEffect } from "react";
import Pagination from "../../element/Pagintion";
import { Link, useHistory, useParams } from 'react-router-dom';

// import { UserServices } from "../../services";


function WatchViewbrand() {
 
    const [listbrands, setListBrands] = useState([])

    useEffect(() => {
      getlistbrands()
    }, [])
  
    const getlistbrands = async () => {
      let result = await fetch('http://localhost:4000/api/getbrand')
      result = await result.json()
      setListBrands(result)
    }
  
    const handleButtonClick = async (_id) => {
      window.location.href = `/WatchAddModels?id=` + _id 
    }
  
    const handleButtonClick1 = async (_id) => {
      window.location.href = `/WatchViewModel?id=` + _id   
    }



  return (
    <div className="main-panel">
      <div className="content-wrapper">
        <div className="page-header">
          <h3 className="page-title">
            <span className="page-title-icon bg-gradient-info text-white mr-2">
              <i className="mdi mdi-home"></i>
            </span>{" "}
            Watch Brands
            
          </h3>
          <nav aria-label="breadcrumb">
            <ul className="breadcrumb">
              <li className="breadcrumb-item active" aria-current="page">
                <span></span>Overview{" "}
                <i className="mdi mdi-alert-circle-outline icon-sm text-primary align-middle"></i>
              </li>
            </ul>
          </nav>
        </div>
        <div className="row">
          <div className="col-lg-12 grid-margin">
            <div className="card mt-card">
              <div className="card-body">
                <div className="table-responsive">
                  <table className="table table-striped mat-table">
                    <thead>
                      <tr className="mat-header">
                        <th>S.No.</th>
                        <th>Brand</th>
                        <th style={{float:"right" , margin:"0 70px"}}>Action</th>

                      </tr>
                    </thead>
                    <tbody>
                    {
                          listbrands.map((item,index)=>
                        <tr>
                          <td>{index + 1}</td>
                          <td>{item.brand}</td>
                          <td style={{float:"right", margin:"0 40px"}}>
                            <Link className="btn btn-gradient-info btn-sm" onClick={() => handleButtonClick(item._id)}><i className="mdi mdi-plus"></i></Link> 
                            &nbsp;
                            <Link className="btn btn-gradient-primary btn-sm" onClick={() => handleButtonClick1(item._id)}><i className="mdi mdi-eye"></i></Link>
                            </td>
                          

                         
                        </tr>
                        )
                      }
                      </tbody>
                  </table>
                </div>
              
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WatchViewbrand;



