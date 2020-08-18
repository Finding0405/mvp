import React from "react";
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
  Text,
  Modal,
  Alert,
} from "react-native";
import { connect } from "react-redux";

import { PrimaryButton, GoogleLoginButton } from "@components/buttons";
import { ModalHeader } from "@components/headers";
import { colors, viewport } from "@styles/theme";
import { MobileNumberInput, OTPTextInput } from "@components/textInputs";
import { Input1Gray, H2Black } from "@components/texts";
import auth, { FirebaseAuthTypes } from "@react-native-firebase/auth";
import { validateMobileNumber } from "@utils/validations";
import { TouchableOpacity } from "react-native-gesture-handler";
import { CommonImage } from "@components/images";
import { googleLogo } from "@assets/images";
import { TextBreakSeperator } from "@components/separator";
import OTPInputView from "@twotalltotems/react-native-otp-input";
import { GoogleSignin } from "@react-native-community/google-signin";
import { signInSuccess, signInFailure } from "@redux/auth/actions";
import {
  ISignInSuccessPayload,
  ISignInFailurePayload,
} from "@redux/auth/interfaces";
import { getAuthErrorSelector } from "@redux/auth/selectors";

interface IProps {
  isModalVisible: boolean;
  onCloseModalButtonPressed: () => void;
  authError: string;
  signInFailure: (payload: ISignInFailurePayload) => void;
}
interface IState {
  headerTitle: string;
  error: string | boolean;
  mobileNumber: {
    isVisible: boolean;
    value: string;
    error: string;
  };
  otp: {
    isVisible: boolean;
    value: string;
    error: string;
    canVerifyOTP: boolean;
  };
  googleLogin: {
    isVisible: boolean;
  };
  loading: {
    sendOTP: boolean;
    verifyOTP: boolean;
  };
  isLeftHeaderIconVisible: boolean;
  isSeperatorVisible: boolean;
}

export const mapStateToProps = (state: any) => {
  return {
    authError: getAuthErrorSelector(state),
  };
};

export const mapDispatchToProps = (dispatch: any) => {
  return {
    // signInSuccess: (payload: ISignInSuccessPayload) => dispatch(signInSuccess(payload)),
    signInFailure: (payload: ISignInFailurePayload) =>
      dispatch(signInFailure(payload)),
  };
};
const headerTitles = {
  getStart: "Get Started With Us",
  verifyOtp: "Please enter OTP",
};

export class GetStartedModal extends React.Component<IProps, IState> {
  public _mobileNumber = React.createRef<MobileNumberInput>();
  public _otp = React.createRef<OTPInputView>();

  public state = {
    headerTitle: headerTitles.getStart,
    error: "",
    loading: {
      sendOTP: false,
      verifyOTP: false,
    },
    mobileNumber: {
      isVisible: true,
      value: "",
      error: "",
    },
    otp: {
      isVisible: false,
      value: "",
      error: "",
      canVerifyOTP: false,
    },
    googleLogin: {
      isVisible: true,
    },
    isLeftHeaderIconVisible: false,
    isSeperatorVisible: true,
  };

  private verify: FirebaseAuthTypes.PhoneAuthSnapshot | undefined;

  public render() {
    const { isModalVisible, onCloseModalButtonPressed } = this.props;
    const { isLeftHeaderIconVisible, headerTitle } = this.state;

    return (
      <Modal
        animationType="slide"
        transparent={true}
        visible={isModalVisible}
        onShow={() => console.log("Modal Visible")}
        onDismiss={() => console.log("Modal Dismissed")}
        onRequestClose={() => console.log("Modal has been closed.")}
      >
        <ScrollView
          contentContainerStyle={styles.container}
          scrollEnabled={false}
          keyboardShouldPersistTaps={"handled"}
          keyboardDismissMode={"interactive"}
        >
          <ModalHeader
            headerCenterTitle={headerTitle}
            leftComponent={isLeftHeaderIconVisible ? undefined : <View />}
            onLeftIconPressed={this.onLeftIconButtonPressed}
            onRightIconPressed={() => onCloseModalButtonPressed()}
          />
          {this.renderMobileInput()}

          {this.renderOTPInput()}
          {this.renderSeparator()}
          {this.renderGoogleLoginButton()}

          {this.renderTermsNConditions()}
        </ScrollView>
      </Modal>
    );
  }

