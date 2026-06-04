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
function ElectronicsSellerListComponent() {
  const [filterData, setFilterData] = useState({});
  const [totalsellers, setTotalsellers] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [brand, setBrand] = useState({});
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [totalproduct, setTotalProduct] = useState(0);
  const [products, setProducts] = useState();
  console.log(products);

  const customURL = window.location.href;
  const params = new URLSearchParams(customURL.split("?")[1]);
  const ParamValue = params.get("id");
  useEffect(() => {
    getAllUsers({}, 1);
    getProducts();
    // getAllBrandsUsers({}, 1);
  }, []);

  const getProducts = async (pageNo = page, id) => {
    let result = await fetch("http://localhost:4000/api/electronicsenquirylist", {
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
      let result1 = await fetch(`http://localhost:4000/api/getelectronicsbrandname/${id}`);
      result1 = await result1.json();
      listdt[i]['brand_name'] = result1.brand;

      sub_array.push(listdt[i]);
    }
    setProducts(sub_array);
    setTotalProduct(sub_array.length)
  };
  const sendElectronicsEnquiry = (userId) => {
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
    });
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
            if (slug1 === "electronics") {
              pr_arr.push(pr_data[i]);
            }
          }
        }

        setUsers(pr_arr);
        setTotalsellers(pr_arr.length)
        console.log({ users });
      } else {
        toast.error(message);
      }
      setIsLoading(false);
    });
  };

  const changeStatus = (evnt, userId) => {
    setIsLoading(true);
    let obj = {
      id: userId,
      status: evnt.target.checked,
    };
    UserServices.userUpdateStatus(obj).then((responce) => {
      let { message, statusCode } = responce.data;
      if (statusCode == 200) {
        toast.success(message);
        getAllUsers({}, page);
      } else {
        toast.error(message);
        setIsLoading(false);
      }
    });
  };
  const inputHandler = (e) => {
    setFilterData({ ...filterData, [e.target.name]: e.target.value });
  };
  const searchFromSubmit = (e) => {
    if (filterData) {
      setIsLoading(true);
      getAllUsers(filterData, page);
    }
  };
  const handlePageClick = (n) => {
    setPage(n);
    getAllUsers({}, n);
  };
  const verifyAccount = (obj) => {
    MySwal.fire({
      title: "Are you sure?",
      text: `You want to "${obj.mobile}" approve account!`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, verify it!",
    }).then((result) => {
      if (result.isConfirmed) {
        let verifyObj = {
          id: obj._id,
          verifyVendorAccount: true,
        };
        UserServices.userUpdateStatus(verifyObj).then((responce) => {
          let { message, statusCode } = responce.data;
          if (statusCode == 200) {
            toast.success(message);
            getAllUsers({}, page);
          } else {
            toast.error(message);
            setIsLoading(false);
          }
        });
      }
    });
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
          <UserSearch
            total={totalsellers}
            searchFrom={"Sellers"}
            addURL={"/seller/add"}
            filterData={filterData}
            inputHandler={inputHandler}
            searchFromSubmit={searchFromSubmit}
            from={"vendor"}
          />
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
                        <th>Status</th>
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
                              
                              <td>
                                <div
                                  className="btn-group"
                                  role="group"
                                  aria-label="Basic example"
                                >
                                 
                                 <button onClick={(e) => sendElectronicsEnquiry(btype._id)} type="button" className={ "btn btn-success" }>{'Send Enquiry'}</button>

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
                    total={totalsellers}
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

export default ElectronicsSellerListComponent;