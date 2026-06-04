import { useState } from "react";
import BreadCrumb from "../common/BreadCrumb";
import Loader from "../common/Loader";

function BuyPackage() {
    let [isLoading, setIsLoading] = useState();
    return (
        <div className="main-panel">
            <div className="content-wrapper">
                <BreadCrumb title={'Buy packages'} />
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
                                                <th>Package</th>
                                                <th>Price</th>
                                                <th>Paid Amount</th>
                                                <th>Validity</th>
                                                <th>Subscribe On</th>
                                                <th>Status</th>
                                                <th>Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td>1</td>
                                                <td>1</td>
                                                <td>1</td>
                                                <td>1</td>
                                                <td>1</td>
                                                <td>1</td>
                                                <td>1</td>
                                                <td>1</td>
                                                <td>1</td>
                                            </tr>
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
export default BuyPackage;