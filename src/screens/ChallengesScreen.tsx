import React from "react";
import { ScrollView, StyleSheet, View, Text } from "react-native";
import { connect } from "react-redux";
import ImagePicker from "react-native-image-picker";
import { colors, viewport } from "@styles/theme";
import { ModalHeader } from "@components/headers";
import { TouchableOpacity, FlatList } from "react-native-gesture-handler";
import { ChallengeIcon } from "@components/images/ChallengeIcon";
import { Avatar } from "react-native-elements";
import { BottomSheetModal } from "@components/modals";
import { Logger } from "@utils/Logger";
import { ChallengeModeModal } from "@mocks/ChallengeModeModal";
import ChallengeModeList from "@components/listItems/ChallengeModeList";
import { getInitials } from "@utils/InitialsUtils";
interface IProps {}
interface IState {
  avatarSource: any;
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
  selectedMode = (item: any) => {
    this.setState({
      selectedItem: item,
      isBottomSheetVisible: false,
    });
  };
  onCloseSheet = () => {
    this.setState({
      isBottomSheetVisible: false,
    });
  };
  onOpenSheet = () => {
    this.setState({ isBottomSheetVisible: true });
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
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <ModalHeader
          headerCenterTitle={"IsolationHydration"}
          containerStyle={{
            height: viewport.height * 0.01,
            backgroundColor: colors.backgroundGray,
          }}
          rightComponent={<View />}
        />
        <View style={styles.horizontalView}>
          <Text style={styles.challengeIconView}>Challenge Icon</Text>

          <ChallengeIcon
            imageLink={this.state.avatarSource}
            imageTitle={getInitials("Pooja Soni")}
            showInitials={true}
            onImagePicked={() => this.selectFile()}
          />
          <View style={styles.challengeModeView}>
            <Text style={styles.challengeModeTextView}>Challenge Mode</Text>
            <TouchableOpacity onPress={this.onOpenSheet}>
              <Text style={styles.selectedModeView}>
                {this.state.selectedItem.title}
              </Text>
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
              renderItem={({ index, item }) => (
                <ChallengeModeList
                  item={item}
                  isSelected={
                    item.id === this.state.selectedItem.id ? true : false
                  }
                  onModeClick={this.selectedMode}
                />
              )}
            />
          </BottomSheetModal>
        </View>
      </ScrollView>
    );
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(ChallengesScreen);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundGray,
  },
  headerContainerStyle: {
    height: viewport.height * 0.08,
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
    fontSize: 20,
    fontWeight: "300",
    fontStyle: "normal",
    letterSpacing: 0.44,
  },
  selectedModeView: {
    fontSize: 16,
    fontWeight: "normal",
    fontStyle: "normal",
    letterSpacing: 0.35,
    textAlign: "center",
    color: colors.rizeBlue,
  },
  contentContainerStyle: { paddingBottom: 40 },
  challengeIconView: {
    fontSize: 20,
    fontWeight: "300",
    fontStyle: "normal",
    letterSpacing: 0.44,
    color: colors.black,
    paddingTop: 30,
    paddingBottom: 20,
  },
  horizontalView: { paddingHorizontal: 10 },
});
