import {AxiosInstance, AxiosResponse} from 'axios';
import {
  ANONYMOUS_ROUTES,
  AUTH_TOKEN_EXPIRED_MESSAGE,
  ERR_UNSUPPORTED_VERSION,
  HTTP_STATUS_CODES,
  UNDER_MAINTENANCE,
} from './constants';
import {IApiClient} from '@network/interfaces';
import {getAppName, getAppVersion, getDevicePlatform} from '@utils/DeviceInfoUtils';
import {IMaintenanceInfo, updateAppUpgradeFlag, updateServerMaintenanceFlag} from '@redux/root/actions';
import {StoreProviderService} from '@services/StoreProviderService';
import { authReducer } from '@redux/auth/reducers';

export const addAuthorizationRequestInterceptor = (axiosInstance: AxiosInstance, apiClient: IApiClient)
  : AxiosInstance => {
  axiosInstance.interceptors.request.use(async (config) => {

    // if (!ANONYMOUS_ROUTES.includes(config.url || '')
    //   && !(config.method === 'put' && ANONYMOUS_ROUTES.includes(config.url || ''))) {
    //   if (!config.headers) {
    //     config.headers = {};
    //   }

    //   // Setting access token in the request
    //   const authHelper = apiClient.getAuthHelper();
    //   const accessToken = authHelper?.getAccessToken();
    //   if(!!accessToken) {
    //     config.headers.Authorization = `Token ${accessToken}`;
    //   }
    //   // if (authHelper) {
    //   //   const accessToken = await authHelper.getAccessToken();
    //   //   config.headers.Authorization = `Token ${accessToken}`;
    //   // }
    // }

    // Setting access token in the request
    const authHelper = apiClient.getAuthHelper();
    const accessToken = authHelper?.getAccessToken();
    if(!!accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }

    // below headers are added to identify app update.
    config.headers = {
      ...config.headers,
      // appName: getAppName(),
      // platform: getDevicePlatform(),
      // appVersion: getAppVersion(),
    };

    console.log("Config is - ", config);
    return config;
  }, (error) => {
    return Promise.reject(error);
  });
  return axiosInstance;
};

export const addExpiredAuthorizationTokenResponseInterceptor = (axiosInstance: AxiosInstance, apiClient: IApiClient)
  : AxiosInstance => {
  axiosInstance.interceptors.response.use(
    (response: AxiosResponse) => {
      return Promise.resolve(response);
    },
    async (error: any) => {
      const originalRequest = error.config;
      const authHelper = apiClient.getAuthHelper();
      if (isAuthorizationTokenExpiredError(error) && !originalRequest._retry && authHelper) {
        if (!originalRequest.headers) {
          originalRequest.headers = {};
        }
        await authHelper.refreshTokens();
        const accessToken = await authHelper.getAccessToken();
        originalRequest.headers.Authorization = `Token ${accessToken}`;
        originalRequest._retry = true;
        return await apiClient.request(originalRequest);
      }
      errorHandler(error);
      return Promise.reject(error);
    });
  return axiosInstance;
};

const isAuthorizationTokenExpiredError = (error: any): boolean => {
  if (error.response &&
    error.response.data &&
    HTTP_STATUS_CODES.Unauthorized === error.response.status &&
    AUTH_TOKEN_EXPIRED_MESSAGE === error.response.data.data.message) {
    return true;
  }
  return false;
};

const errorHandler = (error: any) => {
  if (error.response && error.response.data && error.response.data.data) {
    const errorData = error.response.data.data;
    switch (errorData.code) {
      case ERR_UNSUPPORTED_VERSION:
        StoreProviderService.getStore().dispatch(updateAppUpgradeFlag(true));
        break;
      case UNDER_MAINTENANCE:
        const maintenance: IMaintenanceInfo = {
          showServerMaintenanceInfo: true,
          message: errorData.message,
          description: errorData.description,
        };
        StoreProviderService.getStore().dispatch(updateServerMaintenanceFlag(maintenance));
        break;
      default: // do nothing
    }
  }
};
