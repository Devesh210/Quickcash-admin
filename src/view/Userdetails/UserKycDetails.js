import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { UserServices } from "../../services";
import Loader from "../common/Loader";
import UserSearch from "../user/UserSearch";

import { displayDate } from "../../utils";
import Pagination from "../element/Pagintion";
const MySwal = withReactContent(Swal);


function UserKycDetails() {
  
  const customURL = window.location.href;
  const params = new URLSearchParams(customURL.split("?")[1]);
  const ParamValue = params.get("id");



  const [isLoading, setIsLoading] = useState(true);
  const [totalUsers, setTotalUsers] = useState(0);
  const [filterData, setFilterData] = useState({});
  const [page, setPage] = useState(1);

  const [user, setUser] = useState([]);

  // changed part

  useEffect(() => {
    getUser();
  }, []);

  const getUser = async () => {
    let result = await fetch("http://localhost:4000/api/userkyc",{
      method: "post",
      body: JSON.stringify({ ParamValue }),
      headers: {
        "Content-Type": "application/json",
      },
    });
    result = await result.json();
    setIsLoading(true)
    setUser(result);
    setTotalUsers(result.length)
    setIsLoading(false)

  };
console.log(user)


  return (
    <>
    <div className="main-panel">
        {user.map((item, index) => {
          return(
      <div className="content-wrapper">
        <div className="page-header">
          <h3 className="page-title">
            <span className="page-title-icon bg-gradient-info text-white mr-2">
              <i className="mdi mdi-home"></i>
            </span>{" "}
            Users Kyc Details
          </h3>
        </div>
        <Loader isLoading={isLoading} />
        <div className="row">
         
          <div className="col-lg-12 grid-margin">
            <div className="card mt-card">
              <div className="card-body">
                <div className="card" style={{ padding: "20px" }}>
                  <div className="row">
                    <div className="col-lg-6">
                      <div class="form-group">
                        <label
                          for="exampleInputEmail1"
                          style={{
                            fontSize: "20px",
                            marginBottom: "30px",
                            marginTop: "10px",
                          }}
                        >
                          Passport :
                        </label>
                        <img
                           src={`https://quickcashshop.s3.me-south-1.amazonaws.com/${item.drivingfile}`}
                           alt=""
                          style={{ width: "100%" }}
                        />
                      </div>
                    </div>
                    <div className="col-lg-6">
                      <div class="form-group">
                        <label
                          for="exampleInputEmail1"
                          style={{
                            fontSize: "20px",
                            marginBottom: "30px",
                            marginTop: "10px",
                          }}
                        >
                          Driving License :
                        </label>
                        <img
                           src={`https://quickcashshop.s3.me-south-1.amazonaws.com/${item.passportfile}`}
                           alt=""
                          style={{ width: "100%" }}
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
        )}
        )}
          </div>
        </>
  )
}

export default UserKycDetails;
