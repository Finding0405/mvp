import { AxiosInstance, AxiosResponse } from "axios";
import {
  ANONYMOUS_ROUTES,
  AUTH_TOKEN_EXPIRED_MESSAGE,
  ERR_UNSUPPORTED_VERSION,
  HTTP_STATUS_CODES,
  UNDER_MAINTENANCE
} from "./constants";
import { IApiClient } from "@network/interfaces";
import {
  getAppName,
  getAppVersion,
  getDevicePlatform
} from "@utils/DeviceInfoUtils";
import {
  IMaintenanceInfo,
  updateAppUpgradeFlag,
  updateServerMaintenanceFlag
} from "@redux/root/actions";
import { StoreProviderService } from "@services/StoreProviderService";
import { authReducer } from "@redux/auth/reducers";

export const addAuthorizationRequestInterceptor = (
  axiosInstance: AxiosInstance,
  apiClient: IApiClient
): AxiosInstance => {
  axiosInstance.interceptors.request.use(
    async config => {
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
      // const accessToken = authHelper?.getAccessToken();
      const accessToken =
        "eyJhbGciOiJSUzI1NiIsImtpZCI6IjczNzVhZmY3MGRmZTNjMzNlOTBjYTM2OWUzYTBlZjQxMzE3MmZkODIiLCJ0eXAiOiJKV1QifQ.eyJpc3MiOiJodHRwczovL3NlY3VyZXRva2VuLmdvb2dsZS5jb20vY29tcHgtbXZwIiwiYXVkIjoiY29tcHgtbXZwIiwiYXV0aF90aW1lIjoxNjAwMTE5MTIzLCJ1c2VyX2lkIjoiREFoVFZoNVJnS2ZCNkRLTTVuRlV0UGx3enRIMiIsInN1YiI6IkRBaFRWaDVSZ0tmQjZES001bkZVdFBsd3p0SDIiLCJpYXQiOjE2MDAxMTkxMjMsImV4cCI6MTYwMDEyMjcyMywiZW1haWwiOiJtYW5hczAwMUBlbWFpbC5jb20iLCJlbWFpbF92ZXJpZmllZCI6ZmFsc2UsImZpcmViYXNlIjp7ImlkZW50aXRpZXMiOnsiZW1haWwiOlsibWFuYXMwMDFAZW1haWwuY29tIl19LCJzaWduX2luX3Byb3ZpZGVyIjoicGFzc3dvcmQifX0.V2esKsEX3INiRLuciWt-t4nCbljBtBBAu9leQmO0ArnKe-ai9rerllGUVdlUeSJdWpIMddBje2rXznIlG1jD0OzsGKqnLShftWbtWsv1NoPFzbtYdw39W7dreGye8gQCeytINBNOf6CsUaD-1DgzMpvStwIaGgh-AoHzrT0nkCZXkBlQj-BF3VzAxRwviZZOuV5StHeQra1TD6hDNKxQOStzGd3zNXZvLq9LqA0ieOy5FAYA45tJcUltCGYDZ7J-WDYaB2-024NpCffqIkB9wr_c8rVos4Wp77uPcacEPB6rCwNXIRCsaYs9BeR8yTNtgKGtbf_UCYWJcJalmTHk9Q";
      if (!!accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
      }

      // below headers are added to identify app update.
      config.headers = {
        ...config.headers
        // appName: getAppName(),
        // platform: getDevicePlatform(),
        // appVersion: getAppVersion(),
      };

      // console.log("Config is - ", config);
      return config;
    },
    error => {
      return Promise.reject(error);
    }
  );
  return axiosInstance;
};

export const addExpiredAuthorizationTokenResponseInterceptor = (
  axiosInstance: AxiosInstance,
  apiClient: IApiClient
): AxiosInstance => {
  axiosInstance.interceptors.response.use(
    (response: AxiosResponse) => {
      return Promise.resolve(response);
    },
    async (error: any) => {
      const originalRequest = error.config;
      const authHelper = apiClient.getAuthHelper();
      if (
        isAuthorizationTokenExpiredError(error) &&
        !originalRequest._retry &&
        authHelper
      ) {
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
    }
  );
  return axiosInstance;
};

const isAuthorizationTokenExpiredError = (error: any): boolean => {
  if (
    error.response &&
    error.response.data &&
    HTTP_STATUS_CODES.Unauthorized === error.response.status &&
    AUTH_TOKEN_EXPIRED_MESSAGE === error.response.data.data.message
  ) {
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
          description: errorData.description
        };
        StoreProviderService.getStore().dispatch(
          updateServerMaintenanceFlag(maintenance)
        );
        break;
      default: // do nothing
    }
  }
};
