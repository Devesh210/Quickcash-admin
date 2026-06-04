import { useState, useEffect } from "react";
import Pagination from "../../element/Pagintion";
import { Link, useHistory, useParams } from 'react-router-dom';

// import { UserServices } from "../../services";


function WatchViewModel() {
 
    const customURL = window.location.href
    const params = new URLSearchParams(customURL.split('?')[1])
    const ParamValue = params.get('id')
    const [listmodels, setListModels] = useState([])
    const [brandname, setbrandname] = useState()
  
    useEffect(() => {
      getlistmodels()
    }, [])

    useEffect(() => {
      getbrandname()
    }, [])
    
    const getlistmodels = async () => {
      let result = await fetch('http://localhost:4000/api/getmodel', {
        method: 'post',
        body: JSON.stringify({ ParamValue }),
        headers: {
          'Content-Type': 'application/json',
        },
      })
      result = await result.json()
      setListModels(result)
    }
    
    const getbrandname = async () => {
      // let result = await fetch("http://localhost:7000/watchproduct");
      let result = await fetch(`http://localhost:4000/api/getbrandname/${ParamValue}`);
      result = await result.json();
      setbrandname(result);
  
    };
    console.warn("brandname", brandname);


  
    const handleButtonClick = async () => {
      window.location.href = `/WatchAddModels?id=` + ParamValue
    }

   
    

  return (
    <div className="main-panel">
      <div className="content-wrapper">
        <div className="page-header">
          <h3 className="page-title">
            <div>
            <span className="page-title-icon bg-gradient-info text-white mr-2">
              <i className="mdi mdi-home"></i>
            </span>
            Watch Models
           
           </div>
            
          </h3>
          <nav aria-label="breadcrumb">
            <ul className="breadcrumb">
              <li className="breadcrumb-item active" aria-current="page">
              <button type="button" className="btn btn-gradient-success btn-sm btn-icon-text" style={{float:'right'}} 
                        onClick={() => handleButtonClick(ParamValue)}>
                        <i className="mdi mdi-message-plus"></i>
                         Add Model
                        </button>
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
                        <th>Models</th>
                       

                      </tr>
                    </thead>
                    {
                          listmodels.map((item,index)=>
                      <tbody>
                        <tr>
                          <td>{index + 1}</td>
                          <td>{item.model}</td>
                          
                          

                         
                        </tr>
                      </tbody>
                        )
                    }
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

export default WatchViewModel;
