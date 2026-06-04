import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { displayDate } from "../../../utils";
import Loader from "../../common/Loader";
import moment from 'moment';
import swal from "sweetalert";

import Pagination from "../../element/Pagintion";

function BagContract() {
  const [products, setProducts] = useState([]);
  const [totalproduct, setTotalProduct] = useState(0);
  const [page, setPage] = useState(1);
  let [isLoading, setIsLoading] = useState(false);



  useEffect(() => {
    getProducts();
  }, []);

  const customURL = window.location.href;
  const params = new URLSearchParams(customURL.split("?")[1]);
  const ParamValue = params.get("id");

  const getProducts = async (pageNo = page) => {
    setIsLoading(true);
    let result = await fetch("http://localhost:4000/api/bagcontractlist");
    result = await result.json();
    setProducts(result);
    setTotalProduct(result.length);
    setIsLoading(false);
  };
  // console.warn("products", products);

  const deleteProduct = async (id) => {
    let result = await fetch(`http://localhost:4000/api/bagdelete/${id}`, {
      method: "Delete",
    });
    result = await result.json();
    toast.success("Enquiry Deleted Successfully");

    // alert('Enquiry Deleted Successfully')
    if (result) {
      getProducts();
    }
  };

  const getbagbrandname = async (id) => {
    let result = await fetch(`http://localhost:4000/api/getbagbrandname/${id}`);
    result = await result.json();  
  }

  const settleenquiry = async(obj) =>{
    let verifyObj = {
      id: obj._id,
      enquirystatus: 5,
      
    };
    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    var requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: JSON.stringify(verifyObj),
      redirect: "follow",
    };
    let result = await fetch("http://localhost:4000/api/bagenquirystatusupdate", requestOptions)
      // .then((response) => response.text())
      // .then((result) => console.log(result))
      // .catch((error) => console.log("error", error));
      if(result.status){
        getProducts();
        swal("","Settled Successfully","success")
        }else{
          swal("","Something Went Wrong","error")
        }
  };

   /*** */

  //  function reformatDateString(s) 
  //  {
  //    var b = s.split(/\D/);
  //    return b.reverse().join('-');
  //  }
 
  //  function days_between(contractenddate) 
  //  {
  //    if(contractenddate != undefined || contractenddate != null)
  //    {
  //       var date1 = reformatDateString(moment(new Date()).format("DD-MM-YYYY"));
  //       var date2 = reformatDateString(contractenddate);
 
  //      // First we split the values to arrays date1[0] is the year, [1] the month and [2] the day
  //      date1 = date1.split('-');
  //      date2 = date2.split('-');
 
  //      // Now we convert the array to a Date object, which has several helpful methods
  //      date1 = new Date(date1[0], date1[1], date1[2]);
  //      date2 = new Date(date2[0], date2[1], date2[2]);
 
  //      // We use the getTime() method and get the unixtime (in milliseconds, but we want seconds, therefore we divide it through 1000)
  //      var date1_unixtime = parseInt(date1.getTime() / 1000);
  //      var date2_unixtime = parseInt(date2.getTime() / 1000);
 
  //      // This is the calculated difference in seconds
  //      var timeDifference = date2_unixtime - date1_unixtime;
 
  //      // in Hours
  //      var timeDifferenceInHours = timeDifference / 60 / 60;
 
  //      // and finaly, in days :)
  //      var timeDifferenceInDays = timeDifferenceInHours  / 24+" Days";
  //    }
  //    else
  //    {
  //      var timeDifferenceInDays = "";
  //    }
 
  //    if(parseInt(timeDifferenceInDays) <= 0)
  //   {
  //     var asdf = "0 Days";
  //   }
  //   else
  //   {
  //     var asdf = timeDifferenceInDays;
  //   }

  //   return asdf;
  //  }
   /*** */

   function reformatDateString(s) {
    var b = s.split(/\D/);
    return b.reverse().join("-");
  }

  function days_between(contractenddate) {
    if (contractenddate != undefined || contractenddate != null) 
    {
      const a = new Date(reformatDateString(moment(new Date()).format("DD-MM-YYYY")));
      const b = new Date(reformatDateString(contractenddate));
      var timeDifferenceInDays = dateDiffInDays(a, b)+" Days";
    } 
    else 
    {
      var timeDifferenceInDays = "";
    }

    if (parseInt(timeDifferenceInDays) < 0) {
      var asdf = "0 Days";
    }
    else {
      var asdf = timeDifferenceInDays;
    }
    
    return asdf;
  }

  function dateDiffInDays(a, b) 
  {
    const _MS_PER_DAY = 1000 * 60 * 60 * 24;
    // Discard the time and time-zone information.
    const utc1 = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
    const utc2 = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
  
    return Math.floor((utc2 - utc1) / _MS_PER_DAY);
  }

  function dateDiffInDays(a, b) {
    const _MS_PER_DAY = 1000 * 60 * 60 * 24;
    // Discard the time and time-zone information.
    const utc1 = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
    const utc2 = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
  
    return Math.floor((utc2 - utc1) / _MS_PER_DAY);
  }


   const extend = async(obj) => {
    let date = moment(new Date()).format('DD-MM-YYYY');
    let contractenddate = moment(new Date()).add(obj.reqdays, 'days').format('DD-MM-YYYY');
    let verifyObj = {
      id: obj._id,
      days:obj.reqdays,
      type: 'bag',
      extendstatus:0,
      contractdate:date,
      contractenddate:contractenddate
    };
    console.log(verifyObj);
    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    var requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: JSON.stringify(verifyObj),
      redirect: "follow",
    };

    let result = await fetch("http://localhost:4000/api/adminextenddays", requestOptions)
      // .then((response) => response.text())
      // .then((result) => console.log(result))
      // .catch((error) => console.log("error", error));
      if(result.status){
        getProducts();
        swal("","Extended Successfully","success")
        }else{
          swal("","Something Went Wrong","error")
        }
  };


  const handlePageClick = (n) => { setPage(n); getProducts(n)};

  

  return (
    <div className="main-panel">
      <div className="content-wrapper">
        <div className="page-header">
          <h3 className="page-title">
            <span className="page-title-icon bg-gradient-info text-white mr-2">
              <i className="mdi mdi-home"></i>
            </span>{" "}
            Contracts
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
        <Loader isLoading={isLoading} />

        <div className="row">
          <div className="col-lg-12 grid-margin">
            <div className="card mt-card">
              <div className="card-body">
                <div className="table-responsive">
                  <table className="table table-striped mat-table enquireisss">
                    <thead>
                      <tr className="mat-header">
                        <th>S.No.</th>
                        <th>Enquiry ID</th>
                        <th>Brand</th>
                        <th>Model</th>
                        <th>Rmodelno</th>
                        <th>Year</th>
                        <th>Size</th>
                        <th>Days</th>
                        <th>Box</th>
                        <th>Bill</th>
                        <th>Paper</th>
                        <th>Dust Jacket</th>
                        <th>Desc</th>
                        <th>Billimage</th>
                        <th>Image</th>
                        <th>Policy</th>
                        <th>User Name</th>
                        <th>User Email</th>
                        <th>User Contact</th>
                        <th>Time</th>
                        <th>Message</th>
                        <th>Contract-Date</th>
                        <th>Remaining days</th>
                        <th>Requested days</th>
                        <th>Action</th>

                        {/* <th>Action</th> */}
                      </tr>
                    </thead>
                    <tbody>
                    {products.map((item, index) => {

                      const brandname = getbagbrandname(item.brand)
                      console.log(brandname)

                      return(
                        <tr>
                          <td>{index + 1}</td>
                          <td>{item._id}</td>
                          <td>{item.brandData[0]['brand']}</td>
                          <td>{item.model}</td>
                          <td>{item.rmodelno}</td>
                          <td>{item.year}</td>
                          <td>{item.size}</td>
                          <td>{item.producttype == "sell" ? "sell" :item.days }</td>
                          <td>{item.box}</td>
                          <td>{item.bill}</td>
                          <td>{item.paper}</td>
                          <td>{item.jacket}</td>
                          <td>{item.desc}</td>
                          {/* <td>{item.billfile.split(",").slice(0, 1).map(item1 => (
                              <img src={`/uploads/${item1.replace(/['"]+/g, '')}`} alt="file" />
                              ))}</td>
                          <td>{item.imagefile.split(",").slice(0, 1).map(item1 => (
                              <img src={`/uploads/${item1.replace(/['"]+/g, '')}`} alt="file" />
                              ))}</td> */}
                         <td>
                            <img src={`https://quickcashshop.s3.me-south-1.amazonaws.com/${item.billfile}`} alt="" />
                          </td>
                          <td>
                            <img src={`https://quickcashshop.s3.me-south-1.amazonaws.com/${item.imagefile}`} alt="" />
                          </td>
                          <td>{item.policy}</td>
                          <td>{item.name}</td>
                          <td>{item.email}</td>
                          <td className="contactnos">{item.contact}</td>
                          <td>{item.time}</td>
                          <td>{item.message}</td>
                          <td>{item.contractdate}</td>
                          <td>{days_between(item.contractenddate)}</td>
                          <td>{item.reqdays}</td>
                          <td>
                              <div
                                className="btn-group"
                                role="group"
                                aria-label="Basic example"
                              >

                                <span
                                style={{ marginRight: "5px" }}
                                  className="btn btn-success btn-sm"
                                  title="Settle"
                                  onClick={(e) => settleenquiry(item)}
                                >
                                  Settle
                                </span>
                                {item.extendstatus==1 ?
                                <span
                                  style={{ marginRight: "5px" }}
                                  className="btn btn-danger btn-sm"
                                  title="Extend"
                                  onClick={(e)=>extend(item)}
                                >
                                  Extend
                                </span>
                                :
                                ""
                                }
                                {/* <span
                                  style={{ marginRight: "5px" }}
                                  className="btn btn-primary btn-sm"
                                  title="Extend"
                                >
                                  Negotiate
                                </span> */}
                              </div>
                            </td>

                        </tr>
                      )
                    })}
                    </tbody>
                  </table>
                </div>
                {/* <Pagination onPaginate={handlePageClick} total={totalproduct} perPage={10} /> */}

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BagContract;
