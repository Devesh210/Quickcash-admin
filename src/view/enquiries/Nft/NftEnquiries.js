import { useState, useEffect } from "react";
import { toast } from "react-toastify";

import Pagination from "../../element/Pagintion";

function BagEnquiries() {

    const [products, setProducts] = useState([]);
    const [totalCategory, setTotalCategory] = useState(0);
  
    const [page, setPage] = useState(1);
  
  
    useEffect(() => {
      getProducts();
    }, []);
  
    const getProducts = async (pageNo = page) => {
      // let result = await fetch("http://localhost:7000/watchproduct");
      let result = await fetch("http://localhost:4000/api/nftlist");
      
  
      result = await result.json();
      setProducts(result);
  
      // changed part
    };
    console.warn("products", products);

    const deleteProduct = async (id) => {
        let result = await fetch(`http://localhost:4000/api/nftdelete/${id}`, {
          method: 'Delete',
        })
        result = await result.json()
        toast.success("Enquiry Deleted Successfully");
    
        // alert('Enquiry Deleted Successfully')
        if (result) {
          getProducts()
        }
      }
  
    const handlePageClick = (n) => { setPage(n); getProducts(n); }
  
    return (
        <div className="main-panel">
            <div className="content-wrapper">
                <div className="page-header">
                    <h3 className="page-title">
                        <span className="page-title-icon bg-gradient-info text-white mr-2">
                            <i className="mdi mdi-home"></i>
                        </span> Bag Enquiry
                    </h3>
                    <nav aria-label="breadcrumb">
                        <ul className="breadcrumb">
                            <li className="breadcrumb-item active" aria-current="page">
                                <span></span>Overview <i
                                    className="mdi mdi-alert-circle-outline icon-sm text-primary align-middle"></i>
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
                        <th>UserID</th>
                        <th>Brand</th>
                        <th>Model</th>
                        <th>Rmodelno</th>
                        <th>Year</th>
                        <th>Size</th>
                        <th>Days</th>
                        <th>Box</th>
                        <th>Bill</th>
                        <th>Paper</th>
                        <th>Desc</th>
                        <th>Billimg</th>
                        <th>Img</th>
                        <th>Policy</th>
                        <th>User Name</th>
                        <th>User Email</th>
                        <th>User Contact</th>
                        <th>Time</th>
                        <th>Message</th>
                        <th>Action</th>

                      </tr>
                                        </thead>
                                        {
                          products.map((item,index)=>
                      <tbody>
                        <tr>
                          <td>{index + 1}</td>
                          <td>{item._id}</td>
                          <td>{item.brand}</td>
                          <td>{item.model}</td>
                          <td>{item.rmodelno}</td>
                          <td>{item.year}</td>
                          <td>{item.size}</td>
                          <td>{item.days}</td>
                          <td>{item.box}</td>
                          <td>{item.bill}</td>
                          <td>{item.paper}</td>
                          <td>{item.desc}</td>
                          {/* <td>{item.billfile.split(",").slice(0, 1).map(item1 => (
                              <img src={`/uploads/${item1.replace(/['"]+/g, '')}`} alt="file" />
                              ))}</td>
                          <td>{item.imagefile.split(",").slice(0, 1).map(item1 => (
                              <img src={`/uploads/${item1.replace(/['"]+/g, '')}`} alt="file" />
                              ))}</td> */}
                              <td>
                            <img src={item.billfile} alt="" />
                          </td>
                          <td>
                            <img src={item.imagefile} alt="" />
                          </td>
                          <td>{item.policy}</td>
                          <td>{item.name}</td>
                          <td>{item.email}</td>
                          <td>{item.contact}</td>
                          <td>{item.time}</td>
                          <td>{item.message}</td>
                          <td>
                            <span
                              style={{ marginRight: "10px" }}
                              className="btn btn-danger btn-sm"
                              title="Delete Enquiry"
                              onClick={() => deleteProduct(item._id)}
                            >
                              <i
                                className="mdi mdi-trash-can-outline"
                                style={{ fontSize: "20px"}}
                              ></i>
                            </span>
                          </td>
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

export default BagEnquiries;