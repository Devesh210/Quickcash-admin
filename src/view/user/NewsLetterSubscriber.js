import { useState, useEffect } from "react";
import BreadCrumb from "../common/BreadCrumb";
import { toast } from "react-toastify";
import { UserServices } from "../../services";
import Loader from '../common/Loader';
import UserSearch from './UserSearch';
import { displayDate } from "../../utils"
import Pagination from '../element/Pagintion';
import RowLoader from '../element/RowLoader';


function NewsLetterSubscriber() {
    let [isLoading, setIsLoading] = useState();
    const [users, setUsers] = useState([]);
    const [totalUsers, setTotalUsers] = useState(0);
    const [page, setPage] = useState(1);
    const [isRowLoading, setIsRowLoading] = useState(false);
    useEffect(() => {
        getAllUsers({}, 1);
    }, [])
    const getAllUsers = () => {
       
        UserServices.NewsLetters().then((responce) => {
            let { data, message, statusCode } = responce.data;
            console.log({"users":data})
            if (statusCode === 200) {
                setUsers(data);
                // setTotalUsers(data.total);
            }
            else {
                toast.error(message);
            }
            setIsLoading(false);
        })
    }

    return (
        <div className="main-panel">
            <div className="content-wrapper">
                <BreadCrumb title={'Newsletter Subscriber'} />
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
                                                <th>Email</th>
                                                <th>Subscrib On</th>
                                                <th>Status</th>
                                                <th>Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {users && users.map((item,idx)=>{
                                                return <tr key={idx}>
                                                <td>{idx+1}</td>
                                                <td>{item.email}</td>
                                                <td>{displayDate(item.createdAt)}</td>
                                                <td>1</td>
                                            </tr>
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
    )
}
export default NewsLetterSubscriber;