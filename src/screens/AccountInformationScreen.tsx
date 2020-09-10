import { AddEditIcon } from "@components/addediticon";
import DatePicker from "@components/datetimepicker/DateTimePicker";
import PrimaryButton from "@components/form/PrimaryButton";
import { ModalHeader, ScreenHeader } from "@components/headers";
import TagList from "@components/listItems/TagList";
import TagView from "@components/listItems/TagView";
import { BottomSheetModal } from "@components/modals";
import { MobileNumberInput, PrimaryTextInput } from "@components/textInputs";
import ClickableTextInput from "@components/textInputs/ClickableTextInput";
import { ITag, tagModal } from "@mocks/TagModal";
import { colors, fontSizes, viewport } from "@styles/theme";
import { getBirthdayDateFormat } from "@utils/DateTimeUtil";
import { Logger } from "@utils/Logger";
import { validateEmail } from "@utils/validations";
import React from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { FlatGrid } from "react-native-super-grid";
import { connect } from "react-redux";
/**
 *
 * Account Information Screen
 *
 * @auther Pooja Soni
 */
interface IProps {
  navigation: any;
}
interface IState {
  email: string;
  birthDate: string;
  mobileNumber: number;
  location: string;
  isDatePickerVisible: boolean;
  isSelectTagModalVisible: boolean;
  isOneSelected: boolean;
  taggedData: Array<ITag>;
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
    isSelectTagModalVisible: false,
    isOneSelected: false,
    taggedData: tagModal,
  };
  onChange = (date: string) => {
    Logger.log("BirthDate>>>>>>>>>" + date);
    this.setState({
      birthDate: getBirthdayDateFormat(date),
    });
  };
  openDatePicker = () => {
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
  openTagModal = () => {
    this.setState({ isSelectTagModalVisible: true });
  };
  public render() {
    const filterArr = this.state.taggedData.filter(
      (item) => item.isSelected === true
    );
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
            <MobileNumberInput
              getFinalMobileNumber={() => {}}
              style={styles.mobileNumberInputStyle}
            />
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
              <AddEditIcon
                isAdd={filterArr.length > 0 ? false : true}
                onAddPress={this.openTagModal}
                onEditPress={this.openTagModal}
              />
            </View>
            <FlatList
              horizontal={true}
              data={filterArr}
              showsHorizontalScrollIndicator={false}
              ItemSeparatorComponent={() => (
                <View style={{ paddingHorizontal: 5 }} />
              )}
              renderItem={({ index, item }) => (
                <TagView
                  item={item}
                  onTagRemoveClick={() => {
                    const updatedTaggedData = this.state.taggedData;
                    const tempTaggedData = updatedTaggedData.map((tagItem) => {
                      if (tagItem.id === item.id) {
                        tagItem.isSelected = false;
                      }
                      return tagItem;
                    });

                    this.setState({
                      taggedData: tempTaggedData,
                    });
                  }}
                />
              )}
            />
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
          <BottomSheetModal
            maxHeight={viewport.height * 0.86}
            isModalVisible={this.state.isSelectTagModalVisible}
            dismiss={() => this.setState({ isSelectTagModalVisible: false })}
          >
            <ModalHeader
              headerCenterTitle="Select Tags"
              rightComponent={<View />}
              containerStyle={[
                styles.headerContainerStyle,
                {
                  backgroundColor: colors.sheetBackground,
                },
              ]}
              onRightIconPressed={() => {
                this.setState({
                  isSelectTagModalVisible: false,
                });
              }}
            />

            <Text style={styles.titleStyle}>
              Choose up to 10 tags to categorize your Challenge.
            </Text>
            <FlatGrid
              horizontal={true}
              style={styles.flatGridStyle}
              showsHorizontalScrollIndicator={false}
              spacing={20}
              data={this.state.taggedData}
              renderItem={({ index, item }) => (
                <TagList
                  item={item}
                  onTagClick={() => {
                    const updatedTaggedData = this.state.taggedData;

                    updatedTaggedData[index].isSelected = !updatedTaggedData[
                      index
                    ].isSelected;
                    var isOneChecked = false;
                    for (var i = 0; i < updatedTaggedData.length; i++) {
                      if (updatedTaggedData[i].isSelected === true) {
                        isOneChecked = true;
                        break;
                      }
                    }
                    this.setState({
                      taggedData: updatedTaggedData,
                      isOneSelected: isOneChecked,
                    });
                  }}
                />
              )}
            />
            <PrimaryButton
              title={"Done"}
              textStyles={{
                color: this.state.isOneSelected ? colors.white : colors.grey9,
              }}
              onPress={() => {
                this.setState({
                  isSelectTagModalVisible: false,
                });
              }}
              customStyles={{
                backgroundColor: this.state.isOneSelected
                  ? colors.rizeBlue
                  : colors.veryLightPink,
                borderRadius: 20,
                alignSelf: "center",
                marginBottom: 20,
              }}
            />
          </BottomSheetModal>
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
  headerContainerStyle: {
    alignItems: "center",

    justifyContent: "space-between",
    flexDirection: "row",
    height: viewport.height * 0.02,
  },
  flatGridStyle: { marginTop: 10, height: 450 },
  titleStyle: {
    fontFamily: "OpenSans",
    fontSize: 20,
    fontWeight: "300",
    fontStyle: "normal",
    letterSpacing: 0.44,
    paddingHorizontal: 10,

    marginTop: 20,
    color: colors.almostBlack,
  },
  mobileNumberInputStyle: {
    width: viewport.width * 0.93,
    backgroundColor: colors.backgroundGray,
    marginBottom: 0,
    paddingLeft: 0,
    paddingRight: 0,
  },
});
