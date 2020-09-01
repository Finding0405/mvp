import DeviceInfo from 'react-native-device-info';
import { Platform } from 'react-native';
// import { IDeviceInfoModel } from '@models/User';
export interface IDeviceInfoModel {
  deviceType: string;
  appVersion: string;
  timezone: string;
  bundleId: string;
  buildId: string;
  userAgent: string;
  deviceId: string;
  deviceName: string;
  systemVersion: string;
  platform: string;
  appBuildNumber: string;
  manufacturer: string;
  systemName: string;
  brand: string;
  fontScale: number;
  uniqueId: string;
  landscape: boolean;
  deviceLocale: string;
}


import * as RNLocalize from "react-native-localize";

export const getTimeZone = (): string => {
  return RNLocalize.getTimeZone();
};

export const getAppVersion = (): string => {
  return DeviceInfo.getVersion();
};

export const getBuildNumber = (): string => {
  return DeviceInfo.getBuildNumber();
};

export const getDevicePlatform = (): string => {
  return Platform.OS;
};

export const getAppName = (): string => {
  return DeviceInfo.getApplicationName();
};

export const getBuildId = (): string => {
  if(__DEV__) {
    //@ts-ignore
    return DeviceInfo.getBuildId();
  }
  else
  return DeviceInfo.getBuildIdSync();

};

export const getBrand = (): string => {
  return DeviceInfo.getBrand();
};

export const getBundleId = (): string => {
  return DeviceInfo.getBundleId();
};

export const getDeviceId = (): string => {
  return DeviceInfo.getDeviceId();
};

export const getDeviceType = (): string => {
  return DeviceInfo.getDeviceType();
};

export const getDeviceName = (): string => {
  if(__DEV__) {
    //@ts-ignore
    return DeviceInfo.getDeviceName();
  }
else
  return DeviceInfo.getDeviceNameSync();
};

export const getManufacturer = (): string => {
  if(__DEV__) {
    //@ts-ignore
    return DeviceInfo.getManufacturer();
  }
  else
  return DeviceInfo.getManufacturerSync();
};

export const getSystemName = (): string => {
  return DeviceInfo.getSystemName();
};

export const getSystemVersion = (): string => {
  return DeviceInfo.getSystemVersion();
};

export const getUniqueId = (): string => {
  return DeviceInfo.getUniqueId();
};

export const getUserAgent = (): any => {
  if(__DEV__) {    
    return DeviceInfo.getUserAgent();       
  }
  else
    return DeviceInfo.getUserAgentSync();
};

export const isLandscape = (): boolean => {
  if(__DEV__) {
    //@ts-ignore
    return DeviceInfo.isLandscape();
  }
  else  
    return DeviceInfo.isLandscapeSync();
};

export const getFontScale = (): number => {
  if(__DEV__) {
    //@ts-ignore
    return DeviceInfo.getFontScale();
  }
  else  
    return DeviceInfo.getFontScaleSync();
};

export const getDeviceLocale = (): any => {
  return RNLocalize.getLocales()[0].languageTag;
};

//@ts-ignore
export const getUserDeviceInfo = async (): IDeviceInfoModel => {
  return {
      timezone: getTimeZone(),
      appVersion: getAppVersion(),
      platform: getDevicePlatform(),
      appBuildNumber: getBuildNumber(),
      buildId: await getBuildId(),
      brand: getBrand(),
      bundleId: getBundleId(),
      deviceId: getDeviceId(),
      deviceType: getDeviceType(),
      deviceName: await getDeviceName(),
      manufacturer: await getManufacturer(),
      systemName: getSystemName(),
      systemVersion: getSystemVersion(),
      uniqueId: getUniqueId(),
      userAgent: await getUserAgent(),
      landscape: await isLandscape(),
      fontScale: await getFontScale(),
      deviceLocale: getDeviceLocale(),
    };
}
