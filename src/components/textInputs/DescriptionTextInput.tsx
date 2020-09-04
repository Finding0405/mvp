import React, { useState } from 'react';
import { Input, InputProps } from "react-native-elements";
import { StyleSheet } from 'react-native';
import { viewport, colors, spaces } from '@styles/theme';


interface IProps extends InputProps{
    inputLabel: string;
    inputStyle?: Object;
    placeholder?: string;
    getFinalValue: (inputValue: string) => void;
    inputConntainerStyle?: Object;
    errorStyle?: Object;
}

const DescriptionTextInput = (props: IProps) => {

    const { inputConntainerStyle, inputLabel, getFinalValue, value, inputStyle, ...rest } = props;
    const [inputValue, setInputValue] = useState<string>(!!value ? value : '');
   
    return (
        <Input  {...rest}
                label={inputLabel}
                labelStyle={styles.defaultInputLabelStyle}
                
                containerStyle = {styles.defaultContainerStyle}

                inputStyle={[styles.defaultInputStyle, inputStyle]}
                inputContainerStyle={styles.defaultInputContainerStyle}
                value={inputValue}
                
                errorStyle={styles.defaultErrorStyle}
                onChangeText={(value) => setInputValue(value)}
                onEndEditing={() => getFinalValue(inputValue)}


                multiline={true}
                />
    );
}

export default DescriptionTextInput;

const styles = StyleSheet.create({

    defaultContainerStyle: {
        display: "flex",
        flexDirection: 'column',
        width: viewport.width*0.93,
        backgroundColor: colors.nWhite.white,

        paddingLeft: 0,
        paddingRight:0,
    },


    defaultInputContainerStyle: {
        height: 93,
        borderRadius: 10,
        borderStyle: "solid",
        borderWidth: 1,
        borderColor: colors.ngray.Gray,
    },

    defaultInputLabelStyle: {
        lineHeight: 22,
        fontFamily: "OpenSans",
        fontSize: 20,
        fontWeight: "300",
        fontStyle: "normal",
        letterSpacing: 0.44,
        color: colors.nblack.almostBlack,

        marginBottom: spaces.xxs,

    },

    defaultInputStyle: {
        fontFamily: "OpenSans",
        fontSize: 16,
        fontWeight: "300",
        fontStyle: "normal",
        letterSpacing: 0.35,
        color: colors.nblack.almostBlack,

        alignSelf: 'baseline',
    },

    defaultErrorStyle: {
        height: 0,
        padding:0,
        margin:0,
    }
});