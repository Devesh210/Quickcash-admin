import { useState, useEffect } from "react";
import Pagination from "../../element/Pagintion";
import { toast } from "react-toastify";
import { displayDate } from "../../../utils";
import Loader from "../../common/Loader";
import { Link, useParams } from "react-router-dom";
import { UserServices } from "../../../services";
import withReactContent from "sweetalert2-react-content";
import swal from "sweetalert";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import moment from 'moment';
// const MySwal = withReactContent(Swal);
import Iframe from 'react-iframe'

function WatchOffersList() {
  const [products, setProducts] = useState([]);
  const [totalproduct, setTotalProduct] = useState(0);
  const [page, setPage] = useState(1);
  let [isLoading, setIsLoading] = useState(false);
  const [offers, setOffers] = useState("");
  const [buyback, setBuyback] = useState("");
  const [show, setShow] = useState(false);
  let [url, setUrl] = useState("");
  const handleShow = () => setShow(true);
  const handleClose = () => setShow(false);

  useEffect(() => {
    getProducts();
  }, []);

  const getProducts = async () => {
    setIsLoading(true);
    let result = await fetch("http://localhost:4000/api/watchofferlist");
    result = await result.json();
    setProducts(result);
    setTotalProduct(result.length);
    setIsLoading(false);
  };

  const SendOffer = async (obj) => {
    if(offers==""){
      swal("Please Enter The Offer Price","","warning")
    }
    else{
    let verifyObj = {
      id: obj._id,
      offer: offers,
      negostatus: 0,
    };
    console.log(verifyObj)
    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    var requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: JSON.stringify(verifyObj),
      redirect: "follow",
    };
    let result = await fetch("http://localhost:4000/api/watchofferupdate", requestOptions)
      // .then((response) => response.text())
      // .then((result) => console.log(result))
      // .catch((error) => console.log("error", error));
      if(result.status){
      setOffers('')
      getProducts();
      }else{
        swal("","Something Went Wrong","error")
      }
    }
      
    };

    const SendBuybackOffer = async (obj) => {
      
      if(buyback==""){
        swal("Please Enter The Buyback Price","","warning")
      }
      else{
      let verifyObj = {
        id: obj._id,
        buyback: buyback,
        
      };
      console.log(verifyObj)
      var myHeaders = new Headers();
      myHeaders.append("Content-Type", "application/json");
      var requestOptions = {
        method: "POST",
        headers: myHeaders,
        body: JSON.stringify(verifyObj),
        redirect: "follow",
      };
      let result = await fetch("http://localhost:4000/api/watchbuybackofferupdate", requestOptions)
      
        if(result.status){
        setBuyback('')
        getProducts();
        }else{
          swal("","Something Went Wrong","error")
        }
      }
        
      };

  const AcceptEnquiry = async (obj) => {
    
    if(obj.offer=="" || obj.offer == 0){
      swal("Please Enter The Offer Price","","warning")
    }
    else if (obj.buyback == "" || obj.buyback == null){
      swal("Please Enter The Buyback Price","","warning")
    }
    else{
    let date = moment(new Date()).format('DD-MM-YYYY');
    let contractenddate = moment(new Date()).add(obj.days, 'days').format('DD-MM-YYYY');
    let verifyObj = {
      id: obj._id,
      enquirystatus: 2,
      contractdate:date,
      contractenddate:contractenddate
    };
    console.log(verifyObj)
    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    var requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: JSON.stringify(verifyObj),
      redirect: "follow",
    };

    let result = await fetch("http://localhost:4000/api/watchenquirystatusupdate", requestOptions)
      // .then((response) => response.text())
      // .then((result) => console.log(result))
      // .catch((error) => console.log("error", error));
      console.log(result.status)
      if(result.status){
      getProducts()
    }else{
      swal("","Something Went Wrong","error")
    }
  }
    };

  const view_docs = (obj) => {
    // alert(title)
    // var str = title.split("/");
    // var file = str[3];
    // const ext = file.split(".");
    // let ex = ext[1]?.toLowerCase();
    // alert(ex)
    // if (ex == "jpg" || ex == "png" || ex == "jpeg") {
    //   setUrl(
    //     <img
    //       src={title}
    //       style={{ width: "200px", margin: "auto", display: "block" }}
    //     />
    //   );
    // } else {
    //   alert(title)
    //   setUrl(
    //     <iframe
    //       src ={title}
    //       frameborder="0"
    //       width={600} height={500} 
    //       sandbox='allow-scripts allow-modal' loading='eager '>
    //       </iframe>
        
    //   );
    // }
    // handleShow();
    var title = `https://quickcashshop.s3.me-south-1.amazonaws.com/${obj.item.verification[0]}?>&embedded=true`;
    var str = title.split("/");
    var file = str[3];
    const ext = file.split(".");
    let ex = ext[1]?.toLowerCase();
    if(ex == "jpg" || ex == "png" || ex == "jpeg")
    {
        setUrl(<img src={title} style={{width: "200px",margin: "auto",display: "block"}} />)
    }
    else
    {
        setUrl(
          // <iframe 
        //   src={title} 
        //   style={{width:"100%",height:"500px"}}
        //   ></iframe>
        <Iframe src={title}
        width="600px"
        height="320px"
        id=""
        className=""
        display="block"
        position="relative"/>
        )
        console.log(url)
    }
    handleShow();
  };

  const handlePageClick = (n) => {
    setPage(n);
    getProducts({}, n);
  };

  const handleButtonClick = async (_id) => {
    window.location.href = `/WatchVerificationdetails?id=` + _id;
  };

  return (
    <div className="main-panel">
      <div className="content-wrapper">
        <div className="page-header">
          <h3 className="page-title">
            <span className="page-title-icon bg-gradient-info text-white mr-2">
              <i className="mdi mdi-home"></i>
            </span>{" "}
            Watch Enquiry
          </h3>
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
                        <th>User Name</th>
                        <th>User Email</th>
                        <th>Brand</th>
                        <th>Product-type</th>
                        <th>Days</th>
                        <th>QC Offer</th>
                        <th>Useroffer</th>
                        <th>Buyback Offer</th>
                        <th>Negotiation</th>
                        <th>Buyback Price</th>
                        <th>Centre</th>
                        <th>Payment</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.length > 0 ? (
                        products.map((item, index) => {
                          return (
                            <tr>
                              <td>{index + 1}</td>
                              <td>{item._id}</td>
                              <td>{item.name}</td>
                              <td>{item.email}</td>
                              <td>{item.brandData[0]["brand"]}</td>
                              <td>{item.producttype }</td>
                              <td>{item.producttype == "sell" ? "-" :item.days }</td>
                              <td>{item.offer}</td>
                              <td>{item.useroffer}</td>
                              <td>{item.buyback}</td>
                              <td>
                                <div
                                  className="form-group"
                                  style={{ marginleft: "10px" }}
                                >
                                  <input
                                    autoComplete="off"
                                    style={{ width: "80px" }}
                                    type="text"
                                    name="offer"
                                    defaultvalue={""}
                                    onChange={(e) => setOffers(e.target.value)}
                                    className="form-control"
                                    placeholder="Enter Offer"
                                    id="offer"
                                  />
                                </div>
                              </td>
                              <td>
                                <div
                                  className="form-group"
                                  style={{ marginleft: "10px" }}
                                >
                                  <input
                                    autoComplete="off"
                                    style={{ width: "80px" }}
                                    type="text"
                                    name="buyback"
                                    defaultvalue={""}
                                    onChange={(e) => setBuyback(e.target.value)}
                                    className="form-control"
                                    placeholder="Enter Offer"
                                    id="offer"
                                  />
                                </div>
                              </td>
                              <td>{item.centre}</td>
                              <td>{item.payment}</td>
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
                                    onClick={() => SendOffer(item)}
                                  >
                                    Send Offer
                                  </span>

                                  <span
                                    style={{ marginRight: "5px" }}
                                    className="btn btn-danger btn-sm"
                                    title="Settle"
                                    onClick={() => SendBuybackOffer(item)}
                                  >
                                    Buyback Price
                                  </span>

                                  <span
                                    style={{ marginRight: "5px" }}
                                    className="btn btn-primary btn-sm"
                                    title="Extend"
                                    onClick={() => AcceptEnquiry(item)}
                                  >
                                    Accept Offer
                                  </span>
                                  <div>
                                    <span>
                                      <button
                                        className="btn btn-success verification"
                                        onClick={() => {
                                          view_docs({item});
                                        }}
                                      >
                                        verification
                                      </button>
                                    </span>

                                    {/* <span>
                                  <Link
                                    to={`/WatchSellerList?id=${item._id}`}
                                    type="button"
                                    className="btn btn-gradient-info btn-sm"
                                    style={{ marginLeft: "5px" }}
                                  >
                                     <i
                                      className="mdi mdi-account-multiple-plus"
                                      style={{ fontSize: "20px" }}
                                    ></i> 
                                    Seller List
                                  </Link>
                                  </span> */}
                                  </div>
                                  <div>
                                  
                                  </div>
                                </div>
                              </td>
                            </tr>
                          );
                        })
                      ) : (
                        <h4>No Data Found</h4>
                      )}
                    </tbody>
                  </table>
                </div>

                <div className="pagination-container container">
                  <Pagination
                    onPaginate={handlePageClick}
                    total={totalproduct}
                    perPage={10}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div>
        <Modal show={show} onHide={handleClose}>
          <Modal.Header>
            <Modal.Title>Contract</Modal.Title>
          </Modal.Header>
          <Modal.Body>{url}</Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>
              Close
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </div>
  );
}

export default WatchOffersList;
