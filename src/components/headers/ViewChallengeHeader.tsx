// import React, { Children } from "react";
// import { Button, ButtonProps } from "react-native-elements";
// import Icon from "react-native-vector-icons/FontAwesome";
// import { StyleSheet, TouchableOpacity, View, Text } from "react-native";
// import { colors, viewport } from "@styles/theme";
// import { CommonImage } from "@components/images";
// import { googleLogo } from "@assets/images";
// import { SmallText1, SmallText1Black } from "@components/texts";
// import { Avatar } from "react-native-elements";

// interface IProps {
//   onFollowClick: () => void;
//   profileName: String;
//   profileHighlights: String;
//   videos: String;
//   followers: String;
//   following: String;
//   videosPoints: String;
//   followersPoints: String;
//   followingPoints: String;
//   imageURI: String;
//   videosPointsImg: any;
//   followersPointsImg: any;
//   followingPointsImg: any;
// }

// const ProfileHeader = (props: IProps) => {
//   const {
//     onFollowClick,
//     profileName,
//     profileHighlights,
//     videos,
//     followers,
//     following,
//     videosPoints,
//     followersPoints,
//     followingPoints,
//     videosPointsImg,
//     followersPointsImg,
//     followingPointsImg
//   } = props;
//   return (
//     <View style={styles.defaultContainerStyle}>
//       <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
//         <View style={{ flexDirection: "row", alignItems: "center" }}>
//           <Avatar
//             rounded
//             size={"large"}
//             source={{
//               uri:
//                 "https://s3.amazonaws.com/uifaces/faces/twitter/ladylexy/128.jpg"
//             }}
//           />
//           <Text style={{ marginLeft: 10, fontSize: 15 }}>{profileName}</Text>
//         </View>
//         <View>
//           <Button
//             icon={<Icon name="arrow-right" size={10} color="white" />}
//             iconRight
//             title="Follow"
//           />
//         </View>
//       </View>
//       <View style={{ flexShrink: 1, marginTop: 8, margin: 5 }}>
//         <Text>{profileHighlights}</Text>
//       </View>
//       <View
//         style={{
//           //   width: "80%",
//           flexDirection: "row",
//           alignSelf: "center",
//           justifyContent: "space-evenly"
//         }}
//       >
//         <View style={{ flex: 1, alignItems: "center" }}>
//           <Text>{videos}</Text>
//           <Text>Videos</Text>
//         </View>
//         <View style={{ flex: 1, alignItems: "center" }}>
//           <Text>{followers}</Text>
//           <Text>Followers</Text>
//         </View>
//         <View style={{ flex: 1, alignItems: "center" }}>
//           <Text>{following}</Text>
//           <Text>Following</Text>
//         </View>
//       </View>
//       <View
//         style={{
//           //   width: "80%",
//           flexDirection: "row",
//           alignSelf: "center",
//           marginTop: 5,
//           justifyContent: "space-between"
//         }}
//       >
//         <View
//           style={{
//             flex: 1,
//             flexDirection: "row",
//             justifyContent: "center",
//             alignItems: "center"
//           }}
//         >
//           {props.videosPointsImg}
//           <Text style={{ marginLeft: 5 }}>{videosPoints}</Text>
//         </View>
//         <View
//           style={{
//             flex: 1,
//             flexDirection: "row",
//             alignItems: "center",
//             justifyContent: "center"
//           }}
//         >
//           {props.followersPointsImg}
//           <Text style={{ marginLeft: 5 }}>{followersPoints}</Text>
//         </View>
//         <View
//           style={{
//             flex: 1,
//             flexDirection: "row",
//             alignItems: "center",
//             justifyContent: "center"
//           }}
//         >
//           {props.followingPointsImg}
//           <Text style={{ marginLeft: 5 }}>{followingPoints}</Text>
//         </View>
//       </View>
//     </View>
//   );
// };

// export default ProfileHeader;

// export const styles = StyleSheet.create({
//   defaultContainerStyle: {
//     width: viewport.width,
//     display: "flex",
//     padding: 15
//   }
// });

// <View style={styles.header}>
// <View style={{ flexDirection: "row" }}>
//   <View style={{ flex: 0.25, marginBottom: 5 }}>
//     <Avatar
//       rounded
//       size="large"
//       source={{
//         uri:
//           "https://s3.amazonaws.com/uifaces/faces/twitter/ladylexy/128.jpg"
//       }}
//     ></Avatar>
//   </View>
//   <View
//     style={{
//       flex: 0.75,

//       marginBottom: 5,
//       marginRight: 15
//     }}
//   >
//     <View style={{ width: "80%", marginTop: 10 }}>
//       <View
//         style={{
//           flexDirection: "row",
//           justifyContent: "space-between"
//         }}
//       >
//         <View
//           style={{
//             flexDirection: "row"
//           }}
//         >
//           <Comments />
//           <Text style={{ marginLeft: 10 }}>0</Text>
//         </View>

//         <View
//           style={{
//             flexDirection: "row"
//           }}
//         >
//           <Comments />
//           <Text style={{ marginLeft: 10 }}>0</Text>
//         </View>
//       </View>
//       <View
//         style={{
//           flexDirection: "row",
//           justifyContent: "space-between",
//           marginTop: 10
//         }}
//       >
//         <View
//           style={{
//             flexDirection: "row"
//           }}
//         >
//           <Comments />
//           <Text style={{ marginLeft: 10 }}>0</Text>
//         </View>
//       </View>
//     </View>
//     <View style={{ flexDirection: "row" }}></View>
//   </View>
// </View>
// <View style={{ flex: 1, marginRight: 10 }}>
//   <Text style={{ flexShrink: 1 }}>
//     Welcome to #Crossfit challenge! Submit your best workout clipfor a
//     chance to win! Don't forget to tag your post and have fun
//   </Text>
// </View>
// </View>
