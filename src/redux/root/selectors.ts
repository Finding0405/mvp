export const isShowAppUpgradeInfo = (state: any): boolean => {
  if ( state.root === undefined || state.root.showAppUpdateInfo === undefined ) {
    return false;
  }
  return state.root.showAppUpdateInfo;
};

export const isRefreshHome = (state: any): boolean => {
  if ( state.root === undefined || state.root.ptr === undefined
    || state.root.ptr.status === undefined || state.root.ptr.status.isRefreshHome === undefined ) {
    return false;
  }
  return state.root.ptr.status.isRefreshHome;
};

export const isRefreshContent = (state: any): boolean => {
  if ( state.root === undefined || state.root.ptr === undefined
    || state.root.ptr.status === undefined || state.root.ptr.status.isRefreshContent === undefined ) {
    return false;
  }
  return state.root.ptr.status.isRefreshContent;
};

export const isRefreshConnectsSelector = (state: any): boolean => {
  if ( state.root === undefined || state.root.ptr === undefined
    || state.root.ptr.status === undefined || state.root.ptr.status.isRefreshConnects === undefined) {
    return false;
  }
  return state.root.ptr.status.isRefreshConnects;
};

export const getAppDataLoading = (state: any): boolean => {
  if ( state.root === undefined
    || state.root.appData === undefined || state.root.appData.isAppDataLoading === undefined) {
    return false;
  }
  return state.root.appData.isAppDataLoading;
};

export const getAppDataError = (state: any): string => {
  if ( state.root === undefined
    || state.root.appData === undefined || state.root.appData.errorMessage === undefined) {
    return '';
  }
  return state.root.appData.errorMessage;
};

