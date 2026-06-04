import BannerComponent from "../view/banner/BannerComponent";
import BannerListComponent from "../view/banner/BannerListComponent";
import BrandListComponent from "../view/brands/BrandListComponent";
import ProductCategoryListComponent from "../view/product/ProductCategoryListComponent";
import ContentComponent from "../view/content/ContentComponent";
import ContentListController from "../view/content/ContentListController";
import HomeComponent from "../view/Home/HomeComponent";
import LoginComponent from "../view/Home/LoginComponent";
import SellerComponent from "../view/seller/SellerComponent";
import SellerListComponent from "../view/seller/SellerListComponent";
import SellerPofileComponent from "../view/seller/SellerPofileComponent";
import UserComponent from "../view/user/UserComponent";
import UserListComponent from "../view/user/UserListComponent";
import UserProfileComponent from "../view/user/UserProfileComponent";
import AnalyticsComponent from "../view/Home/AnalyticsComponent";
import FaqsListComponent from "../view/faqs/FaqsListComponent";
import FaqsComponent from "../view/faqs/FaqsComponent";
import BrandComponent from "../view/brands/BrandComponent";
import ProductCategoryComponent from "../view/product/ProductCategoryComponent";
import AdminProfile from "../view/admin/AdminProfile";
import ForgotPassword from "../view/Home/ForgotPassword";
import ConatctList from "../view/contact/ConatctList";
import ProductList from "../view/product/ProductList";
import ReviewRatings from "../view/review/ReviewRatings";
import ManageProduct from "../view/product/MangeProduct";
import ProductInCart from "../view/product/ProductInCart";
import ReturnedProductList from "../view/product/ReturnedProductList";
import NewsLetterSubscriber from "../view/user/NewsLetterSubscriber";
import BuyPackage from "../view/reports/BuyPackage";
import OnlineTransaction from "../view/reports/OnlineTransaction";
import PackageList from "../view/package/PackageList";
import PackageManagement from "../view/package/PackageManagement";
import ProductDetils from "../view/product/ProductDetils";
import ServiceList from "../view/service/ServiceList";
import ManageService from "../view/service/ManageService";
import PromotionBanner from "../view/banner/PromotionBanner";
import OrderDetails from "../view/reports/OrderDetails";
// Watch
import WatchEnquiries from "../view/enquiries/Watch/WatchEnquiries";
import WatchAddbrand from "../view/enquiries/Watch/WatchAddbrand";
import WatchViewbrand from "../view/enquiries/Watch/WatchViewbrand";
import WatchAddModels from "../view/enquiries/Watch/WatchAddModels";
import WatchViewModel from "../view/enquiries/Watch/WatchViewModel";
import WatchEnquiryList from "../view/enquiries/Watch/WatchEnquiryList";
import WatchSellerList from "../view/enquiries/Watch/WatchSellerList";
import WatchOffersList from "../view/enquiries/Watch/WatchOffersList";
import WatchContract from "../view/enquiries/Watch/WatchContract";
import WatchVerificationdetails from "../view/enquiries/Watch/WatchVerificationdetails";

// Bag
import BagEnquiries from "../view/enquiries/Bag/BagEnquiries";
import BagAddbrand from "../view/enquiries/Bag/BagAddbrand";
import BagViewbrand from "../view/enquiries/Bag/BagViewbrand";
import BagEnquiryList from "../view/enquiries/Bag/BagEnquiryList";
import BagSellerList from "../view/enquiries/Bag/BagSellerList";
import BagOffersList from "../view/enquiries/Bag/BagoffersList";
import BagContract from "../view/enquiries/Bag/BagContract";

// Electronics
import ElectronicsEnquiries from "../view/enquiries/Electronics/ElectronicsEnquiries";
import ElectronicsEnquiryList from "../view/enquiries/Electronics/ElectronicsEnquiryList";
import ElectronicsAddbrand from "../view/enquiries/Electronics/ElectronicsAddbrand";
import ElectronicsViewbrand from "../view/enquiries/Electronics/ElectronicsViewbrand";
import ElectronicsSellerList from "../view/enquiries/Electronics/ElectronicsSellerList";
import ElectronicsOffersList from "../view/enquiries/Electronics/ElectronicsOffersList";
import ElectronicsContract from "../view/enquiries/Electronics/ElectronicsContract";

