import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { displayDate } from "../../../utils";
import { Link,useParams } from 'react-router-dom';
import Loader from "../../common/Loader";
import swal from "sweetalert";



import Pagination from "../../element/Pagintion";

function ElectronicsEnquiries() {
  const [products, setProducts] = useState([]);
  const [totalproduct, setTotalProduct] = useState(0);
  const [page, setPage] = useState(1);
  let [isLoading, setIsLoading] = useState(false);


  useEffect(() => {
    getProducts();
  }, []);

  const customURL = window.location.href
  const params = new URLSearchParams(customURL.split('?')[1])
  const ParamValue = params.get('id')

  const getProducts = async (pageNo = page) => {
    // let result = await fetch("http://localhost:7000/watchproduct");
    setIsLoading(true)
    let result = await fetch("http://localhost:4000/api/electronicslist");
    result = await result.json();
    setProducts(result);
    setTotalProduct(result.length)
    setIsLoading(false)

  }

  console.warn("products", products);

  const deleteProduct = async (id) => {
    let result = await fetch(
      `http://localhost:4000/api/electronicsdelete/${id}`,
      {
        method: "Delete",
      }
    );
    result = await result.json();
    toast.success("Enquiry Deleted Successfully");

    // alert('Enquiry Deleted Successfully')
    if (result) {
      getProducts();
    }
  };

  const AcceptEnquiry = async (obj) => {
  
    let verifyObj = {
      id: obj._id,
      enquirystatus: 1,

    };
    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    var requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: JSON.stringify(verifyObj),
      redirect: "follow",
    };

    let result = await fetch(
      "http://localhost:4000/api/electronicsenquirystatusupdate",
      requestOptions
    )
      // .then((response) => response.text())
      // .then((result) => console.log(result))
      // .catch((error) => console.log("error", error));
  
      if(result.status){
        getProducts();
        }
        else{
          swal("","Something Went Wrong","error")
        }

};

  const getelectronicsbrandname = async (id) => {
    let result = await fetch(`http://localhost:4000/api/getelectronicsbrandname/${id}`);
    result = await result.json();  
  }

  const handlePageClick = (n) => { setPage(n); getProducts(n)};

  const handleButtonClick = async (_id) => {
    window.location.href = `/ElectronicsEnquiryList?id=` + _id 
  }



  return (
    <div className="main-panel">
      <div className="content-wrapper">
        <div className="page-header">
          <h3 className="page-title">
            <span className="page-title-icon bg-gradient-info text-white mr-2">
              <i className="mdi mdi-home"></i>
            </span>{" "}
            Electronics Enquiry
          </h3>
          
        </div>
        <div className="row">
          <div className="col-lg-12 grid-margin">
            <div className="card mt-card">
              <div className="card-body">
                <div className="table-responsive">
                <Loader isLoading={isLoading} />

                  <table className="table table-striped mat-table enquireisss">
                    <thead>
                      <tr className="mat-header">
                      <th>S.No.</th>
                        <th>Enquiry ID</th>
                        <th>User Name</th>
                        <th>User Email</th>
                        <th>Brand</th>
                        <th>Product-Type</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.length > 0 ? products.map((item, index) => {

                        return (
                          <tr>
                           <td>{index + 1}</td>
                        <td>{item._id}</td>
                        <td>{item.name}</td>
                        <td>{item.email}</td>
                        <td>{item.brandData[0]['brand']}</td>
                        <td>{item.producttype}</td>
                       
                        <td>
                          {item.producttype == "sell" ?
                        <div className="btn-group" role="group" aria-label="Basic example">

                        <Link type="button" className="btn btn-gradient-primary btn-sm" onClick={() => handleButtonClick(item._id)}>
                            <i className="mdi mdi-eye" style={{fontSize:"20px"}}></i>
                          </Link>
                          
                          <Link to={`/ElectronicsSellerList?id=${item._id}`} type="button" className="btn btn-gradient-info btn-sm"  style={{ marginLeft: "5px"}}>
                              <i className="mdi mdi-account-multiple-plus" style={{fontSize:"20px"}}></i>
                            </Link>

                          <span
                            style={{ margin: "0 5px" }}
                            className="btn btn-danger btn-sm"
                            title="Delete Enquiry"
                            onClick={() => deleteProduct(item._id)}
                          >
                            <i
                            className="mdi mdi-trash-can-outline"
                              style={{fontSize:"20px"}}
                            ></i>
                          </span>

                          <button
                                    onClick={(e) => AcceptEnquiry(item)}
                                    type="button"
                                    className={
                                      "btn " +
                                      (item.enquirystatus
                                        ? "btn-warning "
                                        : "btn-success") +
                                      " btn-sm"
                                    }
                                  >
                                    {item.enquirystatus ? "Accepted" : <i
                                      className="mdi mdi-account-check"
                                      style={{ fontSize: "20px" }}
                                    ></i>}
                                    
                                  </button>
                        
                         
                          </div>
                          :
                          <div className="btn-group" role="group" aria-label="Basic example">

                        <Link type="button" className="btn btn-gradient-primary btn-sm" onClick={() => handleButtonClick(item._id)}>
                            <i className="mdi mdi-eye" style={{fontSize:"20px"}}></i>
                          </Link>
                          
                          {/* <Link to={`/ElectronicsSellerList?id=${item._id}`} type="button" className="btn btn-gradient-success btn-sm"  style={{ marginLeft: "5px"}}>
                              <i className="mdi mdi-account-multiple-plus" style={{fontSize:"20px"}}></i>
                            </Link> */}

                          <span
                            style={{ margin: "0 5px" }}
                            className="btn btn-danger btn-sm"
                            title="Delete Enquiry"
                            onClick={() => deleteProduct(item._id)}
                          >
                            <i
                            className="mdi mdi-trash-can-outline"
                              style={{fontSize:"20px"}}
                            ></i>
                          </span>

                          <button
                                    onClick={(e) => AcceptEnquiry(item)}
                                    type="button"
                                    className={
                                      "btn " +
                                      (item.enquirystatus
                                        ? "btn-warning "
                                        : "btn-success") +
                                      " btn-sm"
                                    }
                                  >
                                    {item.enquirystatus ? "Accepted" : <i
                                      className="mdi mdi-account-check"
                                      style={{ fontSize: "20px" }}
                                    ></i>}
                                    
                                  </button>
                        
                         
                          </div>
                          }
                        </td>
                          </tr>
                        );
                      })
                      :<h4>No Data Found</h4>}
                    </tbody>
                  </table>
                </div>
                <Pagination onPaginate={handlePageClick} total={totalproduct} perPage={10} />

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ElectronicsEnquiries;
