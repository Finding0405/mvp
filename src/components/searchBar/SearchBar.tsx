import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { viewport, colors, fontSizes } from '@styles/theme';
import { SearchBar, SearchBarProps } from "react-native-elements";
interface IProps extends SearchBarProps {

}

export default function SearchBarComponent(props: IProps): React.ReactElement {
    const { onChangeText, value, placeholder,containerStyle ,inputContainerStyle,inputStyle} = props;

    return (
        <SearchBar
            containerStyle={[styles.containerStyles,containerStyle]}
            inputContainerStyle={[styles.inputContainerStyle,inputContainerStyle]}
            inputStyle={[styles.inputStyle,inputStyle]}
            placeholder={placeholder}
            onChangeText={onChangeText}
            value={value}
        />
    );
}

const styles = StyleSheet.create({
    containerStyles: {
        backgroundColor: colors.offWhiteBG,
        borderTopColor: colors.offWhiteBG,
        borderBottomColor: colors.offWhiteBG,
    },
    inputContainerStyle: {
        borderRadius: 30,
        borderWidth: 1,
        borderColor: '#6f6e6e',
        backgroundColor: colors.offWhiteBG,
        borderBottomWidth: 1,
        height:35
    },
    textStyles: {
        fontFamily: 'OpenSans-Bold',
        fontSize: 15,
        lineHeight: 20,
        color: colors.white,
        textAlign: 'center',
    },
    inputStyle:{
        fontSize:fontSizes.f4
    }
    
});
