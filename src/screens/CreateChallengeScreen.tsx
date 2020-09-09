import React from "react";
import {
  RefreshControl,
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
  Text,
} from "react-native";
import { connect } from "react-redux";
import { tagModal, ITag } from "@mocks/TagModal";
import { colors, fontSizes, viewport } from "@styles/theme";
import { ScreenHeader, ModalHeader } from "@components/headers";
import { ScreenContainer } from "@components/containers";
import { SafeAreaView } from "react-native-safe-area-context";
import { PrimaryTextInput, TextAreaInput } from "@components/textInputs";
import { CommonImage } from "@components/images";
import { addIcon, editIcon, coinLogo } from "@assets/images";
import { AddEditIcon } from "@components/addediticon";
import Prize from "@components/prize/Prize";
import { TouchableOpacity, FlatList } from "react-native-gesture-handler";
import PrimaryButton from "@components/form/PrimaryButton";
import { BottomSheetModal } from "@components/modals";
import { FlatGrid } from "react-native-super-grid";
import TagList from "@components/listItems/TagList";
import TagView from "@components/listItems/TagView";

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
  openTagModal = () => {
    this.setState({ isSelectTagModalVisible: true });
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
              getFinalValue={(value) => {
                this.setState({
                  title: value,
                });
              }}
              inputLabel={"Title"}
              placeholder={"Name your Challenge"}
              containerStyle={{ backgroundColor: colors.backgroundGray }}
            />
          </View>

          <View>
            <View style={styles.videoMainView}>
              <Text style={styles.instructionalTextStyle}>
                Instructional Video
              </Text>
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
            <Text
              style={[
                styles.addAVideoThatDem,
                { width: viewport.width * 0.65 },
              ]}
            >
              Add a video that demonstrates the Challenge to other competitors.{" "}
            </Text>
          </View>

          <View style={styles.descriptionMain}>
            <Text style={[styles.instructionalTextStyle, { marginBottom: 8 }]}>
              Description
            </Text>
            <TextAreaInput
              placeholder={
                "Add a description so your competitors know the rules."
              }
              containerStyle={styles.textArea}
              getFinalValue={(value) => {
                this.setState({
                  description: value,
                });
              }}
            />
          </View>
          <View>
            <View style={styles.tagMainView}>
              <Text style={styles.instructionalTextStyle}>Tag</Text>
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
          </View>
          <View style={{ marginTop: 20 }}>
            <Text style={styles.instructionalTextStyle}>Prizes</Text>

            <View style={styles.prizeView}>
              <Prize number={"1st"} prize={"200k"} />
              <Prize number={"1st"} prize={"200k"} />
              <Prize number={"1st"} prize={"200k"} />
            </View>
          </View>

          <View style={styles.btnView}>
            <PrimaryButton
              title={"Next"}
              textStyles={{
                color: true ? colors.white : colors.grey9,
              }}
              onPress={() => {}}
              customStyles={styles.btnCustomStyle}
            />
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

    justifyContent: "space-between",
    flexDirection: "row",
    height: viewport.height * 0.02,
  },
  flatGridStyle: { marginTop: 10, height: 450 },
});
