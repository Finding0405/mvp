import React from "react";
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
} from "react-native";
import { connect } from "react-redux";

import { colors, fontSizes, viewport } from "@styles/theme";
import { RouteNames } from "@navigation/routes";
import { ChallengesMock, IChallenge } from "@mocks/ChallengesMock";
import ViewChallengeList from "@components/listItems/ViewChallengeList";
import { Logger } from "@utils/Logger";
import { ModalHeader, ScreenHeader } from "@components/headers";
import { PrimaryTextInput, TextAreaInput } from "@components/textInputs";
import { ChallengeIcon } from "@components/images/ChallengeIcon";
import { getInitials } from "@utils/InitialsUtils";
import ImagePicker from "react-native-image-picker";

import PrimaryButton from "@components/form/PrimaryButton";
import { SafeAreaView } from "react-native-safe-area-context";
interface IProps {
  navigation: any;
}
interface IState {
  avatarSource: any;
  bio: string;
  userName: string;
}

export const mapStateToProps = (state: any) => {
  return {};
};

export const mapDispatchToProps = (dispatch: any) => {
  return {};
};

export class ProfileInformationScreen extends React.Component<IProps, IState> {
  public constructor(props) {
    super(props);
  }
  state = {
    avatarSource: "",
    bio: "",
    userName: "",
  };
  selectFile() {
    var options = {
      title: "Select Image",

      storageOptions: {
        skipBackup: true,
        path: "images",
      },
    };

    ImagePicker.showImagePicker(options, (res) => {
      if (res.didCancel) {
        Logger.log("User cancelled image picker");
      } else if (res.error) {
        Logger.log("ImagePicker Error: ", res.error);
      } else {
        let source = res;
        this.setState({
          avatarSource: source,
        });
      }
    });
  }
  public render() {
    return (
      <SafeAreaView style={styles.container}>
        <View>
          <ScreenHeader
            headerCenterTitle={"Profile Information"}
            containerStyle={{
              paddingTop: 10,
              backgroundColor: colors.backgroundGray,
            }}
            centerContainerStyle={styles.headerTextStyle}
            rightComponent={<View />}
          />
          <View style={styles.dividerView} />
          <View style={{ paddingHorizontal: viewport.width * 0.05 }}>
            <PrimaryTextInput
              placeholder={"Username"}
              inputStyle={styles.inputStyle}
              containerStyle={styles.primaryTextInputStyle}
              placeholderTextColor={colors.grey}
              getFinalValue={(value) => {
                this.setState({
                  userName: value,
                });
              }}
            />
            <TextAreaInput
              placeholder={"Bio"}
              containerStyle={styles.textArea}
              getFinalValue={(value) => {
                this.setState({
                  bio: value,
                });
              }}
            />
            <Text style={styles.profileText}>Profile picture</Text>
            <ChallengeIcon
              imageLink={this.state.avatarSource}
              onImagePicked={() => {}}
              imageTitle={getInitials("Pooja Soni")}
              showInitials={false}
            />
            <Text style={styles.infoView}>
              Your profile information will be displayed to other users on your
              profile.
            </Text>
            <View style={styles.btnView}>
              <PrimaryButton
                title={"Cancel"}
                textStyles={styles.cancelTextView}
                customStyles={styles.cancelBtnStyle}
                onPress={() => {}}
              />
              <PrimaryButton
                title={"Accept"}
                textStyles={styles.acceptTextView}
                customStyles={styles.acceptBtnStyle}
                onPress={() => {}}
              />
            </View>
          </View>
        </View>
      </SafeAreaView>
    );
  }
}

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(ProfileInformationScreen);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundGray,
  },
  headerTextStyle: {
    fontFamily: "OpenSans",
    fontSize: 20,
    fontWeight: "normal",
    fontStyle: "normal",
    letterSpacing: 0.44,
    textAlign: "center",
    color: colors.black,
  },
  dividerView: {
    height: 2,
    borderStyle: "solid",
    borderWidth: 1,
    borderColor: colors.gray,
    marginVertical: 10,
  },
  profileText: {
    fontFamily: "OpenSans",
    fontSize: 16,
    fontWeight: "300",
    fontStyle: "normal",
    letterSpacing: 0.35,
    color: colors.black,
    marginBottom: 20,
  },
  infoView: {
    fontFamily: "OpenSans",
    fontSize: 16,
    fontWeight: "300",
    fontStyle: "normal",
    letterSpacing: 0.35,
    color: colors.gray,
    marginTop: 30,
    marginBottom: 10,
  },
  btnView: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20,
  },
  textArea: {
    borderStyle: "solid",
    borderWidth: 1,
    borderColor: colors.gray,
    width: viewport.width * 0.9,
    height: 88,
    marginVertical: 30,
  },
  cancelTextView: {
    fontFamily: "OpenSans",
    fontSize: 24,
    fontWeight: "normal",
    fontStyle: "normal",
    letterSpacing: 0.53,
    textAlign: "center",
    color: colors.rizeBlue,
    paddingTop: 5,
  },
  acceptTextView: {
    fontSize: 24,
    fontWeight: "normal",
    fontStyle: "normal",
    letterSpacing: 0.53,
    textAlign: "center",
    color: colors.btnTextColor,
    paddingTop: 5,
  },
  cancelBtnStyle: {
    backgroundColor: colors.offWhiteBG,
    borderColor: colors.rizeBlue,
    borderRadius: 15,
    borderWidth: 2,
    alignSelf: "center",

    width: 183,
    height: 56,
  },
  acceptBtnStyle: {
    borderColor: colors.rizeBlue,
    backgroundColor: colors.rizeBlue,
    borderRadius: 15,
    alignSelf: "center",
    width: 183,
    height: 56,
  },
  inputStyle: {
    fontSize: fontSizes.f5,
    fontFamily: "OpenSans",
    letterSpacing: 0.35,
    fontWeight: "300",
    color: colors.gray,
  },
  primaryTextInputStyle: {
    width: viewport.width * 0.9,
    paddingLeft: 10,
    backgroundColor: colors.backgroundGray,
  },
});
