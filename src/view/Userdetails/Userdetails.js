import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { API_URL } from "../../config/constant";
import Loader from "../common/Loader";
import Pagination from "../element/Pagintion";

const MySwal = withReactContent(Swal);
const RECORDS_PER_PAGE = 10;

function Userdetails() {
  const [isLoading, setIsLoading] = useState(true);
  const [users, setUsers] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    getUser();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchText]);

  const getUser = async () => {
    try {
      setIsLoading(true);
      const response = await fetch(`${API_URL.COMMON_GATEWAY_API}getuser`);
      const result = await response.json();
      setUsers(Array.isArray(result) ? result : []);
    } catch (error) {
      console.error(error);
      toast.error("Unable to load users");
      setUsers([]);
    } finally {
      setIsLoading(false);
    }
  };

  const deleteProduct = async (id) => {
    try {
      const response = await fetch(`${API_URL.COMMON_GATEWAY_API}users/${id}`, {
        method: "DELETE",
      });
      const result = await response.json();

      if (result) {
        toast.success("Record deleted successfully");
        getUser();
      }
    } catch (error) {
      console.error(error);
      toast.error("Unable to delete user");
    }
  };

  const verifyAccount = async (obj) => {
    MySwal.fire({
      title: "Are you sure?",
      text: `You want to approve "${obj.name}" account!`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, verify it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const verifyObj = {
            id: obj._id,
            verifyUserAccount: true,
          };

          const response = await fetch(
            `${API_URL.COMMON_GATEWAY_API}update/userstatus`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify(verifyObj),
            }
          );

          await response.text();
          toast.success("User verified successfully");
          getUser();
        } catch (error) {
          console.error(error);
          toast.error("Unable to verify user");
        }
      }
    });
  };

  const filteredUsers = useMemo(() => {
    const keyword = searchText.trim().toLowerCase();

    if (!keyword) {
      return users;
    }

    return users.filter((item) => {
      return [item?.name, item?.email, item?.otp]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(keyword));
    });
  }, [searchText, users]);

  const totalUsers = filteredUsers.length;
  const firstRecordIndex = (currentPage - 1) * RECORDS_PER_PAGE;
  const currentRecords = filteredUsers.slice(
    firstRecordIndex,
    firstRecordIndex + RECORDS_PER_PAGE
  );

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  return (
    <div className="main-panel">
      <div className="content-wrapper">
        <div className="page-header">
          <h3 className="page-title">
            <span className="page-title-icon bg-gradient-info text-white mr-2">
              <i className="mdi mdi-account-multiple"></i>
            </span>{" "}
            Users
          </h3>
        </div>

        <Loader isLoading={isLoading} />

        <div className="row mb-4">
          <div className="col-lg-4 col-md-6 grid-margin-sm">
            <div className="card mt-card">
              <div className="card-body p-3">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <p className="mb-1 text-muted">Total Users</p>
                    <h4 className="mb-0" style={{ color: "#0a437f" }}>
                      {users.length}
                    </h4>
                  </div>
                  <div
                    className="page-title-icon bg-gradient-info text-white"
                    style={{ width: 42, height: 42 }}
                  >
                    <i className="mdi mdi-account-group"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-8 col-md-6 grid-margin-sm">
            <div className="card mt-card">
              <div className="card-body p-3">
                <label className="mb-2 font-weight-bold">
                  Search by name, email or OTP
                </label>
                <div className="input-group">
                  <input
                    className="form-control"
                    type="text"
                    placeholder="Search users..."
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                  />
                  {searchText ? (
                    <div className="input-group-append">
                      <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={() => setSearchText("")}
                      >
                        Clear
                      </button>
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-lg-12 grid-margin">
            <div className="card mt-card">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center flex-wrap px-3 pt-3 pb-2">
                  <div>
                    <h5 className="mb-1">User Directory</h5>
                    <p className="mb-0 text-muted">
                      Showing {currentRecords.length} of {totalUsers} users
                    </p>
                  </div>
                </div>

                <div className="table-responsive">
                  <table className="table table-striped mat-table mb-0">
                    <thead>
                      <tr className="mat-header">
                        <th style={{ width: "90px" }}>S.No.</th>
                        <th>User Name</th>
                        <th>Email</th>
                        <th>Otp</th>
                        <th style={{ width: "240px" }}>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentRecords.length ? (
                        currentRecords.map((userItem, idx) => {
                          const serialNumber = firstRecordIndex + idx + 1;

                          return (
                            <tr key={userItem._id || idx}>
                              <td>{serialNumber}</td>
                              <td className="font-weight-bold">
                                {userItem.name || "-"}
                              </td>
                              <td>{userItem.email || "-"}</td>
                              <td>{userItem.otp || "-"}</td>
                              <td>
                                <div className="d-flex flex-wrap">
                                  <Link
                                    to={`/UserKycDetails?id=${userItem._id}`}
                                    type="button"
                                    className="btn btn-primary btn-sm mr-2 mb-2"
                                  >
                                    <i className="mdi mdi-eye"></i>
                                  </Link>
                                  <button
                                    type="button"
                                    className="btn btn-danger btn-sm mr-2 mb-2"
                                    title="Delete User"
                                    onClick={() => deleteProduct(userItem._id)}
                                  >
                                    <i
                                      className="mdi mdi-trash-can-outline"
                                      style={{ fontSize: "17px" }}
                                    ></i>
                                  </button>
                                  <button
                                    onClick={() => verifyAccount(userItem)}
                                    type="button"
                                    className={`btn ${
                                      userItem.verifyUserAccount
                                        ? "btn-success"
                                        : "btn-warning"
                                    } btn-sm mb-2`}
                                  >
                                    {userItem.verifyUserAccount
                                      ? "Verified"
                                      : "Verify"}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })
                      ) : (
                        <tr>
                          <td colSpan="5" className="text-center py-4">
                            {isLoading
                              ? "Loading users..."
                              : "No users found for the current search."}
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {totalUsers > RECORDS_PER_PAGE ? (
                  <div className="d-flex justify-content-between align-items-center flex-wrap px-3 py-3">
                    <small className="text-muted mb-2 mb-md-0">
                      Page {currentPage} of{" "}
                      {Math.ceil(totalUsers / RECORDS_PER_PAGE)}
                    </small>
                    <Pagination
                      total={totalUsers}
                      perPage={RECORDS_PER_PAGE}
                      onPaginate={handlePageChange}
                      currentPage={currentPage}
                    />
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Userdetails;
