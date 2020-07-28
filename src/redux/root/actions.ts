const actionTypePrefix = 'ROOT/';

export interface IUpdateFlag {
  type: string;
  payload: boolean;
}

export interface IMaintenanceInfo {
  showServerMaintenanceInfo: boolean;
  message?: string;
  description?: string;
}

export interface IUpdateMaintenance {
  type: string;
  payload: IMaintenanceInfo;
}

export const rootActionType = {
  FETCH_APP_DATA: `${actionTypePrefix}FETCH_APP_DATA`,
  FETCH_APP_DATA_SUCCESS: `${actionTypePrefix}FETCH_APP_DATASUCCESS`,
  FETCH_APP_DATA_FAILURE: `${actionTypePrefix}FETCH_APP_DATA_FAILURE`,

  UPDATE_APP_UPGRADE_FLAG: `${actionTypePrefix}UPDATE_APP_UPGRADE_FLAG`,
  UPDATE_SERVER_MAINTENANCE_FLAG: `${actionTypePrefix}UPDATE_SERVER_MAINTENANCE_FLAG`,

  // UPDATE_REFRESH_HOME_FLAG: `${actionTypePrefix}UPDATE_REFRESH_HOME_FLAG`,
  // HOME_CONTAINER_REFRESHED: `${actionTypePrefix}HOME_CONTAINER_REFRESHED`,
  
  // UPDATE_REFRESH_SEARCH_FLAG: `${actionTypePrefix}UPDATE_REFRESH_SEARCH_FLAG`,
  // SEARCH_CONTAINER_REFRESHED: `${actionTypePrefix}SEARCH_CONTAINER_REFRESHED`,


  // UPDATE_REFRESH_ACTIVITIES_FLAG: `${actionTypePrefix}UPDATE_REFRESH_ACTIVITIES_FLAG`,
  // ACTIVITIES_CONTAINER_REFRESHED: `${actionTypePrefix}ACTIVITIES_CONTAINER_REFRESHED`,

  // UPDATE_REFRESH_PROFILE_FLAG: `${actionTypePrefix}UPDATE_REFRESH_PROFILE_FLAG`,
  // PROFILE_CONTAINER_REFRESHED: `${actionTypePrefix}PROFILE_CONTAINER_REFRESHED`,
};



export const fetchAppData = (userId: number): {type: string, payload: number} => {
  return {
    type: rootActionType.FETCH_APP_DATA,
    payload: userId,
  };
};

export const fetchAppDataSuccess = (isSuccess: boolean): {type: string, payload: boolean} => {
  return {
    type: rootActionType.FETCH_APP_DATA_SUCCESS,
    payload: isSuccess,
  };
};

export const fetchAppDataFailure = (error: string): {type: string, payload: string} => {
  return {
    type: rootActionType.FETCH_APP_DATA_FAILURE,
    payload: error,
  };
};


export const updateAppUpgradeFlag = (showAppUpdateInfo: boolean): IUpdateFlag => {
  return {
    type: rootActionType.UPDATE_APP_UPGRADE_FLAG,
    payload: showAppUpdateInfo,
  };
};

export const updateServerMaintenanceFlag = (serverMaintenanceInfo: IMaintenanceInfo): IUpdateMaintenance => {
  return {
    type: rootActionType.UPDATE_SERVER_MAINTENANCE_FLAG,
    payload: serverMaintenanceInfo,
  };
};


// export const updateRefreshHomeFlag = (refreshHome: boolean): IUpdateFlag => {
//   return {
//     type: rootActionType.UPDATE_REFRESH_HOME_FLAG,
//     payload: refreshHome,
//   };
// };

// export const homeContainerRefreshed = (): { type: string } => {
//   return {
//     type: rootActionType.HOME_CONTAINER_REFRESHED,
//   };
// };


// export const updateRefreshSearchFlag = (refreshSearch: boolean): IUpdateFlag => {
//   return {
//     type: rootActionType.UPDATE_REFRESH_SEARCH_FLAG,
//     payload: refreshSearch,
//   };
// };

// export const searchContainerRefreshed = (): { type: string } => {
//   return {
//     type: rootActionType.SEARCH_CONTAINER_REFRESHED,
//   };
// };


// export const updateRefreshActivitiesFlag = (refreshActivities: boolean): IUpdateFlag => {
//   return {
//     type: rootActionType.UPDATE_REFRESH_ACTIVITIES_FLAG,
//     payload: refreshActivities,
//   };
// };

// export const activitiesContainerRefreshed = (): { type: string } => {
//   return {
//     type: rootActionType.ACTIVITIES_CONTAINER_REFRESHED,
//   };
// };


// export const updateRefreshProfileFlag = (refreshProfile: boolean): IUpdateFlag => {
//   return {
//     type: rootActionType.UPDATE_REFRESH_PROFILE_FLAG,
//     payload: refreshProfile,
//   };
// };

// export const profileContainerRefreshed = (): { type: string } => {
//   return {
//     type: rootActionType.PROFILE_CONTAINER_REFRESHED,
//   };
// };











