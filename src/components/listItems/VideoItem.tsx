import { colors } from "@styles/colors";
import React from "react";
import { ImageBackground, StyleSheet, Text, View } from "react-native";

/**
 * This component is used to display comment view.
 *
 * @auther Mihir Vyas
 */
interface IProps {
  item: any;
  bottomLeftImg: any;
  bottomRightImg: any;
  topLeftImg: any;
  topRightImg: any;
}
const VideoItem = (props: IProps) => {
  const { item } = props;

  return (
    <View style={{ flex: 1, margin: 10 }}>
      <ImageBackground
        style={styles.container}
        imageStyle={styles.container}
        resizeMode={"cover"}
        source={{ uri: item.posterImage }}
      >
        <View style={styles.bottomViewContainer}>
          <View>
            {props.bottomLeftImg}
            <Text>{item.playCount}</Text>
          </View>
          <View>
            {props.bottomRightImg}
            <Text>{item.voteCount}</Text>
          </View>
        </View>
      </ImageBackground>
    </View>
  );
};
export default VideoItem;
const styles = StyleSheet.create({
  container: {
    width: 90,
    height: 180,
    flexDirection: "row",
    borderRadius: 10,
    marginTop: 5,
    marginBottom: 5
  },
  fixedRatio: {
    backgroundColor: "rebeccapurple",
    flex: 0.2,
    aspectRatio: 0.5,
    borderRadius: 10,
    justifyContent: "flex-end",
    borderLeftColor: colors.black,
    borderBottomWidth: 1
  },
  bottomViewContainer: {
    alignItems: "flex-end",
    justifyContent: "space-between",
    flexDirection: "row",
    marginBottom: 10,
    marginLeft: 3,
    marginRight: 3,
    flex: 1
  }
});
