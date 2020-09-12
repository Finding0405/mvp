import { ScreenContainer } from "@components/containers";
import { ModalHeader, ScreenHeader } from "@components/headers";
import { ChallengeIcon } from "@components/images/ChallengeIcon";
import ChallengeModeList from "@components/listItems/ChallengeModeList";
import { BottomSheetModal } from "@components/modals";
import { Input1 } from "@components/texts";
import { ChallengeModeModal } from "@mocks/ChallengeModeModal";
import { colors, viewport, fontSizes } from "@styles/theme";
import { openImagePicker } from "@utils/ImagePickerUtils";
import { getInitials } from "@utils/InitialsUtils";
import { Logger } from "@utils/Logger";
import React from "react";
import { StyleSheet, View, FlatList, TouchableOpacity } from "react-native";

import { connect } from "react-redux";

/**
 * Create challenge screen
 *
 * @author Pooja Soni
 */
interface IProps {}
interface IState {
  avatarSource: string;
  isBottomSheetVisible: boolean;
  ChallengeModeModal?: any[];
  selectedItem?: any;
}

export const mapStateToProps = (state: any) => {
  return {};
};

export const mapDispatchToProps = (dispatch: any) => {
  return {};
};

export class ChallengesScreen extends React.Component<IProps, IState> {
  state = {
    avatarSource: "",
    isBottomSheetVisible: false,
    ChallengeModeModal: ChallengeModeModal,
    selectedItem: ChallengeModeModal[0],
  };
  private selectedMode = (item: any) => {
    this.setState({
      selectedItem: item,
      isBottomSheetVisible: false,
    });
  };
  private onCloseSheet = () => {
    this.setState({
      isBottomSheetVisible: false,
    });
  };
  private onOpenSheet = () => {
    this.setState({ isBottomSheetVisible: true });
  };
  private openImageSelector = () => {
    openImagePicker()
      .then((result: any) => {
        this.setState({
          avatarSource: result.uri,
        });
      })
      .catch((err) => {
        Logger.log("ERROR>>" + err);
      });
  };
  private renderItem = ({ index, item }) => (
    <ChallengeModeList
      item={item}
      isSelected={item.id === this.state.selectedItem.id ? true : false}
      onModeClick={this.selectedMode}
    />
  );
  public render() {
    return (
      <ScreenContainer>
        <ScreenHeader
          headerCenterTitle={"IsolationHydration"}
          containerStyle={styles.header}
          rightComponent={<View />}
        />
        <View style={styles.horizontalView}>
          <Input1 style={styles.challengeIconView}>Challenge Icon</Input1>

          <ChallengeIcon
            imageLink={this.state.avatarSource}
            imageTitle={getInitials("Pooja Soni")}
            showInitials={true}
            onImagePicked={this.openImageSelector}
          />
          <View style={styles.challengeModeView}>
            <Input1 style={styles.challengeModeTextView}>Challenge Mode</Input1>
            <TouchableOpacity onPress={this.onOpenSheet}>
              <Input1 style={styles.selectedModeView}>
                {this.state.selectedItem.title}
              </Input1>
            </TouchableOpacity>
          </View>
          <BottomSheetModal
            maxHeight={viewport.height * 0.86}
            isModalVisible={this.state.isBottomSheetVisible}
            dismiss={this.onCloseSheet}
          >
            <ModalHeader
              headerCenterTitle="Challenge Mode"
              leftComponent={<View />}
              containerStyle={[
                styles.headerContainerStyle,
                {
                  backgroundColor: colors.sheetBackground,
                },
              ]}
              onRightIconPressed={this.onCloseSheet}
            />
            <View style={styles.dividerView}></View>
            <FlatList
              data={ChallengeModeModal}
              contentContainerStyle={styles.contentContainerStyle}
              renderItem={this.renderItem}
            />
          </BottomSheetModal>
        </View>
      </ScreenContainer>
    );
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(ChallengesScreen);

const styles = StyleSheet.create({
  header: {
    backgroundColor: colors.offWhiteBG,
  },

  headerContainerStyle: {
    paddingTop: 0,
    height: viewport.height * 0.06,
  },
  dividerView: {
    height: 2,
    borderStyle: "solid",
    borderWidth: 1,
    borderColor: colors.gray,
  },
  challengeModeView: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 20,
  },
  challengeModeTextView: {
    fontFamily: "OpenSans",
    fontSize: fontSizes.f7,
    fontWeight: "300",
    fontStyle: "normal",
    letterSpacing: 0.44,
  },
  selectedModeView: {
    fontSize: fontSizes.f5,
    fontWeight: "normal",
    fontStyle: "normal",
    letterSpacing: 0.35,
    textAlign: "center",
    color: colors.rizeBlue,
  },
  contentContainerStyle: { paddingBottom: 40 },
  challengeIconView: {
    fontSize: fontSizes.f7,
    fontWeight: "300",
    fontStyle: "normal",
    letterSpacing: 0.44,
    color: colors.black,
    paddingTop: 30,
    paddingBottom: 20,
  },
  horizontalView: { paddingHorizontal: viewport.width * 0.05 },
});
