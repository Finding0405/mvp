import React from "react";
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
  Text,
} from "react-native";
import { connect } from "react-redux";
import { colors } from "@styles/theme";
import auth, { FirebaseAuthTypes, firebase } from "@react-native-firebase/auth";
import { GoogleSignin } from "@react-native-community/google-signin";
import { PrimaryButton } from "@components/buttons";
import { MobileNumberInput, PrimaryTextInput } from "@components/textInputs";
import GetStartedWithRIZEModal from "@modals/GetStartedWithRIZEModal";

interface IProps {}
interface IState {
  mobileNumber: string;
  otp: string;
  isModalVisible: boolean,
}

export const mapStateToProps = (state: any) => {
  return {};
};

export const mapDispatchToProps = (dispatch: any) => {
  return {};
};

export class GetStartedScreen extends React.Component<IProps, IState> {

  private confirmation: FirebaseAuthTypes.ConfirmationResult = {} as FirebaseAuthTypes.ConfirmationResult;


  state = {
    mobileNumber: '',
    otp: '',
    isModalVisible: false,
  };
  
  verify: FirebaseAuthTypes.PhoneAuthSnapshot | undefined;

  public componentDidMount() {

  }

  public render() {
    console.log("This state ", this.state);

    return (
    <>
      <GetStartedWithRIZEModal  isModalVisible={this.state.isModalVisible} 
                                  onCloseModalButtonPressed={this.closeModal}/>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        
        <View>
          <Text>Get Started Screen</Text>
{/* 
          <MobileNumberInput onChangeText={value=>this.setState({
                                mobileNumber: value
                              })}
                              value={this.state.mobileNumber}
                              /> */}


          <PrimaryButton
            title={"Send OTP"}
            onPress={async () => {
             // this.signInUsingPhoneNumber()
              this.sendOTPForLinking()
            
            }}
          />

          {/* <PrimaryTextInput onChangeText={value=>this.setState({
                                otp: value
                              })}
                              value={this.state.otp}
                              placeholder={'Enter OTP'}
                              /> */}

          <PrimaryButton
            title={"Verify OTP"}
            onPress={async () => {
              this.verifyOTPAndLinkingPhoneNumber();
            }}
          />


          <PrimaryButton
            title={"Google Login"}
            onPress={async () => {

              try {
              // this.signInUsingGoogleAuth();
              // this.linkingGoogleAccount();
              this.linkingEmailId();

              } catch (error) {
                console.log("Sign in error is ", error);
              }
              

            }}
          />

          <PrimaryButton
            title={"Logout"}
            onPress={async () => {

              try {
                auth().signOut();
              } catch (error) {
                console.log("Sign out error is ", error);
              }
                
            }}
          />

        <PrimaryButton  title={"Show Modal"}
                        onPress={() => {
                          this.setState({
                            isModalVisible: true,
                          });
                            
                        }}
                      />
        </View>
      </ScrollView>
      </>
    );
  }

  private closeModal = () => {
    this.setState({
      isModalVisible: false,
    })
  }


  private signInUsingPhoneNumber = async () => {

    try {
      this.confirmation = await auth().signInWithPhoneNumber(this.state.mobileNumber);
      console.log("this.confirmation", this.confirmation);
    } catch (error) {
      console.log("Sign in error is ", error);
    }
  }

  private sendOTPForLinking = async () => {
    try {
      // To verify phone number for linking

      this.verify =  await auth().verifyPhoneNumber(this.state.mobileNumber)
                                .on("state_changed", phoneAuthSnapshot => {
                                  console.log("In state_change in verify Phone number", phoneAuthSnapshot);
                                  switch (phoneAuthSnapshot.state) {

                                    case auth.PhoneAuthState.AUTO_VERIFY_TIMEOUT:
                                      // resend OTP option - can rename from 'Send' to 'Resend' with a message of timeout
                                      // hide OTP field

                                    break;

                                    case auth.PhoneAuthState.AUTO_VERIFIED:

                                      // hide OTP field and complete the further sign in process or link the phone number to the current user

                                      let code = phoneAuthSnapshot.code;
                                      let verificationId= phoneAuthSnapshot.verificationId;

                                      let credential = auth.PhoneAuthProvider.credential(
                                        verificationId,
                                        //@ts-ignore
                                        code
                                      );

                                      auth().signInWithCredential(credential);
                                      return phoneAuthSnapshot;

                                      break;

                                    case auth.PhoneAuthState.CODE_SENT:

                                      // make OTP field visible so that user can enter OTP. 
                                      //With the manually entered OTP, create PhoneAuthProvider credentials to further signin or link the mobile number to the current user.

                                      return phoneAuthSnapshot;
                                      break;
                                    case auth.PhoneAuthState.ERROR:
                                      console.log(phoneAuthSnapshot.error);
                                      return null;
                                      break;
                                  }
                                });

    } catch (error) {
      console.log("verify phonenumber error is ", error);
    }
  }

  private verifyOTPAndLinkingPhoneNumber = () => {
    try {

      console.log("this.verify", this.verify);

      
      // To link the phone number to the existing user
      if(!!this.verify) {
          let credential = auth.PhoneAuthProvider.credential(
            this.verify.verificationId,//verificationId,
            this.verify.code || this.state.otp //code
          );
          auth().currentUser?.linkWithCredential(credential);
          //  auth().signInWithCredential(credential);
          // await this.confirmation.confirm(this.state.otp)
      }        
    } catch (error) {
      console.log("verificationerror is ", error);
    }
  }


  private signInUsingGoogleAuth = async () => {

    try {
      const { idToken } = await GoogleSignin.signIn();
      // Create a Google credential with the token
      const googleCredential = auth.GoogleAuthProvider.credential(
        idToken
      );

      // To Sign-in the user with the google credential
      auth().signInWithCredential(googleCredential);
    } catch (error) {
      console.log("Sign in error is ", error);
    }

  }

  private linkingGoogleAccount = async () => {

    try {
      const { idToken } = await GoogleSignin.signIn();
      // Create a Google credential with the token
      const googleCredential = auth.GoogleAuthProvider.credential(
        idToken
      );
         
      //To link the email-id account to the existing user

      //@ts-ignore
      auth().currentUser
            .linkWithCredential(googleCredential)
            .then((result: any) => console.log("linking result ", result))
            .catch((error: any) => console.log("Linking Error is ", error));

    } catch (error) {
      console.log("Linking error is ", error);
    }
  }

  private linkingEmailId = async () => {

    let emailId: string = 'girishkumargupta3@gmail.com';

    //@ts-ignore
    await auth().currentUser.verifyBeforeUpdateEmail(emailId);

    // auth().currentUser.
    //auth().currentUser?.sendEmailVerification();
   // let crdential = auth.EmailAuthProvider.credential(emailId, 'otp');


  }


}

export default connect(mapStateToProps, mapDispatchToProps)(GetStartedScreen);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundGray,
  },
});
