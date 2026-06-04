import { useState, useEffect } from "react";
// import Pagination from "../../element/Pagintion";
import { toast } from "react-toastify";
import { displayDate } from "../../../utils";
import Loader from "../../common/Loader";
import { Link, useParams } from "react-router-dom";
import { UserServices } from "../../../services";
import withReactContent from "sweetalert2-react-content";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
import { Paginator } from "primereact/paginator";
import Pagination from "../Pagination/Pagination";
import { Button } from "react-bootstrap";

import swal from "sweetalert";
// const MySwal = withReactContent(Swal);

// import { UserServices } from "../../services";

function WatchEnquiries() {
  const [products, setProducts] = useState([]);
  const [totalproduct, setTotalProduct] = useState(0);
  const [page, setPage] = useState(1);
  let [isLoading, setIsLoading] = useState(false);
  const [brand, setBrand] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [postsPerPage] = useState(2);

  //get current posts
  const indexofLastPost = currentPage * postsPerPage;
  const indexofFirstPost = indexofLastPost - postsPerPage;
  const currentPosts = products.slice(indexofFirstPost, indexofLastPost);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);
  const prevPage = () => setCurrentPage(currentPage - 1);
  const nextPage = () => setCurrentPage(currentPage + 1);

  const pageNumbers = [];

  for (let i = 1; i <= Math.ceil(totalproduct / postsPerPage); i++) {
    pageNumbers.push(i);
  }

  useEffect(() => {
    getProducts();
  }, []);

  const getProducts = async (pageNo = page) => {
    setIsLoading(true);
    let result = await fetch("http://localhost:4000/api/watchlist");
    result = await result.json();
    setProducts(result);
    setTotalProduct(result.length);
    setIsLoading(false);
  };
  //console.warn("products", products);

  const deleteProduct = async (id) => {
    let result = await fetch(`http://localhost:4000/api/watchdelete/${id}`, {
      method: "Delete",
    });
    result = await result.json();
    toast.success("Enquiry Deleted Successfully");

    // alert('Enquiry Deleted Successfully')
    if (result) {
      getProducts();
    }
  };

  const getbrandname = async (id) => {
    let result = await fetch(`http://localhost:4000/api/getbrandname/${id}`);
    result = await result.json();
  };

  const getAllBrandsUsers = () => {
    UserServices.BrandPartnerships().then((responce) => {
      let { data, message, statusCode } = responce.data;
      if (statusCode === 200) {
        const listdt = data.list;
        const subarray = [];
        const listlen = listdt.length;
        for (var i = 0; i < listlen; i++) {
          const brand_dt = listdt[i]["brand"];
          subarray.push(brand_dt);
        }
        console.log(subarray);
        setBrand(subarray);

        // console.log(brand.brand)
      } else {
        toast.error(message);
      }
      setIsLoading(false);
    });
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
      "http://localhost:4000/api/watchenquirystatusupdate",
      requestOptions
    );
    // .then((response) => response.text())
    // .then((result) => console.log(result))
    // .catch((error) => console.log("error", error));
    if (result.status) {
      getProducts();
    } else {
      swal("", "Something Went Wrong", "error");
    }
  };

  // const handlePageClick = (n) => { setPage(n); getProducts(10)};
  const handlePageClick = (n) => {
    setPage(n);
    getProducts({}, n);
  };

  const handleButtonClick = async (_id) => {
    window.location.href = `/WatchEnquiryList?id=` + _id;
  };
  console.log(products);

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
                        <th>Product-Type</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.length > 0 ? (
                        currentPosts.map((item, index) => {
                          return (
                            <tr>
                              <td>{index + 1}</td>
                              <td>{item._id}</td>
                              <td>{item.name}</td>
                              <td>{item.email}</td>
                              <td>{item.brandData[0]["brand"]}</td>
                              <td>{item.producttype}</td>
                              <td>
                                {item.producttype == "sell" ? (
                                  <div
                                    className="btn-group"
                                    role="group"
                                    aria-label="Basic example"
                                  >
                                    <Link
                                      type="button"
                                      className="btn btn-gradient-primary btn-sm"
                                      onClick={() =>
                                        handleButtonClick(item._id)
                                      }
                                    >
                                      <i
                                        className="mdi mdi-eye"
                                        style={{ fontSize: "20px" }}
                                      ></i>
                                    </Link>

                                    <span>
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
                                      </Link>
                                    </span>

                                    <span
                                      style={{ margin: "0 5px" }}
                                      className="btn btn-danger btn-sm"
                                      title="Delete Enquiry"
                                      onClick={() => deleteProduct(item._id)}
                                    >
                                      <i
                                        className="mdi mdi-trash-can-outline"
                                        style={{ fontSize: "20px" }}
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
                                      {item.enquirystatus ? (
                                        "Accepted"
                                      ) : (
                                        <i
                                          className="mdi mdi-account-check"
                                          style={{ fontSize: "20px" }}
                                        ></i>
                                      )}
                                    </button>
                                  </div>
                                ) : (
                                  <div
                                    className="btn-group"
                                    role="group"
                                    aria-label="Basic example"
                                  >
                                    <Link
                                      type="button"
                                      className="btn btn-gradient-primary btn-sm"
                                      onClick={() =>
                                        handleButtonClick(item._id)
                                      }
                                    >
                                      <i
                                        className="mdi mdi-eye"
                                        style={{ fontSize: "20px" }}
                                      ></i>
                                    </Link>

                                    {/* <span>
                                  <Link
                                    to={`/WatchSellerList?id=${item._id}`}
                                    type="button"
                                    className="btn btn-gradient-success btn-sm"
                                    style={{ marginLeft: "5px" }}
                                  >
                                    <i
                                      className="mdi mdi-account-multiple-plus"
                                      style={{ fontSize: "20px" }}
                                    ></i>
                                  </Link>
                                  </span> */}

                                    <span
                                      style={{ margin: "0 5px" }}
                                      className="btn btn-danger btn-sm"
                                      title="Delete Enquiry"
                                      onClick={() => deleteProduct(item._id)}
                                    >
                                      <i
                                        className="mdi mdi-trash-can-outline"
                                        style={{ fontSize: "20px" }}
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
                                      {item.enquirystatus ? (
                                        "Accepted"
                                      ) : (
                                        <i
                                          className="mdi mdi-account-check"
                                          style={{ fontSize: "20px" }}
                                        ></i>
                                      )}
                                    </button>
                                  </div>
                                )}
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
                  {/* <Pagination
                    onPaginate={handlePageClick}
                    total={totalproduct}
                    perPage={5}
                  /> */}

                  {/* <Pagination postsPerPage={postsPerPage} totalPosts={products.length} paginate={paginate}/> */}

                  <nav>
                    <div className="pagination justify-content-center mt-3">
                      {currentPage !== 1 && (
                        <Button
                          style={{ cursor: "pointer" }}
                          type="primary"
                          onClick={() => prevPage()}
                          className="btn btn-info"
                        >
                          prev
                        </Button>
                      )}

                      {pageNumbers.map((number) => (
                        <li key={number} className="page-item">
                          <a
                            onClick={() => paginate(number)}
                            href="#"
                            className={`page-link ${
                              currentPage === number ? "active" : ""
                            }`}
                          >
                            {number}
                          </a>
                        </li>
                      ))}
                      {/* <Pagination postsPerPage={postsPerPage} totalPosts={posts.length} paginate={paginate} prevPage={prevPage} nextPage={nextPage}/> */}
                      {pageNumbers.length !== currentPage && (
                        <li>
                          <Button
                            style={{ cursor: "pointer" }}
                            type="primary"
                            onClick={() => nextPage()}
                            className="btn btn-info"
                          >
                            next
                          </Button>
                        </li>
                      )}
                    </div>
                  </nav>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WatchEnquiries;
