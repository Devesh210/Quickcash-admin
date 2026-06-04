import axios from "axios";
import { API_URL } from "../config/constant";
import runtime from "../config/runtime";
import secureStorage from "../config/encrypt";

const getBasicAuthHeader = () =>
  `Basic ${btoa(`${runtime.basicUser}:${runtime.basicPassword}`)}`;

const normalizeUrl = (url = "") => (url[0] === "/" ? url.slice(1) : url);

const apiClient = axios.create({
  baseURL: API_URL.COMMON_GATEWAY_API,
  timeout: runtime.requestTimeoutMs,
});

apiClient.interceptors.request.use((config) => {
  const headers = {
    ...(config.headers || {}),
    Authorization: getBasicAuthHeader(),
  };

  return {
    ...config,
    headers,
  };
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      window.location.href = "/logout";
    }

    return Promise.reject(error);
  }
);

const InterceptorService = {
  getToken() {
    const fetchHeader =
      secureStorage.getItem(API_URL.COMMON_LOGIN_STORE_KEY) || {};
    return fetchHeader?.data?.token || null;
  },
  post(url, body, headers) {
    return apiClient.post(normalizeUrl(url), body, { headers });
  },
  put(url, body, headers) {
    return apiClient.put(normalizeUrl(url), body, { headers });
  },
  delete(url, body, headers) {
    return apiClient.delete(normalizeUrl(url), {
      data: body,
      headers,
    });
  },
  get(url, query, headers) {
    return apiClient.get(normalizeUrl(url), {
      params: query,
      headers,
    });
  },
};

export default InterceptorService;
