import BreadCrumb from "../common/BreadCrumb";
import { useEffect, useState } from 'react';
import { Link, useHistory, useParams } from 'react-router-dom';
import { toast } from "react-toastify";
import { UserServices } from "../../services";
import Loader from '../common/Loader';
import html2canvas from "html2canvas";
import "./OrderDetails.css"
import { jsPDF } from "jspdf";
import { API_URL } from "../../config/constant";
const filePATH = API_URL.COMMON_GATEWAY_API + 'invoice/download/';

const OrderDetails = () => {
    
    let [isLoading, setIsLoading] = useState(true);
    let [orderDetail, setOrderDetail] = useState({});
    let { productId } = useParams();
    useEffect(() => {
        GetorderDetailsbyid(productId)
    }, [productId])

    const createPDF = async () => {   
        const pdf = new jsPDF("portrait", "pt", "a4"); 
        const data = await html2canvas(document.querySelector("#pdf"));
        const img = data.toDataURL("image/png");  
        const imgProperties = pdf.getImageProperties(img);
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (imgProperties.height * pdfWidth) / imgProperties.width;
        pdf.addImage(img, "PNG", 0, 0, pdfWidth, pdfHeight);
        pdf.save("shipping_label.pdf");
      };
    const GetorderDetailsbyid = (productId) => {
        UserServices.buyProductOrderDetailById(productId).then((responce) => {
            let { data, message, statusCode } = responce.data;
            console.log(data)
            if (statusCode === 200) {
                setOrderDetail([data])
            }
            else {
                toast.error(message);
            }
            setIsLoading(false);
        })
    }
    const onchangeOrderStatus = (e) => {
        let obj = {
            orderStatus: e.target.value,
            reason: '',
            buyProduct: productId
        }
        UserServices.buyproductChangeStatus(obj).then((responce) => {
            let { data, message, statusCode } = responce.data;
            if (statusCode === 200) {
                GetorderDetailsbyid(productId)
            }
            else {
                toast.error(message);
            }
            setIsLoading(false);
        })
    }
    return (
        <>
        {/* pdf file */}
        <div className="main-panel">
            <div id="pdf" className="content-wrapper">
                 {/* pdf file */}
       { orderDetail && orderDetail.length ?  Object.keys(orderDetail).map((item,idx) => {  return  <div id="pdf">
        <div class="invoice_container">
    <div class="invoice_header">
        <div class="logo_container">
            <img src="logo.06b67ecf.png"/>
        </div>
{/*         
        <div class="company_address">
            <h2>{orderDetail[item].vendor.companyName}</h2>
            <p>
            {orderDetail[item].vendor.firstName} {orderDetail[item].vendor.lastName}  {orderDetail[item].vendor.designation} <br/>
            {orderDetail[item].vendor.companyName} <br/>
            {orderDetail[item].vendor.address.postcode}  {orderDetail[item].vendor.address.houseNo}. <br/>
            {orderDetail[item].vendor.address.city}  {orderDetail[item].vendor.address.state} {orderDetail[item].vendor.mobile}
            </p>
        </div> */}
    </div>
    <div class="customer_container">
        {/* <div>
            <h2>Billing To</h2>
            <h4> {orderDetail[item].user.firstName} {orderDetail[item].user.lastName}</h4>
            <p>
                {orderDetail[item].user.address.companyName}  <br/>
                {orderDetail[item].user.address.houseNo} {orderDetail[item].user.address.locality}  <br/>
                {orderDetail[item].user.address.city}  {orderDetail[item].user.address.state} {orderDetail[item].user.mobile}
            </p>
        </div> */}
        {/* <div class="in_details">
            <h1 class="in_head">INVOICE</h1>
            <table>
                <tr>
                    <td>Invoice No</td>
                    <td>:</td>
                    <td><b>{orderDetail[item].buyproducts.invoiceNumber}</b></td>
                </tr>
               
            </table>
        </div> */}
    </div>
    <div class="product_container">
        <table class="item_table" border="1" cellspacing="0">
            <tr>
                <th>Sl. No.</th>
                <th>Item</th>
                <th>Price</th>
                <th>Qty</th>
                <th>Total</th>
            </tr>
            <tr>
                {/* <td>{idx+1}</td>
                <td>{orderDetail[item].product.currency} {orderDetail[item].product.title}</td>
                <td>{orderDetail[item].product.currency} {orderDetail[item].product.sellingPrice}</td>
                <td>{orderDetail[item].buyproducts.totalItems}</td>
                <td>{orderDetail[item].currency} {orderDetail[item].buyproducts.totalAmount}</td> */}
            </tr>
            <tr>
                <th colspan="4">Total</th>
                {/* <th>{orderDetail[item].currency} {orderDetail[item].buyproducts.totalAmount}</th> */}
            </tr>
        </table>
    </div>
    <div class="invoice_footer">
        <div class="note">
            <h2>Thank You With Shoping Us!</h2>
            {/* <p>
                Simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
            </p> */}
        </div>
        <div class="invoice_footer_amount">
            <table class="amount_table"   cellspacing="0">
                {/* <tr>
                    <td>Total</td>
                    <td>: <b>{orderDetail[item].currency} {orderDetail[item].buyproducts.totalAmount}</b></td>
                    <td>Paid Amount</td>
                    <td>: <b>{orderDetail[item].currency} {orderDetail[item].buyproducts.paidAmount}</b></td>
                </tr> */}
            </table>
        </div>
    </div>
</div>
    </div>
       }):<div>Not Found</div>
    }
        {/* end pdf file */}

            </div>
        </div>
        {/* end pdf file */}
        <div className="main-panel">
            <div className="content-wrapper">
                {
                orderDetail && orderDetail.length ? Object.keys(orderDetail).map((item) => {
                        return <>
                            <BreadCrumb title={'Buy Details'} />
                            {/* <p>{orderDetail[item].product.description}</p> */}
                            <Loader isLoading={isLoading} />
                            <div className="row">
                                <div className="col-lg-12 grid-margin-sm">
                                    <div className="card card-box">
                                        <div className="card-body card-body-pd row">
                                            <div className="col-lg-6">
                                                <label>Invoice Number &nbsp;</label>
                                                {/* <span> {orderDetail[item].buyproducts.invoiceNumber}</span> */}
                                            </div>
                                           
                                            <div className="col-lg-6">
                                                <a className="btn btn-primary btn-small" onClick={createPDF}><i class="mdi mdi-cloud-download"></i>Download Invoice</a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="details-grid">
                                <div className="details-grid-content">
                                    <h4 className="card-title">Product Details</h4>
                                    {/* <div className="details-list-wrapper">
                                        <ul className="details-flex-column">
                                            <li>
                                                <label className="title-label">Name</label><span>{orderDetail[item].items.title}</span>
                                            </li>
                                            <li>
                                                <label className="title-label">Code</label><span>{orderDetail[item].product.code}</span>
                                            </li>
                                            <li>
                                                <label className="title-label">Original Price</label><span>{orderDetail[item].product.currency} {orderDetail[item].product.originalPrice}</span>
                                            </li>
                                            <li>
                                                <label className="title-label">Selling Price</label><span>{orderDetail[item].product.currency} {orderDetail[item].product.sellingPrice}</span>
                                            </li>
                                        </ul>
                                    </div> */}
                                </div>
                                <div className="details-grid-content">
                                    <h4 className="card-title">Purchase Details</h4>
                                    <div className="details-list-wrapper">

                                        <ul className="details-flex-column">
                                            <li>
                                                <label className="title-label">Total Items</label><span>{orderDetail[item].totalItems}</span>
                                            </li>
                                            <li>
                                                <label className="title-label">Transaction Id</label><span>{orderDetail[item].transactionId}</span>
                                            </li>
                                            <li>
                                                <label className="title-label">Order Id</label><span>{orderDetail[item].orderId}</span>
                                            </li>
                                           
                                            <li>
                                                <label className="title-label">Paid Amount</label><span>{orderDetail[item].currency} {orderDetail[item].paidAmount}</span>
                                            </li>
                                            <li>
                                                <label className="title-label">Purchage Date</label><span>{orderDetail[item].createdAt}</span>
                                            </li>
                                        </ul>

                                    </div>
                                </div>
                                <div className="details-grid-content">
                                    <h4 className="card-title">Customer Details</h4>
                                    <div className="details-list-wrapper">
                                        <ul className="details-flex-column">
                                            <li>
                                                <label className="title-label">Name</label><span>{orderDetail[item].user.firstName} {orderDetail[item].user.lastName}</span>
                                            </li>
                                            <li>
                                                <label className="title-label">Email</label><span>{orderDetail[item].user.email}</span>
                                            </li>
                                            <li>
                                                <label className="title-label">Mobile</label><span>{orderDetail[item].user.mobile}</span>
                                            </li>
                                            <li>
                                                <label className="title-label">Address</label><address>
                                                    {orderDetail[item].user.address.houseNo}, {orderDetail[item].user.address.city}<br />
                                                    {orderDetail[item].user.address.state}<br/>
                                                    {orderDetail[item].user.address.country}
                                                </address>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                {/* <div className="details-grid-content">
                                    <h4 className="card-title">Seller Details</h4>
                                    <div className="details-list-wrapper">
                                        <ul className="details-flex-column">
                                            <li>
                                                <label className="title-label">Name</label><span>{orderDetail[item].vendor.firstName} {orderDetail[item].vendor.lastName}</span>
                                            </li>
                                            <li>
                                                <label className="title-label">Email</label><span>{orderDetail[item].vendor.email}</span>
                                            </li>
                                            <li>
                                                <label className="title-label">Mobile</label><span>{orderDetail[item].vendor.mobile}</span>
                                            </li>
                                            <li>
                                                <label className="title-label">Address</label><addres>{orderDetail[item].vendor.address.city}, {orderDetail[item].vendor.address.state}, {orderDetail[item].vendor.address.postcode}</addres>
                                            </li>
                                        </ul>
                                    </div>
                                </div> */}
                            </div>
                           
                        </>
                    }):<div>Not Found</div>
                }

            </div>
        </div>
        </>
    )
}

export default OrderDetails;