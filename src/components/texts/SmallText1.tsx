
import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { colors, viewport } from '@styles/theme';
import { TextProps } from 'react-native-elements';



interface IProps extends TextProps {
    children: string;
    style?: Object;
}


export const SmallText1 = (props: IProps) => {
    const { style, ...rest} = props;
    return (
        <Text {...rest}  style={[styles.defaultSmallText1, style]}>{props.children}</Text>
    );
}


export const SmallText1Black = (props: IProps) => {
    const { style, ...rest } = props;

    return (
        <SmallText1{...rest}  style={[styles.defaultSmallText1Black, style]}>{props.children}</SmallText1>
    );
}


export const SmallText1White = (props: IProps) => {
    const { style, ...rest} = props;

    return (
        <SmallText1 {...rest} style={[styles.defaultSmallText1White, style]} >{props.children}</SmallText1>
    );
}


const styles = StyleSheet.create({
    defaultSmallText1: {      
        fontFamily: "OpenSans",
        fontSize: 12,
        fontWeight: "normal",
        fontStyle: "normal",
        letterSpacing: 0.27,
    },
    defaultSmallText1Black: {
        color: colors.nblack.almostBlack,
    },
    defaultSmallText1White: {
        color: colors.nWhite.white,
    }
  });