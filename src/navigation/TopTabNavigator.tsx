import { viewport } from "@styles/theme";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
const Tab = createMaterialTopTabNavigator();

interface IProps {
  firstTabName: String;
  secondTabName: String;
  firstComponent: any;
  secondComponent: any;
}

const TopTabNavigation = (props: IProps) => {
  const {
    firstTabName,
    secondTabName,
    firstComponent,
    secondComponent,
    ...rest
  } = props;
  return (
    <Tab.Navigator>
      <Tab.Screen name={firstTabName} component={props.firstComponent} />
      <Tab.Screen name={secondTabName} component={props.secondComponent} />
    </Tab.Navigator>
  );
};

export default TopTabNavigation;
