import { useState, useEffect } from "react";
import { displayDate } from "../../../utils";
import { toast } from "react-toastify";
import Loader from "../../common/Loader";



function Frontnewsletter() {
    let [isLoading, setIsLoading] = useState();
    const [users, setUsers] = useState([]);
    const [totalUsers, setTotalUsers] = useState(0);
    const [page, setPage] = useState(1);
    const [isRowLoading, setIsRowLoading] = useState(false);
    
    useEffect(() => {
        getAllUsers();
    }, [])
    const getAllUsers = async() => {
       
        let result = await fetch('http://localhost:4000/api/getnewsletter');
        result = await result.json();
        setUsers(result);
    }

    const deleteUser = async (id) => {
        let result = await fetch(`http://localhost:4000/api/deletenewsletter/${id}`, {
          method: "Delete",
        });
        result = await result.json();
        toast.success("Enquiry Deleted Successfully");
    
        // alert('Enquiry Deleted Successfully')
        if (result) {
            getAllUsers();
        }
      };



    return (
        <div className="main-panel">
            <div className="content-wrapper">
                <div className="row">
                    <div className="col-lg-12 grid-margin">
                        <div className="card mt-card">
                            <div className="card-body">
                                <div className="table-responsive">
                                    <table className="table table-striped mat-table">
                                        <thead>
                                            <tr className="mat-header">
                                                <th>S.No.</th>
                                                <th>Email</th>
                                                <th>Subscribed On</th>
                                                <th>Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                  {users.length > 0 ? users.map((item, index) => {

                    
                       return (
                        <tr>
                          <td>{index + 1}</td>
                          {/* <td>{item._id}</td> */}
                          <td>{item.email}</td>
                          <td>
                          {displayDate(item.timestamp).toLocaleString()}
                            </td>
                          
                          <td>
                          <div className="btn-group" role="group" aria-label="Basic example">
                            <span
                              style={{ marginLeft: "5px" }}
                              className="btn btn-danger btn-sm"
                              title="Delete Enquiry"
                              onClick={() => deleteUser(item._id)}
                            >
                              <i
                                className="mdi mdi-trash-can-outline"
                                style={{ fontSize: "17px"}}
                              ></i>
                            </span> 
                            </div>
                          </td>
                      

                        </tr>
                    )
                            })
                        :<h4>No Data Found</h4>}
                    </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Frontnewsletter;