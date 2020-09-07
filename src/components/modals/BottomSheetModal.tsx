import React, { Component, useState, useEffect } from "react";
import { View, ScrollView, StyleSheet } from "react-native";

import * as Animatable from "react-native-reanimated";

import { colors, viewport, fontSizes } from "@styles/theme";
import Modal from "react-native-modal";

/**
 * This component is used to open bottomsheet.
 *
 * @author Pooja Soni
 *
 */

interface IProps {
  isModalVisible: boolean;
  dismiss: () => void;
  maxHeight?: number;
  children: any;
}
interface IState {
  showModal: boolean;
}

const BottomSheetModal = (props: IProps) => {
  const {
    isModalVisible,
    dismiss,
    children,
    maxHeight = viewport.height * 0.8,
  } = props;

  return (
    <Modal
      isVisible={isModalVisible}
      style={styles.modalStyle}
      animationIn="slideInUp"
      animationOut="slideOutDown"
      animationInTiming={1000}
      animationOutTiming={1000}
      hideModalContentWhileAnimating={true}
      backdropTransitionInTiming={800}
      backdropTransitionOutTiming={1000}
      onBackdropPress={() => {
        dismiss();
      }}
    >
      <View style={[styles.animatableView, { maxHeight: maxHeight }]}>
        <ScrollView>{children}</ScrollView>
      </View>
    </Modal>
  );
};

export default BottomSheetModal;
const styles = StyleSheet.create({
  modalStyle: {
    padding: 0,
    margin: 0,
    height: "100%",
    width: "100%",
    backgroundColor: "transparent",
    justifyContent: "flex-end",
  },

  animatableView: {
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    paddingTop: 15,
    backgroundColor: colors.sheetBackground,
  },
});
