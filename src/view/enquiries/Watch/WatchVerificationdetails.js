import { useState, useEffect } from "react";
import Pagination from "../../element/Pagintion";
import { toast } from "react-toastify";
import { displayDate } from "../../../utils";
import Loader from "../../common/Loader";
import { Link, useParams } from "react-router-dom";
// import PDFViewer from "pdf-viewer-reactjs";
// import { UserServices } from "../../services";

function WatchVerificationdetails() {
  const [products, setProducts] = useState([{}]);
  const [totalproduct, setTotalProduct] = useState(0);
  const [page, setPage] = useState(1);
  let [isLoading, setIsLoading] = useState();

  const customURL = window.location.href;
  const params = new URLSearchParams(customURL.split("?")[1]);
  const ParamValue = params.get("id");

  useEffect(() => {
    getProducts();
  }, []);

  const getProducts = async (pageNo = page, id) => {
    let obj = { page: pageNo, limit: 10 };
    let result = await fetch("http://localhost:4000/api/watchenquirylist", {
      method: "post",
      body: JSON.stringify({ ParamValue }),
      headers: {
        "Content-Type": "application/json",
      },
    });
    result = await result.json();
    const listdt = result;
    const listlen = result.length;
    var sub_array = [];

    for (var i = 0; i < listlen; i++) {
      const id = listdt[i]["brand"];
      let result1 = await fetch(
        `http://localhost:4000/api/getbrandname/${id}`
      );
      result1 = await result1.json();
      listdt[i]["brand_name"] = result1.brand;

      const id1 = listdt[i]["model"];
      let result2 = await fetch(
        `http://localhost:4000/api/getmodelname/${id1}`
      );
      result2 = await result2.json();
      listdt[i]["model_name"] = result2.model;

      sub_array.push(listdt[i]);
    }
    setIsLoading(true);
    setProducts(sub_array);
    setTotalProduct(listdt.total);
    setIsLoading(false);
  };
  const product = JSON.stringify(products);

  console.log(products[0]["Centre"]);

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

  const handlePageClick = (n) => {
    setPage(n);
    getProducts({}, page);
  };

  return (
    <div className="main-panel">
      <Loader isLoading={isLoading} />
      {/* {products.map((item) => {  */}
      <div className="content-wrapper">
        <div className="page-header">
          <h3 className="page-title">
            <span className="page-title-icon bg-gradient-info text-white mr-2">
              <i className="mdi mdi-home"></i>
            </span>{" "}
            Watch Verification Detail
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
              <div className="card-body" style={{ padding: "1rem" }}>
                <div className="row fomr_Acsd">
                  <div className="col-lg-3">
                    <div class="input-control">
                      <label for="email" class="input-label">
                        Centre
                      </label>
                      <input
                        type="email"
                        name="email"
                        disabled
                        value={products[0]["centre"]}
                        class="form-control"
                      />
                    </div>
                  </div>

                  <div className="col-lg-3">
                    <div class="input-control">
                      <label for="email" class="input-label">
                        Payment
                      </label>
                      <input
                        type="email"
                        name="email"
                        disabled
                        value={products[0]["payment"]}
                        class="form-control"
                      />
                    </div>
                  </div>

                  <div className="col-lg-10">
                    <div class="input-control">
                      <label for="email" class="input-label">
                        {" "}
                        verification Images
                      </label>
                      <br />
                      <embed
                        src={`https://quickcashshop.s3.me-south-1.amazonaws.com/${products[0]["verification"]}`}
                        type="application/pdf"
                        width="300px"
                        height="300px"
                      />
                    </div>
                  </div>

            
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WatchVerificationdetails;