  private onLeftIconButtonPressed = () => {
    this.resetState();
  };

  private resetState = () => {
    this.setState((state) => ({
      headerTitle: headerTitles.getStart,
      isLeftHeaderIconVisible: false,
      isSeperatorVisible: true,
      mobileNumber: {
        ...state.mobileNumber,
        isVisible: true,
      },
      otp: {
        ...state.otp,
        isVisible: false,
      },
      googleLogin: {
        ...state.googleLogin,
        isVisible: true,
      },
    }));
  };

  private renderMobileInput = () => {
    const { mobileNumber } = this.state;
    const { value: valueMobileNumber, error, isVisible } = mobileNumber;

    if (!isVisible) return null;

    return (
      <View>
        <MobileNumberInput
          ref={this._mobileNumber}
          getFinalMobileNumber={(mobileNumber) => {
            console.log("mobileNumber ", mobileNumber);
            this.setState((state) => ({
              mobileNumber: {
                ...state.mobileNumber,
                value: mobileNumber,
              },
            }));
          }}
        />
        <PrimaryButton title={"Start"} onPress={this.sendOTPForLinking} />
      </View>
    );
  };

  private renderOTPInput = () => {
    const { otp, mobileNumber } = this.state;
    const { isVisible, value, error, canVerifyOTP } = otp;
    const { value: mobile } = mobileNumber;

    if (!isVisible) return null;
    return (
      <View>
        <H2Black>{`Your code was sent to ${mobile}`}</H2Black>
        <OTPTextInput
          pinCount={6}
          onCodeChange={(code) =>
            this.setState((state) => ({
              otp: {
                ...state.otp,
                value: code,
                canVerifyOTP: code.length == 6,
              },
            }))
          }
          onCodeFilled={() =>
            this.setState((state) => ({
              otp: {
                ...state.otp,
                canVerifyOTP: true,
              },
            }))
          }
        />
        <PrimaryButton
          title={"Confirm OTP"}
          disabled={!canVerifyOTP}
          onPress={this.manuallyVerifyOTP}
        />
      </View>
    );
  };

  private renderSeparator = () => {
    const { isSeperatorVisible } = this.state;

    if (!isSeperatorVisible) return null;

    return <TextBreakSeperator />;
  };

  private renderGoogleLoginButton = () => {
    const { googleLogin } = this.state;
    const { isVisible } = googleLogin;

    if (!isVisible) return null;

    return <GoogleLoginButton onPressed={this.signInUsingGoogle} />;
  };

  private renderTermsNConditions = () => {
    return (
      <Input1Gray style={styles.termsNConditionContainer}>
        <Input1Gray>By continuing, you agree to Rize’s </Input1Gray>
        <Input1Gray
          onPress={() => {}}
          style={{ textDecorationLine: "underline" }}
        >
          Terms of Service{" "}
        </Input1Gray>
        <Input1Gray>and confirm that you have read Rize’s </Input1Gray>
        <Input1Gray
          onPress={() => {}}
          style={{ textDecorationLine: "underline" }}
        >
          Privacy Policy.
        </Input1Gray>
      </Input1Gray>
    );
  };

