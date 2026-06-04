import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import Loader from "../../common/Loader";
import Pagination from "../../element/Pagintion";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import * as moment from "moment";
import swal from "sweetalert";

function BagEnquiries() {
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

  const customURL = window.location.href;
  const params = new URLSearchParams(customURL.split("?")[1]);
  const ParamValue = params.get("id");

  const getProducts = async (pageNo = page) => {
    setIsLoading(true);
    let result = await fetch("http://localhost:4000/api/bagofferlist");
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
    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    var requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: JSON.stringify(verifyObj),
      redirect: "follow",
    };

    let result = await fetch("http://localhost:4000/api/bagofferupdate", requestOptions)
      // .then((response) => response.text())
      // .then((result) => console.log(result))
      // .catch((error) => console.log("error", error));

      if(result.status){
        setOffers()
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
    let result = await fetch("http://localhost:4000/api/bagbuybackofferupdate", requestOptions)
    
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
        }else{
          swal("","Something Went Wrong","error")
        }
      }
  };

  const handlePageClick = (n) => {
    setPage(n);
    getProducts(n);
  };

  const handleButtonClick = async (_id) => {
    window.location.href = `/BagEnquiryList?id=` + _id;
  };

  const view_docs = (title) => {
    var str = title.split("/");
    var file = str[3];
    const ext = file.split(".");
    let ex = ext[1]?.toLowerCase();
    if (ex == "jpg" || ex == "png" || ex == "jpeg") {
      setUrl(
        <img
          src={title}
          style={{ width: "200px", margin: "auto", display: "block" }}
        />
      );
    } else {
      setUrl(
        <iframe
          src={title}
          style={{ width: "600px", height: "500px" }}
          frameborder="0"
        ></iframe>
      );
    }
    handleShow();
  };

  return (
    <div className="main-panel">
      <div className="content-wrapper">
        <div className="page-header">
          <h3 className="page-title">
            <span className="page-title-icon bg-gradient-info text-white mr-2">
              <i className="mdi mdi-home"></i>
            </span>{" "}
            Bag Enquiry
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
                          // const brandname = getbagbrandname(item.brand)
                          // console.log(brandname)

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
                                    defaultvalue={item.offer || ""}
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
                                    onClick={(e) => SendOffer(item)}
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
                                    onClick={(e) => AcceptEnquiry(item)}
                                  >
                                    Accept Offer
                                  </span>
                                  <div>
                                    <span>
                                      <button
                                        className="btn btn-success verification"
                                        onClick={() => {
                                          view_docs(
                                            `https://quickcashshop.s3.me-south-1.amazonaws.com/${item.verification}`
                                          );
                                        }}
                                      >
                                        verification
                                      </button>
                                    </span>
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
      <div>
        <Modal show={show} onHide={handleClose}>
          <Modal.Header>
            <Modal.Title>Contract</Modal.Title>
          </Modal.Header>
          <Modal.Body style={{ width: "46%" }}>{url}</Modal.Body>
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

export default BagEnquiries;
