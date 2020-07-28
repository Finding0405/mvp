import React, { Component } from 'react';
import { connect } from 'react-redux';
import { BackHandler, Linking, Platform, AppState } from 'react-native';
import Navigation from '@navigation/index';
import NavigationService, { setTopLevelNavigator } from '@navigation/NavigationService';
import { AlertDialog } from '@components/AlertDialog';
import { viewport } from '@styles/viewport';
// import {
//   IUpdateFlag,
//   updateAppUpgradeFlag,
//   updateServerMaintenanceFlag,
//   IMaintenanceInfo,
//   IUpdateMaintenance,
// } from '@redux/root/actions';
// import { isShowAppUpgradeInfo } from '@redux/root/selectors';
// import { Maintenance } from './Maintenance';
// import { getUserProfile } from '@redux/profile/selectors';
// import { getNotificationsAlertCount, getNotificationsCount } from '@redux/notifications/actions';
// import { AuthenticationService } from '@services/AuthenticationService';
// import { setUserProperty } from '@utils/AnalyticsUtil';
// import { ProfileModel, IEcosystem } from '@models/Profile';
// import { getAppDataLoading } from '@redux/root/selectors';
// import { messages } from '@modules/root/messages';
// import { i18n } from '../../../i18next';
import { RouteNames } from '@navigation/routes';
// import { DeepLinkUtils } from '@utils/DeeplinkUtils';

interface IProps {
  // updateAppUpgradeFlag: (showAppUpdateInfo: boolean) => IUpdateFlag;
  // showAppUpdateInfo: boolean;
  // maintenanceInfo: IMaintenanceInfo;
  // updateServerMaintenanceFlag: (serverMaintenanceInfo: IMaintenanceInfo) => IUpdateMaintenance;
  // isAppDataLoading: boolean;
  // getNotificationsAlertCount: (userId: number) => void;
  // getNotificationsCount: (userId: number) => void;
  // userProfile: ProfileModel;
}

interface IState {
  // netStatus: boolean;
  // appState: string;
}

export const mapStateToProps = (state: any) => {
  return {
    // showAppUpdateInfo: isShowAppUpgradeInfo(state),
    // maintenanceInfo: state.root.maintenanceInfo,
    // isAppDataLoading: getAppDataLoading(state),
    // userProfile: getUserProfile(state),
  };
};

export const mapDispatchToProps = (dispatch: any) => {
  return {
    // updateAppUpgradeFlag: (showAppUpdateInfo: boolean) =>
    //   dispatch(updateAppUpgradeFlag(showAppUpdateInfo)),
    // updateServerMaintenanceFlag: (serverMaintenanceInfo: IMaintenanceInfo) =>
    //   dispatch(updateServerMaintenanceFlag(serverMaintenanceInfo)),
    // getNotificationsAlertCount: (userId: number) => {
    //   dispatch(getNotificationsAlertCount(userId));
    // },
    // getNotificationsCount: (userId: number) => {
    //   dispatch(getNotificationsCount(userId));
    // },
  };
};

export class RootContainer extends Component<IProps, IState> {

  protected static navigationOptions = {
    header: null,
  };

  public state: IState = {
    // netStatus: true,
    // appState: AppState.currentState,
  };
  public unsubscribe: any;
  private messageListener!: (() => void);
  private removeNotificationListener!: (() => void);
  private removeNotificationOpenedListener!: (() => void);

  constructor(props: any) {
    super(props);
    this.unsubscribe = null;
  }


  public render() {
    return (
      <React.Fragment>
        <Navigation
          ref={
            (navigatorRef) => setTopLevelNavigator(navigatorRef)
          }
        />
      </React.Fragment>
    );
  }

}

export default connect(mapStateToProps, mapDispatchToProps)(RootContainer);
