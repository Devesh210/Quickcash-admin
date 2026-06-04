import { useState, useEffect } from "react";
import Pagination from "../../element/Pagintion";
import { toast } from "react-toastify";
import { displayDate } from "../../../utils";
import Loader from "../../common/Loader";
import { Link, useParams } from "react-router-dom";

// import { UserServices } from "../../services";

function WatchEnquiryList() {
  const [products, setProducts] = useState([{}]);
  const [totalproduct, setTotalProduct] = useState(0);
  const [page, setPage] = useState(1);
  let [isLoading, setIsLoading] = useState();

  useEffect(() => {
    getProducts();
  }, []);

  const customURL = window.location.href;
  const params = new URLSearchParams(customURL.split("?")[1]);
  const ParamValue = params.get("id");
  

  
  const getProducts = async (pageNo = page, id) => {
    setIsLoading(true)
    let obj = { page: pageNo, limit: 10 }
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
  
    for(var i = 0; i<listlen; i++)
    {
      const id = listdt[i]['brand'];
      let result1 = await fetch(`http://localhost:4000/api/getbrandname/${id}`);
      result1 = await result1.json();
      listdt[i]['brand_name'] = result1.brand;

      const id1 = listdt[i]['model'];
      let result2 = await fetch(`http://localhost:4000/api/getmodelname/${id1}`);
      result2 = await result2.json();
      listdt[i]['model_name'] = result2.model;

      sub_array.push(listdt[i]);
    };
    setProducts(sub_array);
    setTotalProduct(listdt.total)
    setIsLoading(false)
}
const product = JSON.stringify(products)

// console.log(products[0]["_id"])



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
    getProducts({},page);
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
          Watch Enquiry Detail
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
            <div className="card-body" style={{padding:'1rem'}}>
              <div className="row fomr_Acsd">
                <div className="col-lg-3">
                <div class="input-control">
                  <label for="email" class="input-label">Enquiry ID</label>
                  <input type="email" name="email"  disabled value={products[0]["_id"]} class="form-control"  />
                  </div>
                </div>
                <div className="col-lg-3">
                <div class="input-control">
                  <label for="email" class="input-label">Brand</label>
                  <input type="email" name="email" readonly disabled value={products[0]["brand_name"]} class="form-control"  />
                  </div>
                </div>
                <div className="col-lg-3">
                <div class="input-control">
                  <label for="email" class="input-label">Model</label>
                  <input type="email" name="email" readonly disabled value={products[0]["model_name"]} class="form-control"  />
                  </div>
                </div>
                <div className="col-lg-3">
                <div class="input-control">
                  <label for="email" class="input-label">Rmodelno</label>
                  <input type="email" name="email" readonly disabled value={products[0]["rmodelno"]} class="form-control" />
                  </div>
                </div>
                <div className="col-lg-3">
                <div class="input-control">
                  <label for="email" class="input-label">Year</label>
                  <input type="email" name="email" readonly disabled  value={products[0]["year"]} class="form-control" />
                  </div>
                </div>
                <div className="col-lg-3">
                <div class="input-control">
                  <label for="email" class="input-label">Size</label>
                  <input type="email" name="email" readonly disabled value={products[0]["size"]} class="form-control" />
                  </div>
                </div>
                <div className="col-lg-3">
                <div class="input-control">
                  <label for="email" class="input-label">Days</label>
                  <input type="email" name="email" readonly disabled value={products[0]["producttype"]=="sell" ?"sell" : products[0]["days"]} class="form-control" />
                  </div>
                </div>
                <div className="col-lg-3">
                <div class="input-control">
                  <label for="email" class="input-label">	Box</label>
                  <input type="email" name="email" readonly disabled value={products[0]["box"]} class="form-control" />
                  </div>
                </div>
                <div className="col-lg-3">
                <div class="input-control">
                  <label for="email" class="input-label">	Bill</label>
                  <input type="email" name="email" readonly disabled value={products[0]["bill"]} class="form-control" />
                  </div>
                </div>
                <div className="col-lg-3">
                <div class="input-control">
                  <label for="email" class="input-label">	Paper</label>
                  <input type="email" name="email" readonly disabled value={products[0]["paper"]} class="form-control" />
                  </div>
                </div>
                <div className="col-lg-3">
                <div class="input-control">
                  <label for="email" class="input-label">	Desc</label>
                  <input type="email" name="email" readonly disabled value={products[0]["desc"]} class="form-control" />
                  </div>
                </div>
                
                <div className="col-lg-3">
                <div class="input-control">
                  <label for="email" class="input-label">Policy</label>
                  <input type="email" name="email" readonly disabled value={products[0]["policy"]} class="form-control" />
                  </div>
                </div>
                <div className="col-lg-3">
                <div class="input-control">
                  <label for="email" class="input-label">User Name</label>
                  <input type="email" name="email" readonly disabled value={products[0]["name"]} class="form-control" />
                  </div>
                </div>
                <div className="col-lg-3">
                <div class="input-control">
                  <label for="email" class="input-label">	User Email</label>
                  <input type="email" name="email" readonly disabled value={products[0]["email"]} class="form-control" />
                  </div>
                </div>
                <div className="col-lg-3">
                <div class="input-control">
                  <label for="email" class="input-label">User Contact</label>
                  <input type="email" name="email" readonly disabled value={products[0]["contact"]} class="form-control" />
                  </div>
                </div>
                <div className="col-lg-3">
                <div class="input-control">
                  <label for="email" class="input-label">	Message</label>
                  <input type="email" name="email" readonly disabled value={products[0]["message"]} class="form-control" />
                  </div>
                </div>
                <div className="col-lg-3">
                <div class="input-control">
                  <label for="email" class="input-label ">	Billimage</label><br/>
                  <img class="zoom"
                  src={`https://quickcashshop.s3.me-south-1.amazonaws.com/${products[0]["billfile"]}`}
                  height="300px"
                  width="260px"
                  style={{border:"1px solid black"}}
                  />
                  </div>
                  </div>
                <div className="col-lg-4" style={{paddingLeft:"50px"}}>
                <div class="input-control">
                  <label for="email" class="input-label">Image</label><br/>
                  <img 
                 src={`https://quickcashshop.s3.me-south-1.amazonaws.com/${products[0]["imagefile"]}`}
                 height="300px"
                 width="280px"
                 style={{border:"1px solid black"}}
                 />
                  </div>
              </div>
                 </div>
            </div>
          </div>
        </div>
      </div>
    </div>
 {/* }
)}  */}
</div>
);
}

export default WatchEnquiryList;
