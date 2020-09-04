import React from "react";
import { StyleSheet, ScrollView } from "react-native";
import { colors, viewport } from "@styles/theme";
import { SafeAreaView } from "react-native-safe-area-context";

interface IProps {
  children: any;
}

const ScreenContainer = (props: IProps) => {
  const { children } = props;
    console.log("children ", children)
  return (
     <SafeAreaView style={{flex: 1 }}>
        <ScrollView
        style={styles.defaultContainerStyle}
        contentContainerStyle={styles.defaultContentContainerStyle}
        showsVerticalScrollIndicator={false}
        scrollEnabled={false}
        keyboardShouldPersistTaps={"handled"}
        keyboardDismissMode={"interactive"}
        >
        {children}
        </ScrollView>
     </SafeAreaView> 
  );
};

export default ScreenContainer;

const styles = StyleSheet.create({
  defaultContainerStyle: {
    display: "flex",
    flexDirection:'column',  
    flex: 1,
    backgroundColor: colors.backgroundGray,
  },
  defaultContentContainerStyle: {   
    alignItems: 'center',
    // paddingLeft: 10,
    // paddingRight: 10,
  },
});
