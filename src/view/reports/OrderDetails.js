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
    let [productDetail, setproductDetail] = useState({});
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
       { orderDetail && orderDetail.length ?  Object.keys(orderDetail).map((item) => {  return  <div id="pdf">
        <div class="invoice_container">
    <div class="invoice_header">
        <div class="logo_container">
        <img style={{height:"auto",width:"60px"}} src={require("../../webroot/images/favicon.png").default} alt="logo" />
        </div>
        
        { orderDetail && orderDetail.length ?  orderDetail[item].products.slice(0,1).map((newlist,newindex)=>{
                    return <div class="company_address">
                    <h2>{newlist.seller.companyName}</h2>
                    <p>
                    {newlist.seller.firstName} {newlist.seller.lastName}  {newlist.seller.designation} <br/>
                    {newlist.seller.companyName} <br/>
                    {newlist.seller.address.postcode}  {newlist.seller.address.houseNo}. <br/>
                    {newlist.seller.address.city}  {newlist.seller.address.state} {newlist.seller.mobile}
                    </p>
                    </div>
                    }): <div>
                        Loading
                </div>
            }
    </div>
    <div class="customer_container">
        <div>
            <h2>Billing To</h2>
            <h4> {orderDetail[item].user.firstName} {orderDetail[item].user.lastName}</h4>
            <p>
                {orderDetail[item].shippingAddr.address.companyName}  <br/>
                {orderDetail[item].shippingAddr.address.houseNo} {orderDetail[item].shippingAddr.address.locality}  <br/>
                {orderDetail[item].shippingAddr.address.city}  {orderDetail[item].shippingAddr.address.state} {orderDetail[item].shippingAddr.mobile}
            </p>
        </div>
        <div class="in_details">
            <h1 class="in_head">INVOICE</h1>
            <table>
                <tr>
                    <td>Invoice No</td>
                    <td>:</td>
                    <td><b>{orderDetail[item].invoiceNumber}</b></td>
                </tr>
               
            </table>
        </div>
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
            {orderDetail[item].products.map((newlist,idx)=>{
         return   <tr>
                <td>{idx+1}</td>
                <td>{newlist.currency} {newlist.title}</td>
                <td>{newlist.currency} {newlist.sellingPrice}</td>
                <td>{newlist.quantity}</td>
                <td>{newlist.currency} {newlist.quantity*newlist.totalPrice}</td> 
            </tr>
             })
            }
             
            <tr>
                <th colspan="4">Grand-Total</th>
                <th>{orderDetail[item].currency} {orderDetail[item].paidAmount}</th>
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
                                                <span> {orderDetail[item].invoiceNumber}</span>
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
                                    <div className="details-list-wrapper">
                                    <table className="table table-bordered">
                                              
                                              <tr>
                                                  <th>S.No</th>
                                                  <th>Product Name</th>
                                                  <th>Price </th>
                                                  <th>Quantity</th>
                                              </tr>
                                       {orderDetail[item].products.map((newlist,newindex)=>{
                                                return   <tr>
                                                        <td>{newindex+1}</td>
                                                        <td>{newlist.title}</td>
                                                        <td>{newlist.currency +" "+newlist.sellingPrice}</td>
                                                        <td>{newlist.quantity}</td>
                                                    </tr>
                                                                            })
                                                                            }
                                    </table>
                                    </div>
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
                                                    {orderDetail[item].shippingAddr.address.houseNo}, {orderDetail[item].shippingAddr.address.city}<br />
                                                    {orderDetail[item].shippingAddr.address.state}<br/>
                                                    {orderDetail[item].shippingAddr.address.country}
                                                </address>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="details-grid-content">
                                    <h4 className="card-title">Seller Details</h4>
                                    <div className="details-list-wrapper">
                                    { orderDetail && orderDetail.length ?  orderDetail[item].products.slice(0,1).map((newlist,newindex)=>{
                    return <div class="company_address">
                    <h2>{newlist.seller.companyName}</h2>
                    <p>
                    {newlist.seller.firstName} {newlist.seller.lastName}  {newlist.seller.designation} <br/>
                    {newlist.seller.companyName} <br/>
                    {newlist.seller.address.postcode}  {newlist.seller.address.houseNo}. <br/>
                    {newlist.seller.address.city}  {newlist.seller.address.state} {newlist.seller.mobile}
                    </p>
                    </div>
                                            }): <div>
                                                Loading
                                        </div>
                                    }
                                    </div>
                                </div>
                            </div>
                            <div className="tracking-wrapper">
                                <ol className="progtrckr" data-progtrckr-steps="4">
                                    <li className={"progtrckr-" + (['ordered', 'shipped', 'outForDelivery', 'delivered'].includes(orderDetail[item].orderStatus) ? 'done' : 'todo')}>Received</li>
                                    <li className={"progtrckr-" + (['shipped', 'outForDelivery', 'delivered'].includes(orderDetail[item].orderStatus) ? 'done' : 'todo')}>Processing</li>
                                    {/* <li className="progtrckr-done">Placed</li> */}
                                    <li className={"progtrckr-" + (['outForDelivery', 'delivered'].includes(orderDetail[item].orderStatus) ? 'done' : 'todo')}>Dispatched</li>
                                    <li className={"progtrckr-" + (['delivered'].includes(orderDetail[item].orderStatus) ? 'done' : 'todo')}>Delivered</li>
                                </ol>
                            </div>
                            <div className="tracking-wrapper">
                                <div className="row">
                                    <div className="col-lg-4">
                                        <label>Change Order Status</label>
                                        <select onChange={onchangeOrderStatus} className="form-control">
                                            <option value="shipped">Shipped</option>
                                            <option value="outForDelivery">Out For Delivery</option>
                                            <option value="delivered">Delivered</option>
                                            <option value="return">Return</option>
                                            <option value="cancel">Cancel</option>
                                        </select>
                                    </div>
                                </div>
                              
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