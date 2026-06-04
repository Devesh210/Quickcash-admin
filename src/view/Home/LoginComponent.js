// const background = require("../../webroot/images/whyopt.png").default;
// style={{ height: '100vh', backgroundImage: `url(${background})` }}
import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import secureStorage from "../../config/encrypt";
import { API_URL } from "../../config/constant";
import { UserServices } from "../../services";
import { userDetail } from "../../store/actions/allAction"
import { useHistory } from "react-router";
import { Link } from "react-router-dom";
function LoginComponent() {
    const history = useHistory();
    const [inputField, setInputField] = useState({
        email: "",
        password: ""
    })
    const [errField, setErrField] = useState({
        emailErr: "",
        passwordErr: ""
    })
    const crossRef = useRef();
    const disptch = useDispatch();
    useEffect(() => {
        const loggedInUser = secureStorage.getItem(API_URL.COMMON_LOGIN_STORE_KEY);
        if (loggedInUser && loggedInUser.user) {
            if (history) history.push('/home');
        }
    })
    const validForm = () => {
        let isFormValid = true;
        setErrField({
            emailErr: "",
            passwordErr: ""
        })
        if (inputField.email == "") {
            isFormValid = false;
            setErrField((prevState) => ({
                ...prevState,
                emailErr: 'Please enter email'
            }))
        }
        if (inputField.password == "") {
            isFormValid = false;
            setErrField((prevState) => ({
                ...prevState,
                passwordErr: 'Please enter password'
            }))
        }
        return isFormValid;
    }
    const inputHandler = (e) => {
        if (e.target.name == "email") {
            setErrField((prevState) => ({
                ...prevState,
                emailErr: ''
            }))
        }
        if (e.target.name == 'password') {
            setErrField((prevState) => ({
                ...prevState,
                passwordErr: ''
            }))
        }
        setInputField({ ...inputField, [e.target.name]: e.target.value });
    }
    const signinForm = async () => {
        if (validForm()) {
            UserServices.login(inputField).then((responce) => {
                let { data, message, statusCode } = responce.data;
                if (statusCode == 200) {
                    disptch(userDetail(data));
                    secureStorage.setItem(API_URL.COMMON_LOGIN_STORE_KEY, data)
                    toast.success(message);
                    if (history) history.push('/home');
                }
                else {
                    toast.error(message);
                }
            })
        }
    }
    return (
        <div className="app-body">
            <div className="login-container">
                <div className="card-group">
                    <div className="card p-4">
                        <div className="card-body card-body-pd">
                            <h1>Login</h1>
                            <p className="text-muted">Sign In to your account</p>
                            <div className="input-group mb-3">
                                <input type="text" className="form-control" placeholder="Enter user name.."
                                    name="email"
                                    value={inputField.email}
                                    onChange={inputHandler} />
                                <div className="invalid-feedback">
                                </div>
                            </div>
                            <div className="input-group mb-4">
                                <input type="password" className="form-control"
                                    name="password"
                                    value={inputField.password}
                                    onChange={inputHandler}
                                    placeholder="Password"
                                    autoComplete="current-password" required />
                                <div className="invalid-feedback">
                                    <div>password is required</div>
                                </div>
                            </div>
                            <div className="input-group">
                                <button onClick={signinForm} type="submit" value="submit"
                                    className="btn btn-gradient-info btn-rounded btn-fw login-btn-container">Login</button>
                            </div>
                            <div className="forgot-container">
                                <Link to={'/forgotpassword'} className="forgot-txt">Forgot Password? </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LoginComponent;