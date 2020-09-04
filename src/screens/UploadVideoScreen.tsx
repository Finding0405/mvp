import React from "react";
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
  Text,
} from "react-native";
import { connect } from "react-redux";

import { colors, viewport, spaces } from "@styles/theme";
import { ScreenHeader } from "@components/headers";
import { Header } from "react-native-elements";
import { SafeAreaContext, SafeAreaView } from "react-native-safe-area-context";
import { ScreenContainer } from "@components/containers";
import { PrimaryTextInput, TextAreaInput, DescriptionTextInput } from "@components/textInputs";
import { VideoImage } from "@components/images";
import { PrimaryButton } from "@components/buttons";
import OutlineButton from "@components/buttons/OutlineButton";

interface IProps {}
interface IState {}

export const mapStateToProps = (state: any) => {
  return {};
};

export const mapDispatchToProps = (dispatch: any) => {
  return {};
};

export class UploadVideoScreen extends React.Component<IProps, IState> {

  public render() {

    return (
     <ScreenContainer>
         <ScreenHeader  headerCenterTitle={"Video Upload"}
                        rightComponent={<View />}
                         /> 
         {this.renderVideoIconWithDescription()}
         <PrimaryButton  title={'Post'}
                         
                        />
         <OutlineButton  title={'Create Challenge'}
                        />   

          <PrimaryTextInput inputLabel={'Title'} placeholder={'Input'} getFinalValue={()=>{}} value={'anc'}/>
          <View style={{height: spaces.xl}} />
          <DescriptionTextInput inputLabel={'Description'} placeholder={'Input'} getFinalValue={()=>{}}/>
       </ScreenContainer>
    );
  }




  private renderVideoIconWithDescription = () => {


    return (
      <View
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "flex-start",
         
          flex: 1,
          flexWrap: "nowrap",

          paddingLeft: spaces.s,
          paddingRight: spaces.s,

          paddingTop: spaces.s,
          borderTopWidth: 1,
          borderTopColor: '#000000',

          paddingBottom: spaces.s,
          borderBottomWidth: 1,
          borderBottomColor: '#000000',

          marginBottom: spaces.xs,
        }}
      >
        <TextAreaInput
          placeholder={"Add a caption for your video."}
          getFinalValue={(value) => {
            console.log("Text input value", value);
          }}
          multiline={true}
          containerStyle={{
            flex: 0.77,
          }}
        />

        <VideoImage
          source={{
            uri:
              "https://mk0avinashchand4q31v.kinstacdn.com/wp-content/uploads/2017/09/ONLINE-BUSINESS-IDEAS-WITH-LOW-INVESTMENT.jpg",
          }}
          containerStyle={{
            flex: 0.33,
          }}
        />
      </View>
    );
  };


}

export default connect(mapStateToProps, mapDispatchToProps)(UploadVideoScreen);

const styles = StyleSheet.create({

});
