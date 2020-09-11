import { addIcon, coinLogo, editIcon } from "@assets/images";
import { AddEditIcon } from "@components/addediticon";
import PrimaryButton from "@components/form/PrimaryButton";
import { ModalHeader, ScreenHeader } from "@components/headers";
import { CommonImage } from "@components/images";
import TagList from "@components/listItems/TagList";
import TagView from "@components/listItems/TagView";
import { BottomSheetModal } from "@components/modals";
import Prize from "@components/prize/Prize";
import { PrimaryTextInput, TextAreaInput } from "@components/textInputs";
import { Input1 } from "@components/texts";
import { ITag, tagModal } from "@mocks/TagModal";
import { colors, fontSizes, viewport } from "@styles/theme";
import React from "react";
import { ScrollView, StatusBar, StyleSheet, Text, View } from "react-native";
import { FlatList, TouchableOpacity } from "react-native-gesture-handler";
import { SafeAreaView } from "react-native-safe-area-context";
import { FlatGrid } from "react-native-super-grid";
import { connect } from "react-redux";

interface IProps {}
interface IState {
  title: string;
  description: string;
  isVideoUploaded: boolean;
  isSelectTagModalVisible: boolean;
  taggedData: Array<ITag>;
  isOneSelected: boolean;
}

export const mapStateToProps = (state: any) => {
  return {};
};

export const mapDispatchToProps = (dispatch: any) => {
  return {};
};

export class CreateChallengeScreen extends React.Component<IProps, IState> {
  state = {
    title: "",
    description: "",
    isVideoUploaded: true,
    isSelectTagModalVisible: false,
    taggedData: tagModal,
    isOneSelected: false,
  };
  private openTagModal = () => {
    this.setState({ isSelectTagModalVisible: true });
  };

  private challengeName = (value) => {
    this.setState({
      title: value,
    });
  };

  private itemSeparator = () => <View style={{ paddingHorizontal: 5 }} />;

  private dismissBottomSheet = () =>
    this.setState({ isSelectTagModalVisible: false });

  private onTagDoneClick = () => {
    this.setState({
      isSelectTagModalVisible: false,
    });
  };

