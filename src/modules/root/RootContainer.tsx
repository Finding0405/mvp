import React, { Component } from 'react';
import { connect } from 'react-redux';
import { BackHandler, Linking, Platform, AppState, Text } from 'react-native';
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
import GetStartedWithRIZEModal from '@modals/GetStartedWithRIZEModal';
import { ISignInSuccessPayload, ISignInFailurePayload } from '@redux/auth/interfaces';
import { signInSuccess, signInFailure } from '@redux/auth/actions';
import { getIsUserSignedInSelector, getAuthErrorSelector } from '@redux/auth/selectors';
import { AuthMode } from '@redux/auth/reducers';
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
  isUserSignedIn: boolean;
  authError: string;
  signInSuccess: (payload: ISignInSuccessPayload) => void;
  signInFailure: (payload: ISignInFailurePayload) => void;
}

interface IState {
  // netStatus: boolean;
  // appState: string;
  isGetStartedModalVisible: boolean;
  initializingAuth: boolean;
  user: any | null,
}

export const mapStateToProps = (state: any) => {
  return {
    // showAppUpdateInfo: isShowAppUpgradeInfo(state),
    // maintenanceInfo: state.root.maintenanceInfo,
    // isAppDataLoading: getAppDataLoading(state),
    // userProfile: getUserProfile(state),
    isUserSignedIn: getIsUserSignedInSelector(state),
    authError: getAuthErrorSelector(state),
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
    signInSuccess: (payload: ISignInSuccessPayload) => dispatch(signInSuccess(payload)),
    signInFailure: (payload: ISignInFailurePayload) => dispatch(signInFailure(payload)),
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
    isGetStartedModalVisible: false,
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

    const { isUserSignedIn } = this.props;

    console.log("Root Container ", this.props, this.state);
    if(initializingAuth) {
      return <LoadingStateComponent /> ;
    }

    return (
      <React.Fragment>
        {/* <Text>abcdef</Text> */}
        {/* <GetStartedWithRIZEModal  isModalVisible={this.state.isGetStartedModalVisible} 
                                  onCloseModalButtonPressed={this.closeGetStartedModal}
                                  /> */}
        <Navigation isUserSignedIn={isUserSignedIn}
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
        "398189476333-f5n7vtb450vc70cnfgld5um95l32d4na.apps.googleusercontent.com",
        offlineAccess: true
    });
  }

  public componentWillUnmount() {
    this.fireBaseAuthSubscription();

  }

  private onAuthStateChanged = async (user: any | null) => {
    console.log("In onAuthStateChanged ", user);
    const { signInSuccess, signInFailure } = this.props;

      if(!!user) {
        //  const idToken =  auth().currentUser?.getIdToken();
        const idTokenResult = await auth().currentUser?.getIdTokenResult();
        console.log( "idTokenResult ", idTokenResult);
        let signInMode = AuthMode.None;

        if(idTokenResult?.signInProvider === 'google.com')
          signInMode = AuthMode.Google;
        else if(idTokenResult?.signInProvider === 'phone')
          signInMode = AuthMode.Phone;

        const payload = {      
          authToken: {
            token: idTokenResult?.token,
            expireAt: idTokenResult?.expirationTime,
          },
          signInMode: signInMode,
        }
        signInSuccess(payload);
      }
      else {
        const payload = {
          authError: 'Sign Failed'
        }
        signInFailure(payload);
      }

      this.setState({
        user,
        initializingAuth: false,
      });
        
  }

  private closeGetStartedModal = () => {
    // need a action prop
    // this.props.closeGetStartedModal

  }

}

export default connect(mapStateToProps, mapDispatchToProps)(RootContainer);
