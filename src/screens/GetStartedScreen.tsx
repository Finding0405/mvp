import React from "react";
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
  Text,
} from "react-native";
import { connect } from "react-redux";
import { theme } from "@styles/theme";
import auth, { FirebaseAuthTypes } from "@react-native-firebase/auth";
import { GoogleSignin } from "@react-native-community/google-signin";
import { PrimaryButton } from "@components/buttons";
import { MobileNumberInput, PrimaryTextInput } from "@components/textInputs";

interface IProps {}
interface IState {
  mobileNumber: string;
  otp: string;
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
    user: null,
    mobileNumber: '',
    otp: '',
  };

  private componentDidMount() {

   // Listner setup for phone auth verification states
    // https://github.com/invertase/react-native-firebase/issues/3058#issuecomment-570078082

    // auth()
    //   .signInAnonymously()
    //   .then(() => {
    //     console.log("User signed in anonymously");
    //   })
    //   .catch((error) => {
    //     if (error.code === "auth/operation-not-allowed") {
    //       console.log("Enable anonymous in your firebase console.");
    //     }

    //     console.error(error);
    //   });

  }

  public render() {
    console.log("This state ", this.state);

    return (
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View>
          <Text>Get Started Screen</Text>

          <MobileNumberInput onChangeText={value=>this.setState({
                                mobileNumber: value
                              })}
                              value={this.state.mobileNumber}
                              />


          <PrimaryButton
            title={"Send OTP"}
            onPress={async () => {

              try {
                this.confirmation = await auth().signInWithPhoneNumber(this.state.mobileNumber);
                console.log("this.confirmation", this.confirmation);

              } catch (error) {
                console.log("Sign in error is ", error);
              }
              

            }}
          />



          <PrimaryTextInput onChangeText={value=>this.setState({
                                otp: value
                              })}
                              value={this.state.otp}
                              placeholder={'Enter OTP'}
                              />

          <PrimaryButton
            title={"Verify OTP"}
            onPress={async () => {

              console.log("this.confirmation", this.confirmation);
              try {

                auth().ve
                await this.confirmation.confirm(this.state.otp)
              } catch (error) {
                console.log("Sign in error is ", error);
              }
              

            }}
          />


          <PrimaryButton
            title={"Google Login"}
            onPress={async () => {

              try {
                const { idToken } = await GoogleSignin.signIn();
                // Create a Google credential with the token
                const googleCredential = auth.GoogleAuthProvider.credential(
                  idToken
                );
                // Sign-in the user with the credential
                console.log("Sign in", auth().signInWithCredential(googleCredential));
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
        </View>
      </ScrollView>
    );
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(GetStartedScreen);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.backgroundGray,
  },
});
