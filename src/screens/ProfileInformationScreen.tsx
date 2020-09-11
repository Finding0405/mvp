import { ScreenContainer } from "@components/containers";
import PrimaryButton from "@components/form/PrimaryButton";
import { ScreenHeader } from "@components/headers";
import { ChallengeIcon } from "@components/images/ChallengeIcon";
import { PrimaryTextInput, TextAreaInput } from "@components/textInputs";
import { Input1Black, Input1Gray } from "@components/texts";
import { colors, fontSizes, viewport } from "@styles/theme";
import { getInitials } from "@utils/InitialsUtils";
import { Logger } from "@utils/Logger";
import React from "react";
import { StyleSheet, View } from "react-native";
import ImagePicker from "react-native-image-picker";
import { connect } from "react-redux";

interface IProps {
  navigation: any;
}
interface IState {
  avatarSource: string;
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
  private getUserName = (value) => {
    this.setState({
      userName: value,
    });
  };
  private getBio = (value) => {
    this.setState({
      bio: value,
    });
  };
  private onCancelClick = () => {};
  private onAcceptClick = () => {};
  private selectFile = () => {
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
        let source = res.uri;
        this.setState({
          avatarSource: source,
        });
      }
    });
  };
  public render() {
    return (
      <ScreenContainer>
        <View>
          <ScreenHeader
            headerCenterTitle={"Profile Information"}
            containerStyle={styles.containerStyle}
            centerContainerStyle={styles.headerTextStyle}
            rightComponent={<View />}
          />
          <View style={styles.dividerView} />
          <View style={styles.subView}>
            <PrimaryTextInput
              placeholder={"Username"}
              inputStyle={styles.inputStyle}
              containerStyle={styles.primaryTextInputStyle}
              placeholderTextColor={colors.grey}
              getFinalValue={this.getUserName}
            />
            <TextAreaInput
              placeholder={"Bio"}
              containerStyle={styles.textArea}
              getFinalValue={this.getBio}
            />
            <Input1Black style={styles.profileText}>
              Profile picture
            </Input1Black>
            <ChallengeIcon
              imageLink={this.state.avatarSource}
              onImagePicked={this.selectFile}
              imageTitle={getInitials("Pooja Soni")}
              showInitials={false}
            />
            <Input1Gray style={styles.infoView}>
              Your profile information will be displayed to other users on your
              profile.
            </Input1Gray>
            <View style={styles.btnView}>
              <PrimaryButton
                title={"Cancel"}
                textStyles={styles.cancelTextView}
                customStyles={styles.cancelBtnStyle}
                onPress={this.onCancelClick}
              />
              <PrimaryButton
                title={"Accept"}
                textStyles={styles.acceptTextView}
                customStyles={styles.acceptBtnStyle}
                onPress={this.onAcceptClick}
              />
            </View>
          </View>
        </View>
      </ScreenContainer>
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

    width: viewport.width * 0.42,
    height: 56,
  },
  acceptBtnStyle: {
    borderColor: colors.rizeBlue,
    backgroundColor: colors.rizeBlue,
    borderRadius: 15,
    alignSelf: "center",
    width: viewport.width * 0.42,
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

    backgroundColor: colors.backgroundGray,
  },
  containerStyle: {
    paddingTop: 10,
    backgroundColor: colors.backgroundGray,
  },
  subView: { paddingHorizontal: viewport.width * 0.05 },
});
