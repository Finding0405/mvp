import React from "react";
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  StatusBar
} from "react-native";
import { connect } from "react-redux";
import {
  VESDK,
  VideoEditorModal,
  Configuration
} from "react-native-videoeditorsdk";
import auth, { FirebaseAuthTypes } from "@react-native-firebase/auth";
import { colors } from "@styles/theme";
import { RouteNames } from "@navigation/routes";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import ViewChallengeScreen from "./ViewChallengeScreen";
import ScreenHeader from "../components/headers/ScreenHeader";
import ProfileHeader from "../components/headers/ProfileHeader";
import MyProfileHeader from "../components/headers/MyProfileHeader";
import Comments from "../assets/img/company.svg";
import ProfileVideo from "./ProfileVideo";
import TopTabNavigation from "@navigation/TopTabNavigator";

interface IProps {
  navigation: any;
}
interface IState {}

export default class ViewProfileScreen extends React.Component<IProps, IState> {
  public constructor(props) {
    super(props);
  }

  private navigateTo = () => {
    this.props.navigation.navigate(RouteNames.getStarted);
  };

  private signOut = () => {
    auth().signOut();
  };

  public render() {
    return (
      <View style={styles.container}>
        <StatusBar hidden />
        <ScreenHeader rightIconName={"ellipsis-horizontal-outline"} />
        <ProfileHeader
          profileName={"User XYZ"}
          profileHighlights={
            "This is great spot for a user bio. Share your story, interest, whatever you want. You have 150 characters"
          }
          imageURI={
            "https://upload.wikimedia.org/wikipedia/commons/c/c5/Big_buck_bunny_poster_big.jpg"
          }
          videos={"1.3K"}
          followers={"12.5k"}
          following={"10.1K"}
          videosPoints={"x24"}
          followersPoints={"x10"}
          followingPoints={"x40"}
          videosPointsImg={<Comments />}
          followersPointsImg={<Comments />}
          followingPointsImg={<Comments />}
        />
        {/* <MyProfileHeader
          profileName={"User XYZ"}
          profileHighlights={
            "This is great spot for a user bio. Share your story, interest, whatever you want. You have 150 characters"
          }
          videos={"1.3K"}
          followers={"12.5k"}
          following={"10.1K"}
          videosPoints={"x24"}
          followersPoints={"x10"}
          followingPoints={"x40"}
          videosPointsImg={<Comments />}
          followersPointsImg={<Comments />}
          followingPointsImg={<Comments />}
        /> */}
        <TopTabNavigation
          firstTabName={"Videos"}
          secondTabName={"Chellanges"}
          firstComponent={ProfileVideo}
          secondComponent={ProfileVideo}
        />
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundGray
  }
});
