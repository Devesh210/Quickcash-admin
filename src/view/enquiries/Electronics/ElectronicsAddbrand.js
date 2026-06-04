import { useState, useEffect } from "react";
import Pagination from "../../element/Pagintion";
import { toast } from "react-toastify";

// import { UserServices } from "../../services";

function ElectronicsAddbrand() {
 
  const [brands, setBrands] = useState()
  const handlebrand = async (e) => {
    if (brands == null) {
      alert('Please Fill All The Fields.')
      e.preventDefault()
      return false
    } else {
      let result = await fetch('http://localhost:4000/api/AddElectronicsbrand', {
        method: 'post',
        body: JSON.stringify({ brands }),
        headers: {
          'Content-Type': 'application/json',
        },
      })
      result = await result.json()
      // alert('Added Successfully')
      toast.success("Added Successfully");

      window.location.href = '/ElectronicsViewbrand'
    }
  }

  console.log(brands)

  return (
    <div className="main-panel">
      <div className="content-wrapper">
        <div className="page-header">
          <h3 className="page-title">
            <span className="page-title-icon bg-gradient-info text-white mr-2">
              <i className="mdi mdi-home"></i>
            </span>{" "}
            Electronics Brand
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
            Add Brand
          </label>
          <input
            type="text"
            name="title"
            className="form-control"
            id="title"
            onChange={(e) => setBrands(e.target.value)}
            required
          />
        </div>
        <button type="button" className="btn btn-gradient-info btn-fw" onClick={handlebrand}>Save</button>

      </div>
    </div>
  );
}

export default ElectronicsAddbrand;