// Nft
import NftEnquiries from "../view/enquiries/Nft/NftEnquiries";
// Userdetails
import Userdetails from "../view/Userdetails/Userdetails";
import UserKycDetails from "../view/Userdetails/UserKycDetails";
//FrontNewsletter
import Frontnewsletter from "../view/enquiries/FrontNewsletter/Frontnewsletter";



const routes = [
  {
    path: '/login',
    exact: true,
    auth: false,
    component: LoginComponent
  },
  {
    path: '/WatchAddbrand',
    exact: true,
    auth: true,
    component: WatchAddbrand
  },
  {
    path: '/WatchViewbrand',
    exact: true,
    auth: true,
    component: WatchViewbrand
  },
  {
    path: '/WatchAddModels',
    exact: true,
    auth: true,
    component: WatchAddModels
  },
  {
    path: '/WatchViewModel',
    exact: true,
    auth: true,
    component: WatchViewModel
  },
  {
    path: '/WatchEnquiries',
    exact: true,
    auth: true,
    component: WatchEnquiries
  },
  {
    path: '/WatchEnquiryList',
    exact: true,
    auth: true,
    component: WatchEnquiryList
  },
  {
    path: '/WatchSellerList',
    exact: true,
    auth: true,
    component: WatchSellerList
  },
  {
    path: '/WatchOffersList',
    exact: true,
    auth: true,
    component: WatchOffersList
  },
  {
    path: '/WatchContract',
    exact: true,
    auth: true,
    component: WatchContract
  },
  {
    path: '/WatchVerificationdetails',
    exact: true,
    auth: true,
    component: WatchVerificationdetails
  },
  {
    path: '/BagAddbrand',
    exact: true,
    auth: true,
    component: BagAddbrand
  },
  {
    path: '/BagViewbrand',
    exact: true,
    auth: true,
    component: BagViewbrand
  },
  {
    path: '/BagEnquiries',
    exact: true,
    auth: true,
    component: BagEnquiries
  },
  {
    path: '/BagEnquiryList',
    exact: true,
    auth: true,
    component: BagEnquiryList
  },
  {
    path: '/BagSellerList',
    exact: true,
    auth: true,
    component: BagSellerList
  },
  {
    path: '/BagOffersList',
    exact: true,
    auth: true,
    component: BagOffersList
  },
  {
    path: '/BagContract',
    exact: true,
    auth: true,
    component: BagContract
  },
  {
    path: '/ElectronicsAddbrand',
    exact: true,
    auth: true,
    component: ElectronicsAddbrand
  },
  {
    path: '/ElectronicsViewbrand',
    exact: true,
    auth: true,
    component: ElectronicsViewbrand
  },
  {
    path: '/ElectronicsEnquiries',
    exact: true,
    auth: true,
    component: ElectronicsEnquiries
  },
  {
    path: '/ElectronicsEnquiryList',
    exact: true,
    auth: true,
    component: ElectronicsEnquiryList
  },
  {
    path: '/ElectronicsSellerList',
    exact: true,
    auth: true,
    component: ElectronicsSellerList
  },
  {
    path: '/ElectronicsOffersList',
    exact: true,
    auth: true,
    component: ElectronicsOffersList
  },
  {
    path: '/ElectronicsContract',
    exact: true,
    auth: true,
    component: ElectronicsContract
  },
  {
    path: '/NftEnquiries',
    exact: true,
    auth: true,
    component: NftEnquiries
  },
  {
    path: '/Userdetails',
    exact: true,
    auth: true,
    component: Userdetails
  },
  {
    path: '/UserKycDetails',
    exact: true,
    auth: true,
    component: UserKycDetails
  },
  {
    path: '/Frontnewsletter',
    exact: true,
    auth: true,
    component: Frontnewsletter
  },
  {
    path: '/forgotpassword',
    exact: true,
    auth: false,
    component: ForgotPassword
  },
  {
    path: '/',
    exact: true,
    auth: true,
    component: HomeComponent
  },
  {
    path: '/home',
    exact: true,
    auth: true,
    component: HomeComponent
  },
  {
    path: '/analytics',
    exact: true,
    auth: true,
    component: AnalyticsComponent
  },
  {
    path: '/banner/add',
    exact: true,
    auth: true,
    component: BannerComponent
  },
  {
    path: '/banner/update/:bannerId',
    exact: true,
    auth: true,
    component: BannerComponent
  },
  {
    path: '/banner',
    exact: true,
    auth: true,
    component: BannerListComponent
  },
  {
    path: '/promotion-banner',
    exact: true,
    auth: true,
    component: PromotionBanner
  },
  {
    path: '/brand',
    exact: true,
    auth: true,
    component: BrandListComponent
  },
  {
    path: '/brand/add',
    exact: true,
    auth: true,
    component: BrandComponent
  },
  {
    path: '/brand/update/:brandId',
    exact: true,
    auth: true,
    component: BrandComponent
  },
  {
    path: '/manufactur',
    exact: true,
    auth: true,
    component: BrandListComponent
  },
  {
    path: '/manufactur/add',
    exact: true,
    auth: true,
    component: BrandComponent
  },
  {
    path: '/manufactur/update/:brandId',
    exact: true,
    auth: true,
    component: BrandComponent
  },
  {
    path: '/:type/category',
    exact: true,
    auth: true,
    component: ProductCategoryListComponent
  },
  {
    path: '/:type/category/add',
    exact: true,
    auth: true,
    component: ProductCategoryComponent
  },
  {
    path: '/:type/category/update/:categoryId',
    exact: true,
    auth: true,
    component: ProductCategoryComponent
  },
  {
    path: '/user/add',
    exact: true,
    auth: true,
    component: UserComponent
  },
  {
    path: '/user/:userId',
    exact: true,
    auth: true,
    component: UserComponent
  },
  {
    path: '/user/profile/:userId',
    exact: true,
    auth: true,
    component: UserProfileComponent
  },
  {
    path: '/user',
    exact: true,
    auth: true,
    component: UserListComponent
  },
  {
    path: '/seller',
    exact: true,
    auth: true,
    component: SellerListComponent
  },
  {
    path: '/seller/add',
    exact: true,
    auth: true,
    component: SellerComponent
  },
  {
    path: '/seller/:sellerId',
    exact: true,
    auth: true,
    component: SellerComponent
  },
  {
    path: '/seller/profile/:sellerId',
    exact: true,
    auth: true,
    component: SellerPofileComponent
  },
  {
    path: '/content',
    exact: true,
    auth: true,
    component: ContentListController
  },
  {
    path: '/content/add',
    exact: true,
    auth: true,
    component: ContentComponent
  },
  {
    path: '/content/update/:contentId',
    exact: true,
    auth: true,
    component: ContentComponent
  },
  {
    path: '/faqs',
    exact: true,
    auth: true,
    component: FaqsListComponent
  },
  {
    path: '/faqs/add',
    exact: true,
    auth: true,
    component: FaqsComponent
  },
  {
    path: '/faqs/update/:faqsId',
    exact: true,
    auth: true,
    component: FaqsComponent
  },
  {
    path: '/profile',
    exact: true,
    auth: true,
    component: AdminProfile
  },
  {
    path: '/contact',
    exact: true,
    auth: true,
    component: ConatctList
  },
  {
    path: '/subscribers',
    exact: true,
    auth: true,
    component: NewsLetterSubscriber
  },
  {
    path: '/products',
    exact: true,
    auth: true,
    component: ProductList
  },
  {
    path: '/products/in-cart',
    exact: true,
    auth: true,
    component: ProductInCart
  },
  {
    path: '/products/return',
    exact: true,
    auth: true,
    component: ReturnedProductList
  },
  {
    path: '/product/:productId',
    exact: true,
    auth: true,
    component: ManageProduct
  },
  {
    path: '/review/:pageId',
    exact: true,
    auth: true,
    component: ReviewRatings
  },
  {
    path: '/buy-packages',
    exact: true,
    auth: true,
    component: BuyPackage
  },
  {
    path: '/transactions/:type',
    exact: true,
    auth: true,
    component: OnlineTransaction
  },
  {
    path: '/package',
    exact: true,
    auth: true,
    component: PackageList
  },
  {
    path: '/package/add',
    exact: true,
    auth: true,
    component: PackageManagement
  },
  {
    path: '/package/update/:packageId',
    exact: true,
    auth: true,
    component: PackageManagement
  },
  {
    path: '/product/detail/:productId',
    exact: true,
    auth: true,
    component: ProductDetils
  },
  {
    path: '/service',
    exact: true,
    auth: true,
    component: ServiceList
  },
  {
    path: '/service/:productId',
    exact: true,
    auth: true,
    component: ManageService
  },
  {
    path: '/order-details/:productId',
    exact: true,
    auth: true,
    component: OrderDetails
  },
  
];
export default routes;