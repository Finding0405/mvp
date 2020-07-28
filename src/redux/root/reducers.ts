import { IMaintenanceInfo, rootActionType } from '@redux/root/actions';
import { Ptr } from '@constants/config';

interface IPtr {
  status: {
    isRefreshHome: boolean;
    isRefreshSearch: boolean;
    isRefreshActivities: boolean;
    isRefreshProfile: boolean;
  };
  count: {
    refreshHomeCount: number,
    refreshSearchCount: number,
    refreshActivitiesCount: number,
    refreshProfileCount: number,
  };
}

export interface IRootReducerState {
  showAppUpdateInfo: boolean;
  maintenanceInfo: IMaintenanceInfo;
  // ptr: IPtr;
  appData: {
    isAppDataLoading: boolean;
    errorMessage: string;
  };

}

const initialState = {
  showAppUpdateInfo: false,
  maintenanceInfo: {
    showServerMaintenanceInfo: false,
  },
  // ptr: {
  //   status: {
  //     isRefreshHome: false,
  //     isRefreshContent: false,
  //     isRefreshConnects: false,
  //     isRefreshForum: false,
  //   },
  //   count: {
  //     refreshHomeCount: 0,
  //     refreshContentCount: 0,
  //     refreshConnectsCount: 0,
  //     refreshForumCount: 0,
  //   },
  // },
  appData: {
    isAppDataLoading: false,
    errorMessage: '',
  },
};

export const rootReducer = (state: IRootReducerState = initialState, action
  : { type: string, payload: any }) => {
  switch (action.type) {

    case rootActionType.UPDATE_APP_UPGRADE_FLAG:
      return {
        ...state,
        showAppUpdateInfo: action.payload,
      };
    case rootActionType.UPDATE_SERVER_MAINTENANCE_FLAG:
      return {
        ...state,
        maintenanceInfo: {
          ...action.payload,
        },
      };

    
    case rootActionType.FETCH_APP_DATA:
      return {
        ...state,
        appData: {
          isAppDataLoading: true,
          errorMessage: '',
        },
      };
    case rootActionType.FETCH_APP_DATA_SUCCESS:
      return {
        ...state,
          appData: {
            isAppDataLoading: false,
            errorMessage: '',
          },
      };
    case rootActionType.FETCH_APP_DATA_FAILURE:
      return {
        ...state,
          appData: {
            isAppDataLoading: false,
            errorMessage: action.payload,
          },
      };
  

    // case rootActionType.UPDATE_REFRESH_HOME_FLAG:
    //   return {
    //     ...state,
    //     ptr: {
    //       ...state.ptr,
    //       status: {
    //         ...state.ptr.status,
    //         isRefreshHome: action.payload,
    //       },
    //     },
    //   };
    // case rootActionType.HOME_CONTAINER_REFRESHED:
    //   return updateRefreshState(state, 'refreshHomeCount', 'isRefreshHome', Ptr.TOTAL_HOME_CONTAINERS);


    // case rootActionType.UPDATE_REFRESH_SEARCH_FLAG:
    //   return {
    //     ...state,
    //     ptr: {
    //       ...state.ptr,
    //       status: {
    //         ...state.ptr.status,
    //         isRefreshSearch: action.payload,
    //       },
    //     },
    //   };
    // case rootActionType.SEARCH_CONTAINER_REFRESHED:
    //   return updateRefreshState(state, 'refreshSearchCount', 'isRefreshSearch', Ptr.TOTAL_SEARCH_CONTAINERS);
 
 
    // case rootActionType.UPDATE_REFRESH_ACTIVITIES_FLAG:
    //   return {
    //     ...state,
    //     ptr: {
    //       ...state.ptr,
    //       status: {
    //         ...state.ptr.status,
    //         isRefreshActivities: action.payload,
    //       },
    //     },
    //   };
    // case rootActionType.ACTIVITIES_CONTAINER_REFRESHED:
    //   return updateRefreshState(state, 'refreshActivitiesCount', 'isRefreshActivities', Ptr.TOTAL_ACTIVITIES_CONTAINERS);
  

    // case rootActionType.UPDATE_REFRESH_PROFILE_FLAG:
    //   return {
    //     ...state,
    //     ptr: {
    //       ...state.ptr,
    //       status: {
    //         ...state.ptr.status,
    //         isRefreshProfile: action.payload,
    //       },
    //     },
    //   };
    // case rootActionType.PROFILE_CONTAINER_REFRESHED:
    //   return updateRefreshState(state, 'refreshProfileCount', 'isRefreshProfile', Ptr.TOTAL_PROFILE_CONTAINERS);

    default:
      return state;
  }
};

// const updateRefreshState = (state: any, countOf: string, refreshStatusOf: string, totalCount: number) => {
//   const count = state.ptr.count [countOf] + 1;
//   // if PTR is not in progress do not take any action
//   if ( !state.ptr.status[refreshStatusOf] ) {
//     return state;
//   }
//   return {
//     ...state,
//     ptr: {
//       ...state.ptr,
//       count: {
//         ...state.ptr.count,
//         [countOf]: count === totalCount ? 0 : count,
//       },
//       status: {
//         ...state.ptr.status,
//         [refreshStatusOf]: count !== totalCount,
//       },
//     },
//   };
// };

export default rootReducer;
