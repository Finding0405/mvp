import React, { useState } from 'react';
import { Input, InputProps } from "react-native-elements";
import Icon from 'react-native-vector-icons/FontAwesome';
import { StyleSheet } from 'react-native';
import { viewport } from '@styles/theme';

interface IProps extends InputProps{
    placeholder?: string;
    style?: Object;
    errorStyle?: Object;
    getFinalValue: (inputValue: string) => void;
}

const PrimaryTextInput = (props: IProps) => {

    const { getFinalValue } = props;

    const [inputValue, setInputValue] = useState<string>('');

    const { style, ...rest } = props;
    return (
        <Input  {...rest}
                containerStyle={[styles.defaultStyle, style]}
                value={inputValue}
                onChangeText={(value) => setInputValue(value)}
                onEndEditing={() => getFinalValue(inputValue)}
                
                />
    );
}

export default PrimaryTextInput;

const styles = StyleSheet.create({

    defaultStyle: {
        width: viewport.width*0.8,
        // marginLeft: 16,
        // marginStart: 16,
        minWidth: 0, 
    }
});