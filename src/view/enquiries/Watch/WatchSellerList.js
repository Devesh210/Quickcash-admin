import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { UserServices } from "../../../services";
import { displayDate } from "../../../utils";
import UserSearch from "../../user/UserSearch";
import Loader from "../../common/Loader";
import Pagination from "../../element/Pagintion";
const MySwal = withReactContent(Swal);


function WatchSellerList() {
  const [filterData, setFilterData] = useState({});
  const [totalUsers, setTotalUsers] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [products, setProducts] = useState();
  const [price, setPrice] = useState()
  const [active, setActive] = useState(false);
  const location = useLocation();
  console.log(products);

  const customURL = window.location.href;
  const params = new URLSearchParams(customURL.split("?")[1]);
  const ParamValue = params.get("id");
  useEffect(() => {
    getProducts();
    getAllUsers({}, 1);
  }, []);

  const getProducts = async (pageNo = page, id) => {
    let result = await fetch("http://localhost:4000/api/watchenquirylist", {
      method: "post",
      body: JSON.stringify({ ParamValue}),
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
      let result1 = await fetch(`http://localhost:4000/api/getbrandname/${id}`);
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
    setProducts(sub_array);
  };

  const getAllUsers = (searchObj, pageNo = page) => {
    let obj = { ...searchObj, role: "vendor", page: pageNo, limit: 50 };
    UserServices.allVenderList(obj).then((responce) => {
      let { data, message, statusCode } = responce.data;
      if (statusCode === 200) {
        let pr_data = data.users;
        console.log(pr_data);
        var pr_arr = new Array();
        var prlen = pr_data.length;
        for (var i = 0; i < prlen; i++) {
          var catlen = pr_data[i]["categories"].length;
          var catdata = pr_data[i]["categories"];
          for (var j = 0; j < catlen; j++) {
            var slug1 = catdata[j]["slug"];
            if (slug1 === "watch") {
                pr_arr.push(pr_data[i]);
            }
        }
    }
    
    setUsers(pr_arr);
    console.log({ users });
} else {
    toast.error(message);
}
setIsLoading(false);
});
};


const sendWatchEnquiry = (userId) => {
  let obj = {
      vendorId: userId,
      brand: products[0]["brand"],
      model: products[0]["model"],
      rmodelno: products[0]["rmodelno"],
      year: products[0]["year"],
      size: products[0]["size"],
      box: products[0]["box"],
      bill: products[0]["bill"],
      paper: products[0]["paper"],
      desc: products[0]["desc"],
      billfile: products[0]["billfile"],
      imagefile: products[0]["imagefile"],
      brand_name: products[0]["brand_name"],
      model_name: products[0]["model_name"],
  };

  console.log(obj)

  UserServices.sendEnquiry(obj).then((responce) => {
    let { message, statusCode } = responce.data;
    if (statusCode == 200) {
      // toast.success(message);
      MySwal.fire("Enquiry Sent", "successfull","success")
    } else {
      // toast.error(message);
      MySwal.fire("Enquiry Not Sent", "error","error")

    }
  }
  );
};

  const handlePageClick = (n) => {
    setPage(n);
    getAllUsers({}, n);
  };
  
  return (
    <div className="main-panel">
      <div className="content-wrapper">
        <div className="page-header">
          <h3 className="page-title">
            <span className="page-title-icon bg-gradient-info text-white mr-2">
              <i className="mdi mdi-home"></i>
            </span>{" "}
            Seller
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
          {/* <UserSearch
            total={totalUsers}
            searchFrom={"Sellers"}
            addURL={"/seller/add"}
            filterData={filterData}
            inputHandler={inputHandler}
            searchFromSubmit={searchFromSubmit}
            from={"vendor"}
          /> */}
          <div className="col-lg-12 grid-margin">
            <div className="card mt-card">
              <div className="card-body">
                <div className="table-responsive">
                  <table className="table table-striped mat-table">
                    <thead>
                      <tr className="mat-header">
                        <th>S.No.</th>
                        <th>Company Name</th>
                        <th>Mobile</th>
                        <th>Email Address</th>
                        <th>createdAt</th>
                        <th>Price</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users &&
                        users.map((btype, idx) => {
                          return (
                            <tr key={idx}>
                              <td>{idx + 1}</td>
                              <td>{btype.companyName}</td>
                              <td>{btype.mobile}</td>
                              <td>{btype.email}</td>
                              <td>{displayDate(btype.createdAt)}</td>
                              {/* <td>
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
                                    onChange={(e) => setPrice(e.target.value)}
                                    className="form-control"
                                    placeholder="Enter Price"
                                    id="offer"
                                  />
                                </div>
                              </td> */}
                              {/* <td>
                                {btype.status == true ? (
                                  <label className="switch switch-3d switch-primary grid-switch-1">
                                    <input
                                      type="checkbox"
                                      onChange={() =>
                                        sendWatchEnquiry(btype._id)
                                      }
                                      className="switch-input"
                                      checked={btype.status || false}
                                    />
                                    <span className="switch-slider"></span>
                                  </label>
                                ) : (
                                  <label className="switch switch-3d switch-primary grid-switch-1">
                                    <input
                                      type="checkbox"
                                      onChange={() =>
                                        sendWatchEnquiry(btype._id)
                                      }
                                      checked={btype.status || false}
                                      className="switch-input"
                                    />
                                    <span className="switch-slider"></span>
                                  </label>
                                )}
                              </td> */}
                              <td>
                                <div
                                  className="btn-group"
                                  role="group"
                                  aria-label="Basic example"
                                >
                                 
                                  {/* <button
                                    onClick={(e) => sendWatchEnquiry(btype._id)}
                                    type="button"
                                    className="btn"
                                  >Send Enquiry
                                  </button> */}
                                  <button onClick={(e) => sendWatchEnquiry(btype._id)} type="button" className={ "btn btn-success" }>{'Send Enquiry'}</button>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                    </tbody>
                  </table>
                </div>
                <div className="pagination-container container">
                  <Pagination
                    onPaginate={handlePageClick}
                    total={totalUsers}
                    perPage={50}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WatchSellerList;
