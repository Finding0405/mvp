import React, { Component } from 'react';
import { connect } from 'react-redux';
import { BackHandler, Linking, Platform, AppState } from 'react-native';
import Navigation from '@navigation/index';
import NavigationService, { setTopLevelNavigator } from '@navigation/NavigationService';
import { AlertDialog } from '@components/AlertDialog';
import { viewport } from '@styles/viewport';
import auth from '@react-native-firebase/auth';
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
import { LoadingStateComponent } from '@components/LoadingStateComponent';
import { GoogleSignin } from '@react-native-community/google-signin';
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

  initializingAuth: boolean;
  user: any | null,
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

  private fireBaseAuthSubscription: any;

  public state: IState = {
    // netStatus: true,
    // appState: AppState.currentState,

    initializingAuth: true,
    user: null,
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

    const { initializingAuth } = this.state;

    if(initializingAuth) {
      return <LoadingStateComponent /> ;
    }

    return (
      <React.Fragment>
        <Navigation
          // ref={
          //   (navigatorRef) => setTopLevelNavigator(navigatorRef)
          // }
        />
      </React.Fragment>
    );
  }


  public componentDidMount() {
    this.fireBaseAuthSubscription = auth().onAuthStateChanged(this.onAuthStateChanged);
    
    GoogleSignin.configure({
      webClientId:
        "342907240830-pa9oara2g5k2fe3jair7lntlifvcfp9t.apps.googleusercontent.com",
        offlineAccess: true
    });
  }

  public componentWillUnmount() {
    this.fireBaseAuthSubscription();

  }

  private onAuthStateChanged = (user: any | null) => {
    console.log("In onAuthStateChanged ", user);
      this.setState({
        user,
        initializingAuth: false,
      });
  }

}

export default connect(mapStateToProps, mapDispatchToProps)(RootContainer);
