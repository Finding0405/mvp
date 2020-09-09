import React from "react";
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
  Text,
  StatusBar,
  Image,
  TouchableOpacity,
  FlatList
} from "react-native";
import { Avatar } from "react-native-elements";
import { connect } from "react-redux";

import { colors } from "@styles/theme";
import ScreenHeader from "../components/headers/ScreenHeader";
import { viewport } from "@styles/viewport";
import EmptyList from "../components/emptyList/EmptyList";
import ImgPlaceHolder from "../assets/img/PodiumIcon.svg";
import Comments from "../assets/img/company.svg";
import VideoItem from "../components/listItems/VideoItem";
import { videoModal } from "@mocks/VideoModal";

interface IProps {}
interface IState {
  imgURL: String;
}

export const mapStateToProps = (state: any) => {
  return {};
};

export const mapDispatchToProps = (dispatch: any) => {
  return {};
};

export class ViewChallengeScreen extends React.Component<IProps, IState> {
  public componentDidMount = async () => {};

  state = {};

  public render() {
    return (
      <View style={styles.container} showsVerticalScrollIndicator={false}>
        <StatusBar hidden />
        <ScreenHeader headerCenterTitle={"#Crossfit"} />
        <View style={styles.header}>
          <View style={{ flexDirection: "row" }}>
            <View style={{ flex: 0.25, marginBottom: 5 }}>
              <Avatar
                rounded
                size="large"
                source={{
                  uri:
                    "https://s3.amazonaws.com/uifaces/faces/twitter/ladylexy/128.jpg"
                }}
              ></Avatar>
            </View>
            <View
              style={{
                flex: 0.75,

                marginBottom: 5,
                marginRight: 15
              }}
            >
              <View style={{ width: "80%", marginTop: 10 }}>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between"
                  }}
                >
                  <View
                    style={{
                      flexDirection: "row"
                    }}
                  >
                    <Comments />
                    <Text style={{ marginLeft: 10 }}>0</Text>
                  </View>

                  <View
                    style={{
                      flexDirection: "row"
                    }}
                  >
                    <Comments />
                    <Text style={{ marginLeft: 10 }}>0</Text>
                  </View>
                </View>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    marginTop: 10
                  }}
                >
                  <View
                    style={{
                      flexDirection: "row"
                    }}
                  >
                    <Comments />
                    <Text style={{ marginLeft: 10 }}>0</Text>
                  </View>
                </View>
              </View>
              <View style={{ flexDirection: "row" }}></View>
            </View>
          </View>
          <View style={{ flex: 1, marginRight: 10 }}>
            <Text style={{ flexShrink: 1 }}>
              Welcome to #Crossfit challenge! Submit your best workout clipfor a
              chance to win! Don't forget to tag your post and have fun
            </Text>
          </View>
        </View>

        <View style={styles.seprator}></View>
        <View style={styles.detailView}>
          <FlatList
            data={videoModal}
            contentContainerStyle={{
              flexGrow: 1,
              paddingBottom: 100
            }}
            numColumns={3}
            renderItem={({ item }) => (
              <VideoItem
                item={item}
                bottomLeftImg={<Comments />}
                bottomRightImg={<Comments />}
              />
            )}
            ListEmptyComponent={
              <EmptyList
                textInfo={
                  "Be  the first to submit a video to \n this chellange!"
                }
                placeholder={<ImgPlaceHolder />}
              />
            }
          />
        </View>
      </View>
    );
  }
}

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(ViewChallengeScreen);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    backgroundColor: colors.backgroundGray
  },
  header: {
    height: viewport.height * 0.2,
    width: viewport.width,
    marginLeft: 10,
    marginRight: 10
  },
  detailView: {
    height: viewport.height * 0.7,
    width: viewport.width
  },
  seprator: {
    height: 2,
    width: viewport.width,
    backgroundColor: colors.darkGrey
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 50,
    marginLeft: 10
  }
});
