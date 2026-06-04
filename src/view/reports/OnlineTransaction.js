import BreadCrumb from "../common/BreadCrumb";
import { useEffect, useState } from "react";
import { Link, useHistory, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { UserServices } from "../../services";
import Loader from "../common/Loader";
import userEvent from "@testing-library/user-event";

function OnlineTransaction() {
  let [isLoading, setIsLoading] = useState(true);
  let [transaction, setTransaction] = useState([]);
  const [page, setPage] = useState(1);
  let { type } = useParams();
  useEffect(() => {
    getAllTransactions({}, 1);
  }, [type]);
  const getAllTransactions = (searchObj, pageNo = page) => {
    let obj = { ...searchObj, page: pageNo, type };
    UserServices.buyProductList(obj).then((responce) => {
      let { data, message, statusCode } = responce.data;
      console.log(data);
      if (statusCode === 200) {
        setTransaction(data.list);
      } else {
        toast.error(message);
      }
      setIsLoading(false);
    });
  };
  return (
    <div className="main-panel">
      <div className="content-wrapper">
        <BreadCrumb title={"Buy " + type} />
        <Loader isLoading={isLoading} />
        <div className="row">
          <div className="col-lg-12 grid-margin">
            <div className="card mt-card">
              <div className="card-body">
                <div className="table-responsive">
                  <table className="table table-striped mat-table">
                    <thead>
                      <tr className="mat-header">
                        <th>S.No.</th>
                        <th>User</th>
                        <th>Product</th>
                        <th>Total Items</th>
                        <th>Transaction Id</th>
                        <th>Order Id</th>
                        <th>Paid Amount</th>
                        <th>Payment Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {transaction &&
                        transaction.map((bp, indx) => {
                          return (
                            <tr>
                              <td>{indx + 1}</td>
                              <td>
                                <div class="td-grid-profile">
                                  <img
                                    src={bp.user ? bp.user.profileImage : ""}
                                    class="mr-2"
                                  />
                                  <div class="nav-profile-text d-flex flex-column">
                                    <a class="cursor-pointer font-weight-bold mb-1 mt-1">
                                      {bp.user
                                        ? bp.user.firstName +
                                          " " +
                                          bp.user.lastName
                                        : ""}
                                    </a>
                                    <span class="text-secondary text-small">
                                      {bp.user ? bp.user.email : ""}
                                    </span>
                                  </div>
                                </div>
                              </td>
                              <td>
                                {
                                bp.products.map((pro,li)=>{
                                    return   <div className="prof-container d-flex">
                                    <span >{li+1}.</span>
                                        <div className="prof-content">
                                        <span className="title" >{pro.title}</span><br/>
                                        <span className="title" >Qty:{pro.quantity}</span><br/>
                                        <span className="pt-5" >Seller:{pro.seller.firstName}</span>
                                        </div>
                                </div>
                                })}
                                      
                                </td>
                              <td>
                                <span>{bp.totalItems}</span>
                              </td>

                              <td>{bp.transactionId}</td>
                              <td>{bp.orderId}</td>
                              <td>{bp.currency + " " + bp.paidAmount}</td>
                              <td>
                                <Link
                                  className="badge badge-gradient-primary"
                                  to={"/order-details/" + bp._id}
                                >
                                  <i className="mdi mdi-eye"></i> View
                                </Link>
                              </td>
                            </tr>
                          );
                        })}
                    </tbody>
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
export default OnlineTransaction;
