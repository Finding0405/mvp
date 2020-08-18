
import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { colors, viewport } from '@styles/theme';
import { TextProps } from 'react-native-elements';



interface IProps extends TextProps {
    children: string;
    style?: Object;
}


export const Input1 = (props: IProps) => {
    const { style, ...rest} = props;
    return (
        <Text {...rest}  style={[styles.defaultInput1, style]}>{props.children}</Text>
    );
}


export const Input1Black = (props: IProps) => {
    const { style, ...rest } = props;

    return (
        <Input1 {...rest}  style={[styles.defaultInput1Black, style]}>{props.children}</Input1>
    );
}


export const Input1Gray = (props: IProps) => {
    const { style, ...rest} = props;

    return (
        <Input1 {...rest} style={[styles.defaultInput1Gray, style]} >{props.children}</Input1>
    );
}


const styles = StyleSheet.create({
    defaultInput1: {      
        fontFamily: "OpenSans",
        fontSize: 16,
        fontWeight: "300",
        fontStyle: "normal",
        letterSpacing: 0.35,    
    },
    defaultInput1Black: {
        color: colors.nblack.almostBlack,
    },
    defaultInput1Gray: {
        color: colors.ngray.Gray,
    }
  });