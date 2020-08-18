import React from "react";
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
  Text,
} from "react-native";
import { connect } from "react-redux";
import { colors, viewport } from "@styles/theme";
import auth, { FirebaseAuthTypes, firebase } from "@react-native-firebase/auth";
import { GoogleSignin } from "@react-native-community/google-signin";
import { PrimaryButton } from "@components/buttons";
import { MobileNumberInput, PrimaryTextInput } from "@components/textInputs";
import GetStartedWithRIZEModal from "@modals/GetStartedWithRIZEModal";

interface IProps {}
interface IState {
  isModalVisible: boolean,
}

export const mapStateToProps = (state: any) => {
  return {};
};

export const mapDispatchToProps = (dispatch: any) => {
  return {};
};

export class GetStartedScreen extends React.Component<IProps, IState> {

  state = {
    isModalVisible: true,
  };
  
  verify: FirebaseAuthTypes.PhoneAuthSnapshot | undefined;

  public componentDidMount() {

  }

  public render() {
    console.log("This state ", this.state);

    return (
    <View style={styles.container}>
      <GetStartedWithRIZEModal  isModalVisible={this.state.isModalVisible} 
                                onCloseModalButtonPressed={this.closeModal}/>
    </View>
    );
  }

  private closeModal = () => {
    console.log("in close modal");
    this.setState({
      isModalVisible: false,
    })
  }

}

export default connect(mapStateToProps, mapDispatchToProps)(GetStartedScreen);

const styles = StyleSheet.create({
  container: {
    display: "flex",
    flex: 1,
    alignItems: "center",
    top: viewport.height * 0.33,
    // backgroundColor: colors.ngray.backgroundGray,
    
  },
});
