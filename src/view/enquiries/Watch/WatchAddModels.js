import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import Pagination from "../../element/Pagintion";
// import { UserServices } from "../../services";

function WatchAddModels() {
    const customURL = window.location.href
    const params = new URLSearchParams(customURL.split('?')[1])
    const ParamValue = params.get('id')
    const [models, setModels] = useState()
    const handlemodel = async (e) => {
      if (models == null) {
        toast.error("Please Fill The Field");
        // alert('Please Fill All The Fields.')
        e.preventDefault()
        return false
      } else {
        let result = await fetch('http://localhost:4000/api/Addmodel', {
          method: 'post',
          body: JSON.stringify({ models, ParamValue }),
          headers: {
            'Content-Type': 'application/json',
          },
        })
        result = await result.json()
        toast.success("Added Successfully");
        // alert('Added Successfully')
        window.location.href = `/WatchViewModel?id=` + ParamValue
      }
    }

  return (
    <div className="main-panel">
      <div className="content-wrapper">
        <div className="page-header">
          <h3 className="page-title">
            <span className="page-title-icon bg-gradient-info text-white mr-2">
              <i className="mdi mdi-home"></i>
            </span>{" "}
            Watch Model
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
        <div className="form-group col-sm-6">
          <label htmlFor="title" className="required">
            Add Model
          </label>
          <input
            type="text"
            name="title"
            className="form-control"
            placeholder="Model"
            id="title"
            onChange={(e) => setModels(e.target.value)}
            required
          />
        </div>
        <button type="button" className="btn btn-gradient-info btn-fw" onClick={handlemodel}>Save</button>

      </div>
    </div>
  );
}

export default WatchAddModels;
