import { AddEditIcon } from "@components/addediticon";
import { ScreenContainer } from "@components/containers";
import DatePicker from "@components/datetimepicker/DateTimePicker";
import PrimaryButton from "@components/form/PrimaryButton";
import { ModalHeader, ScreenHeader } from "@components/headers";
import TagList from "@components/listItems/TagList";
import TagView from "@components/listItems/TagView";
import { BottomSheetModal } from "@components/modals";
import { MobileNumberInput, PrimaryTextInput } from "@components/textInputs";
import ClickableTextInput from "@components/textInputs/ClickableTextInput";
import { Input1 } from "@components/texts";
import { ITag, tagModal } from "@mocks/TagModal";
import { colors, fontSizes, viewport } from "@styles/theme";
import { getBirthdayDateFormat } from "@utils/DateTimeUtil";
import { validateEmail } from "@utils/validations";
import React from "react";
import { FlatList, StyleSheet, View } from "react-native";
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
  private onChange = (date: string) => {
    this.setState({
      birthDate: getBirthdayDateFormat(date),
      isDatePickerVisible: false,
    });
  };
  private openDatePicker = () => {
    this.setState({
      isDatePickerVisible: true,
    });
  };
  private getEmail = (value) => {
    this.setState({
      email: value,
    });
  };
  private getMobileNumber = (value) => {
    this.setState({
      mobileNumber: value,
    });
  };
  private getLocation = (value) => {
    this.setState({
      location: value,
    });
  };
  private onAcceptClick = () => {
    if (validateEmail(this.state.email)) {
    } else {
    }
  };
  private onCancelClick = () => {};
  private openTagModal = () => {
    this.setState({ isSelectTagModalVisible: true });
  };
  private dismissBottomSheet = () => {
    this.setState({ isSelectTagModalVisible: false });
  };
  private onTagRemoveClick = (item) => {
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
  };
  private renderSelectedTag = ({ index, item }) => (
    <TagView item={item} onTagRemoveClick={this.onTagRemoveClick} />
  );
  private onClickTag = (index) => {
    const updatedTaggedData = this.state.taggedData;

    updatedTaggedData[index].isSelected = !updatedTaggedData[index].isSelected;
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
  };
  private onDatePickerClose = () => {
    this.setState({
      isDatePickerVisible: false,
    });
  };
  private selectedItemSeparator = () => <View style={styles.itemSeparator} />;
  public render() {
    const selectedTagData = this.state.taggedData.filter(
      (item) => item.isSelected === true
    );
    return (
      <ScreenContainer>
        <ScreenHeader
          headerCenterTitle={"Account Information"}
          containerStyle={styles.screenHeaderStyle}
          centerContainerStyle={styles.headerTextStyle}
          rightComponent={<View />}
        />
        <View style={styles.dividerView} />
        <View style={styles.textInputMainView}>
          <PrimaryTextInput
            placeholder={"Email"}
            getFinalValue={this.getEmail}
            containerStyle={styles.textInputBgStyle}
          />
          <MobileNumberInput
            getFinalMobileNumber={this.getMobileNumber}
            style={styles.mobileNumberInputStyle}
          />

          <ClickableTextInput
            placeholder={"Birthday"}
            value={this.state.birthDate}
            onClick={this.openDatePicker}
            containerStyle={styles.textInputBgStyle}
          />
          <DatePicker
            isVisible={this.state.isDatePickerVisible}
            mode={"date"}
            onChange={this.onChange}
            onClose={this.onDatePickerClose}
          />
          <PrimaryTextInput
            placeholder={"Location"}
            getFinalValue={this.getLocation}
            containerStyle={styles.locationStyle}
          />
          <Input1 style={styles.infoView}>
            Your account information will not be displayed to other users.
          </Input1>
          <View style={styles.rowView}>
            <Input1 style={styles.interestText}>Interest</Input1>
            <AddEditIcon
              isAdd={selectedTagData.length > 0 ? false : true}
              onAddPress={this.openTagModal}
              onEditPress={this.openTagModal}
            />
          </View>
          <FlatList
            horizontal={true}
            data={selectedTagData}
            showsHorizontalScrollIndicator={false}
            ItemSeparatorComponent={this.selectedItemSeparator}
            renderItem={this.renderSelectedTag}
          />
          <Input1 style={styles.infoView}>
            Your interests will be used to show you relevant content.
          </Input1>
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
        <BottomSheetModal
          maxHeight={viewport.height * 0.86}
          isModalVisible={this.state.isSelectTagModalVisible}
          dismiss={this.dismissBottomSheet}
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
            onRightIconPressed={this.dismissBottomSheet}
          />

          <Input1 style={styles.titleStyle}>
            Choose up to 10 tags to categorize your Challenge.
          </Input1>
          <FlatGrid
            horizontal={true}
            style={styles.flatGridStyle}
            showsHorizontalScrollIndicator={false}
            spacing={20}
            data={this.state.taggedData}
            renderItem={({ index, item }) => (
              <TagList item={item} index={index} onTagClick={this.onClickTag} />
            )}
          />
          <PrimaryButton
            title={"Done"}
            textStyles={{
              color: this.state.isOneSelected ? colors.white : colors.grey9,
            }}
            onPress={this.dismissBottomSheet}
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
      </ScreenContainer>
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
    fontSize: fontSizes.f7,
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
    fontSize: fontSizes.f5,
    fontWeight: "300",
    fontStyle: "normal",
    letterSpacing: 0.35,
    color: colors.black,
  },
  infoView: {
    fontFamily: "OpenSans",
    fontSize: fontSizes.f5,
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
    marginBottom: 20,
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
    fontSize: fontSizes.f9,
    fontWeight: "normal",
    fontStyle: "normal",
    letterSpacing: 0.53,
    textAlign: "center",
    color: colors.rizeBlue,
    paddingTop: 5,
  },
  acceptTextView: {
    fontSize: fontSizes.f9,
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
  screenHeaderStyle: {
    paddingTop: 10,
    backgroundColor: colors.backgroundGray,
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
    fontSize: fontSizes.f7,
    fontWeight: "300",
    fontStyle: "normal",
    letterSpacing: 0.44,
    paddingHorizontal: 10,

    marginTop: 20,
    color: colors.almostBlack,
  },
  mobileNumberInputStyle: {
    width: viewport.width * 0.9,
    backgroundColor: colors.backgroundGray,
    marginBottom: 0,
    paddingLeft: 0,
    paddingRight: 0,
  },
  textInputMainView: {
    paddingHorizontal: viewport.width * 0.05,
  },
  textInputBgStyle: { backgroundColor: colors.backgroundGray },
  itemSeparator: { paddingHorizontal: 5 },
  doneBtnStyle: { borderRadius: 20, alignSelf: "center", marginBottom: 20 },
});
