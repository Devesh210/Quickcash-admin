import { useState, useEffect } from "react";
import Pagination from "../../element/Pagintion";
import { Link, useHistory, useParams } from 'react-router-dom';

// import { UserServices } from "../../services";


function ElectronicsViewbrand() {
 
    const [listbrands, setListBrands] = useState([])

    useEffect(() => {
      getlistbrands()
    }, [])
  
    const getlistbrands = async () => {
      let result = await fetch('http://localhost:4000/api/getelectronicsbrand')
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
            Electronics Brands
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

                      </tr>
                    </thead>
                    <tbody>
                    {
                          listbrands.map((item,index)=>
                        <tr>
                          <td>{index + 1}</td>
                          <td>{item.brand}</td>
                         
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

export default ElectronicsViewbrand;