  private onTagClick = (index) => {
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

  private onModelRightIconClick = () => {
    this.setState({
      isSelectTagModalVisible: false,
    });
  };

  private onNextClick = () => {};

  private getDescription = (value) => {
    this.setState({
      description: value,
    });
  };
  public render() {
    const filterArr = this.state.taggedData.filter(
      (item) => item.isSelected === true
    );
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar backgroundColor={colors.backgroundGray} />
        <ScreenHeader
          headerCenterTitle=" Create a Challenge"
          rightComponent={<View />}
          containerStyle={styles.header}
        />
        <ScrollView style={styles.scrollViewStyle}>
          <View>
            <PrimaryTextInput
              getFinalValue={this.challengeName}
              inputLabel={"Title"}
              placeholder={"Name your Challenge"}
              containerStyle={styles.challengeText}
            />
          </View>

          <View>
            <View style={styles.videoMainView}>
              <Input1 style={styles.instructionalTextStyle}>
                Instructional Video
              </Input1>
              {!this.state.isVideoUploaded ? (
                <TouchableOpacity onPress={() => {}}>
                  <CommonImage
                    source={addIcon}
                    containerStyle={styles.addImage}
                  />
                </TouchableOpacity>
              ) : (
                <View style={styles.uploadImageStyle}>
                  <CommonImage
                    source={coinLogo}
                    containerStyle={styles.uploadedImage}
                  />
                  <View style={styles.uploadEditMain}>
                    <CommonImage
                      source={editIcon}
                      containerStyle={styles.uploadEdit}
                    />
                  </View>
                </View>
              )}
            </View>
            <Input1 style={styles.addAVideoThatDem}>
              Add a video that demonstrates the Challenge to other competitors.
            </Input1>
          </View>

          <View style={styles.descriptionMain}>
            <Input1
              style={[styles.instructionalTextStyle, { marginBottom: 8 }]}
            >
              Description
            </Input1>
            <TextAreaInput
              placeholder={
                "Add a description so your competitors know the rules."
              }
              containerStyle={styles.textArea}
              getFinalValue={this.getDescription}
            />
          </View>
          <View>
            <View style={styles.tagMainView}>
              <Input1 style={styles.instructionalTextStyle}>Tag</Input1>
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
              ItemSeparatorComponent={this.itemSeparator}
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
          </View>
          <View style={{ marginTop: 20 }}>
            <Input1 style={styles.instructionalTextStyle}>Prizes</Input1>

            <View style={styles.prizeView}>
              <Prize number={"1st"} prize={"200k"} />
              <Prize number={"1st"} prize={"200k"} />
              <Prize number={"1st"} prize={"200k"} />
            </View>
          </View>

          <View style={styles.btnView}>
            <PrimaryButton
              title={"Next"}
              textStyles={{ color: colors.white }}
              onPress={this.onNextClick}
              customStyles={styles.btnCustomStyle}
            />
            <BottomSheetModal
              maxHeight={viewport.height * 0.86}
              isModalVisible={this.state.isSelectTagModalVisible}
              dismiss={this.dismissBottomSheet}
            >
              <ModalHeader
                headerCenterTitle="Select Tags"
                rightComponent={<View />}
                containerStyle={[styles.headerContainerStyle]}
                onRightIconPressed={this.onModelRightIconClick}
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
                  <TagList
                    item={item}
                    index={index}
                    onTagClick={this.onTagClick}
                  />
                )}
              />
              <PrimaryButton
                title={"Done"}
                textStyles={{
                  color: this.state.isOneSelected ? colors.white : colors.grey9,
                }}
                onPress={this.onTagDoneClick}
                customStyles={[
                  styles.buttonStyle,
                  {
                    backgroundColor: this.state.isOneSelected
                      ? colors.rizeBlue
                      : colors.veryLightPink,
                  },
                ]}
              />
            </BottomSheetModal>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }
}

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(CreateChallengeScreen);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundGray,
  },
  header: {
    backgroundColor: colors.backgroundGray,
    width: "100%",
    height: 55,
    paddingTop: 0,
  },
  scrollViewStyle: {
    paddingTop: 15,
    paddingHorizontal: viewport.width * 0.05,
  },
  tagMainView: {
    justifyContent: "space-between",
    flexDirection: "row",
    marginVertical: 10,
  },
  videoMainView: {
    justifyContent: "space-between",
    flexDirection: "row",
    marginTop: 10,
  },
  textArea: {
    borderWidth: 1,
    borderColor: colors.gray,
    width: viewport.width * 0.9,
    borderRadius: 10,
  },
  prizeView: {
    justifyContent: "space-evenly",
    flexDirection: "row",
    paddingVertical: 10,
  },
  titleStyle: {
    fontFamily: "OpenSans",
    fontSize: 20,
    fontWeight: "300",
    fontStyle: "normal",
    letterSpacing: 0.44,
    paddingHorizontal: 10,
    textAlign: "center",
    marginTop: 20,
    color: colors.almostBlack,
  },
  addImage: { width: 25, height: 25 },
  instructionalTextStyle: {
    height: 27,
    fontFamily: "OpenSans",
    fontSize: 20,
    fontWeight: "300",
    fontStyle: "normal",
    letterSpacing: 0.44,
    color: colors.black,
  },
  addAVideoThatDem: {
    marginTop: 10,
    fontFamily: "OpenSans",
    fontSize: fontSizes.f5,
    fontWeight: "300",
    fontStyle: "normal",
    letterSpacing: 0.35,
    color: colors.black,
    width: viewport.width * 0.65,
  },
  btnCustomStyle: {
    backgroundColor: colors.softBlue,
    borderRadius: 10,
  },
  descriptionMain: { marginTop: 15 },
  uploadImageStyle: { position: "absolute", right: 0, paddingRight: 15 },
  uploadedImage: { width: 60, height: 80, borderRadius: 8 },
  uploadEdit: { width: 30, height: 30 },
  uploadEditMain: { position: "absolute", right: 0 },
  btnView: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 15,
    marginBottom: 20,
  },
  headerContainerStyle: {
    alignItems: "center",
    backgroundColor: colors.sheetBackground,
    justifyContent: "space-between",
    flexDirection: "row",
    height: viewport.height * 0.02,
  },
  flatGridStyle: { marginTop: 10, height: 450 },
  challengeText: { backgroundColor: colors.backgroundGray },
  buttonStyle: {
    borderRadius: 20,
    alignSelf: "center",
    marginBottom: 20,
  },
});