  private sendOTPForLinking = async () => {
    const { mobileNumber } = this.state;
    const { value } = mobileNumber;
    const mobile = !!this._mobileNumber.current
      ? this._mobileNumber.current.getMobileNunmberWithCountryCode()
      : value;

    const mobileNumbererror = validateMobileNumber(mobile);

    if (mobileNumbererror !== "") {
      this.setState((state) => ({
        mobileNumber: {
          ...state.mobileNumber,
          error: mobileNumbererror,
        },
      }));
      return;
    }

    try {
      // To verify phone number for linking
      this.verify = await auth()
        .verifyPhoneNumber(mobile)
        .on("state_changed", (phoneAuthSnapshot) => {
          console.log(
            "In state_change in verify Phone number",
            phoneAuthSnapshot
          );

          switch (phoneAuthSnapshot.state) {
            case auth.PhoneAuthState.CODE_SENT:
              this.onOtpCodeSent(phoneAuthSnapshot);
              break;

            case auth.PhoneAuthState.AUTO_VERIFIED:
              this.onOtpCodeAutoVerified(phoneAuthSnapshot);
              break;

            case auth.PhoneAuthState.AUTO_VERIFY_TIMEOUT:
              this.onOTPCodeAutoVerificationTimeout(phoneAuthSnapshot);
              break;

            case auth.PhoneAuthState.ERROR:
              console.log(phoneAuthSnapshot.error);

              // Alert or Toast Message to be shown here

              // this.setState({
              //   error:
              //     !!phoneAuthSnapshot.error && phoneAuthSnapshot.error.message,
              // });
              return null;
              break;
          }
        });
    } catch (error) {
      console.log("verify phonenumber error is ", error);
    }
  };

  private onOtpCodeSent = (
    phoneAuthSnapshot: FirebaseAuthTypes.PhoneAuthSnapshot
  ) => {
    // make OTP field visible so that user can enter OTP.
    //With the manually entered OTP, create PhoneAuthProvider credentials to further signin or link the mobile number to the current user.

    this.setState((state) => ({
      headerTitle: headerTitles.verifyOtp,
      mobileNumber: {
        ...state.mobileNumber,
        isVisible: false,
      },
      otp: {
        ...state.otp,
        isVisible: true,
      },
      isLeftHeaderIconVisible: true,
      isSeperatorVisible: false,
      googleLogin: {
        ...state.googleLogin,
        isVisible: false,
      },
    }));

    return phoneAuthSnapshot;
  };

  private onOTPCodeAutoVerificationTimeout = (
    phoneAuthSnapshot: FirebaseAuthTypes.PhoneAuthSnapshot
  ) => {
    this.resetState();

    // Alert or Toast Message to be shown here

    return phoneAuthSnapshot;
  };

  private onOtpCodeAutoVerified = (
    phoneAuthSnapshot: FirebaseAuthTypes.PhoneAuthSnapshot
  ) => {
    try {
      let code = phoneAuthSnapshot.code;
      let verificationId = phoneAuthSnapshot.verificationId;

      let credential = auth.PhoneAuthProvider.credential(
        verificationId,
        //@ts-ignore
        code
      );

      auth().signInWithCredential(credential);
    } catch (error) {
      console.log("Automatic otp verification sign-in error ", error);
      this.handleSignInFailure(error.message);
    }

    return phoneAuthSnapshot;
  };

  private manuallyVerifyOTP = () => {
    try {
      const { otp } = this.state;
      const { value: otpCode } = otp;

      if (!!this.verify) {
        let credential = auth.PhoneAuthProvider.credential(
          this.verify.verificationId,
          otpCode
        );
        auth().signInWithCredential(credential);
      }
    } catch (error) {
      console.log("Manual otp verification sign-in error ", error);
      this.handleSignInFailure(error.message);
    }
  };

  private signInUsingGoogle = async () => {
    try {
      const { idToken } = await GoogleSignin.signIn();
      const googleCredential = auth.GoogleAuthProvider.credential(idToken);
      auth().signInWithCredential(googleCredential);
    } catch (error) {
      console.log("Google sign-in error is ", error);
      this.handleSignInFailure(error.message);
    }
  };

  private handleSignInFailure = (error: string) => {
    const { signInFailure } = this.props;
    const payload = {
      authError: error,
    };
    signInFailure(payload);
  };
}

export default connect(mapStateToProps, mapDispatchToProps)(GetStartedModal);

const styles = StyleSheet.create({
  container: {
    display: "flex",
    flex: 1,
    alignItems: "center",
    top: viewport.height * 0.33,
    backgroundColor: colors.ngray.backgroundGray,
  },
  termsNConditionContainer: {
    marginTop: 20,
    display: "flex",
    flexDirection: "row",
    flexWrap: "wrap",
    marginLeft: 16,
    marginRight: 16,
  },
});
