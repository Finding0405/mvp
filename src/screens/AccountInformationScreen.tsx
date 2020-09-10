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
import {
  PrimaryTextInput,
  TextAreaInput,
  MobileNumberInput,
} from "@components/textInputs";
import { ChallengeIcon } from "@components/images/ChallengeIcon";
import { getInitials } from "@utils/InitialsUtils";
import ImagePicker from "react-native-image-picker";

import PrimaryButton from "@components/form/PrimaryButton";
import { SafeAreaView } from "react-native-safe-area-context";
import { AddEditIcon } from "@components/addediticon";
import DatePicker from "@components/datetimepicker/DateTimePicker";
import ClickableTextInput from "@components/textInputs/ClickableTextInput";
import { getBirthdayDateFormat } from "@utils/DateTimeUtil";
import { validateEmail } from "@utils/validations";
interface IProps {
  navigation: any;
}
interface IState {
  email: string;
  birthDate: string;
  mobileNumber: number;
  location: string;
  isDatePickerVisible: boolean;
}

export const mapStateToProps = (state: any) => {
  return {};
};

export const mapDispatchToProps = (dispatch: any) => {
  return {};
};

export class AccountInformationScreen extends React.Component<IProps, IState> {
  public constructor(props) {
    super(props);
  }
  state = {
    email: "",
    birthDate: "",
    mobileNumber: 0,
    location: "",
    isDatePickerVisible: false,
  };
  onChange = (date: string) => {
    Logger.log("BirthDate>>>>>>>>>" + date);
    this.setState({
      birthDate: getBirthdayDateFormat(date),
    });
  };
  openDatePicker = () => {
    Logger.log("date call");
    this.setState({
      isDatePickerVisible: true,
    });
  };
  getEmail = (value) => {
    this.setState({
      email: value,
    });
  };
  getLocation = (value) => {
    this.setState({
      location: value,
    });
  };
  onClickAccept = () => {
    if (validateEmail(this.state.email)) {
      Logger.log("email is correct");
    } else {
      Logger.log("email is wrong");
    }
    Logger.log("ACCOUNTINFO>>");
  };
  public render() {
    return (
      <SafeAreaView style={styles.container}>
        <View>
          <ScreenHeader
            headerCenterTitle={"Account Information"}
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
              placeholder={"Email"}
              getFinalValue={this.getEmail}
              containerStyle={{ backgroundColor: colors.backgroundGray }}
            />
            <MobileNumberInput getFinalMobileNumber={() => {}} />
            {/* <PrimaryTextInput
              placeholder={"Birthday"}
              isEditable={false}
              onClick={this.openDatePicker}
              getFinalValue={() => {}}
              containerStyle={{ backgroundColor: colors.backgroundGray }}
            /> */}
            <ClickableTextInput
              inputLabel={
                this.state.birthDate === "" ? "Birthday" : this.state.birthDate
              }
              onClick={this.openDatePicker}
            />
            <DatePicker
              isVisible={this.state.isDatePickerVisible}
              onChange={this.onChange}
            />
            <PrimaryTextInput
              placeholder={"Location"}
              getFinalValue={this.getLocation}
              containerStyle={styles.locationStyle}
            />
            <Text style={styles.infoView}>
              Your account information will not be displayed to other users.
            </Text>
            <View style={styles.rowView}>
              <Text style={styles.interestText}>Interest</Text>
              <AddEditIcon isAdd={false} onEditPress={() => {}} />
            </View>
            <Text style={styles.infoView}>
              Your interests will be used to show you relevant content.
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
                onPress={this.onClickAccept}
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
)(AccountInformationScreen);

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
  interestText: {
    fontFamily: "OpenSans",
    fontSize: 16,
    fontWeight: "300",
    fontStyle: "normal",
    letterSpacing: 0.35,
    color: colors.black,
  },
  infoView: {
    fontFamily: "OpenSans",
    fontSize: 16,
    fontWeight: "300",
    fontStyle: "normal",
    letterSpacing: 0.35,
    color: colors.gray,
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
  rowView: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 10,
  },
  locationStyle: {
    backgroundColor: colors.backgroundGray,
    marginTop: 7,
    marginBottom: 10,
  },
});
