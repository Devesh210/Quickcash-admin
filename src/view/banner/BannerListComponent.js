import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { UserServices } from "../../services";
import { toast } from "react-toastify";
import Loader from '../common/Loader';
function BannerListComponent() {
    const [banners, setBanners] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    useEffect(() => {
        getAllBanners();
    }, [])
    const getAllBanners = () => {
        UserServices.bannerList().then((responce) => {
            let { data, message, statusCode } = responce.data;
            if (statusCode == 200) {
                setBanners(data.banners);
            }
            else {
                toast.error(message);
            }
            setIsLoading(false);
        })
    }
    const changeStatus = (evnt, bannerId) => {
        setIsLoading(true);
        let obj = {
            bannerId: bannerId,
            status: evnt.target.checked
        }
        UserServices.updateBanner(obj).then((responce) => {
            let { data, message, statusCode } = responce.data;
            if (statusCode == 200) {
                toast.success(message);
                getAllBanners();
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
                <div className="page-header">
                    <h3 className="page-title">
                        <span className="page-title-icon bg-gradient-info text-white mr-2">
                            <i className="mdi mdi-home"></i>
                        </span> Banners
                    </h3>
                    <nav aria-label="breadcrumb">
                        <ul className="breadcrumb">
                            <li className="breadcrumb-item active" aria-current="page">
                                <span></span>Overview <i
                                    className="mdi mdi-alert-circle-outline icon-sm text-primary align-middle"></i>
                            </li>
                        </ul>
                    </nav>
                </div>
                <Loader isLoading={isLoading} />
                <div className="row">
                    <div className="col-lg-12 grid-margin">
                        <div className="card mt-card">
                            <div className="card-header">
                                <div className="float-right">
                                    <Link to="/banner/add">Add</Link>
                                </div>
                            </div>
                            <div className="card-body">
                                <div className="table-responsive">
                                    <table className="table table-striped mat-table">
                                        <thead>
                                            <tr className="mat-header">
                                                <th>S.No.</th>
                                                <th>Image</th>
                                                <th>Title</th>
                                                <th>Description</th>
                                                <th>Position</th>
                                                <th>DisplayAt</th>
                                                <th>CreatedAt</th>
                                                <th>Status</th>
                                                <th>Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {banners && banners.map((btype, idx) => {
                                                return (
                                                    <tr key={idx}>
                                                        <td>{idx + 1}</td>
                                                        <td>
                                                            <img src={btype.bannerImage} />
                                                        </td>
                                                        <td>{btype.title}</td>
                                                        <td>{btype.description}</td>
                                                        <td>{btype.position}</td>
                                                        <td>{btype.displayAt}</td>
                                                        <td>{btype.createdAt}</td>
                                                        <td>
                                                            {btype.status == true ?
                                                                <label className="switch switch-3d switch-primary grid-switch-1">
                                                                    <input type="checkbox" onChange={(evnt) => changeStatus(evnt, btype._id)} className="switch-input" checked={btype.status || false} />
                                                                    <span className="switch-slider"></span>
                                                                </label> :
                                                                <label className="switch switch-3d switch-primary grid-switch-1">
                                                                    <input type="checkbox" onChange={(evnt) => changeStatus(evnt, btype._id)} className="switch-input" checked={btype.status || false} />
                                                                    <span className="switch-slider"></span>
                                                                </label>
                                                            }
                                                        </td>
                                                        <td>
                                                            <div className="btn-group" role="group" aria-label="Basic example">
                                                                <Link to={`/banner/update/${btype._id}`} type="button" className="btn btn-gradient-primary btn-sm">
                                                                    <i className="mdi mdi-lead-pencil"></i>
                                                                </Link>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                )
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

export default BannerListComponent;