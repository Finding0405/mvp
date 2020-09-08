import React from "react";
import { Button } from "react-native-elements";
import Icon from "react-native-vector-icons/FontAwesome";
import { StyleSheet, View } from "react-native";
import { colors, viewport } from "@styles/theme";
import { CommonImage } from "@components/images";
import { addIcon, editIcon } from "@assets/images";
import { TouchableOpacity } from "react-native-gesture-handler";

interface IProps {
    isAdd: boolean,
    onAddPress: () => void,
    onEditPress: () => void
}

const AddEditIcon = (props: IProps) => {
    const { isAdd, onAddPress, onEditPress } = props;
    return (
        <View >
            {isAdd ? <TouchableOpacity onPress={onAddPress}>
                <CommonImage
                    source={addIcon}
                    imageStyle={{ width: 25, height: 25 }}
                /></TouchableOpacity> :
                <TouchableOpacity onPress={onEditPress}>  <CommonImage
                    source={editIcon}
                    imageStyle={{ width: 25, height: 25 }}
                /></TouchableOpacity>}
        </View>

    );
};

export default AddEditIcon;

export const styles = StyleSheet.create({
    defaultButtonStyle: {
        width: viewport.width * 0.925,
        height: 64,
        borderRadius: 20,
        shadowColor: "rgba(0, 0, 0, 0.5)",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowRadius: 4,
        shadowOpacity: 1,

        marginTop: 8,
        marginBottom: 8,
    },
    defaulTtitleStyle: {
        fontFamily: "OpenSans",
        fontSize: 24,
        fontWeight: "normal",
        fontStyle: "normal",
        letterSpacing: 0.53,
        textAlign: "center",
        color: "#f5f5f7",
    },
});
