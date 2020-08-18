
import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { colors, viewport } from '@styles/theme';


const otpPinCount = 6;

interface IProps {
    children: string;
    style?: Object;
}


export const H1 = (props: IProps) => {
    const { style } = props;
    return (
        <Text style={[styles.defaultH1, style]}>{props.children}</Text>
    );
}


export const H1Black = (props: IProps) => {
    const { style } = props;

    return (
        <H1 style={[styles.defaultH1Black, style]}>{props.children}</H1>
    );
}


export const H1Blue = (props: IProps) => {
    const { style } = props;

    return (
        <H1 style={[styles.defaultH1Blue, style]}>{props.children}</H1>
    );
}


const styles = StyleSheet.create({
    defaultH1: {      
        fontFamily: "OpenSans",
        fontSize: 24,
        fontWeight: "600",
        fontStyle: "normal",
        lineHeight: 40,
        letterSpacing: 0.53,
        
    },
    defaultH1Black: {
        color: colors.nblack.almostBlack,
    },
    defaultH1Blue: {
        color: colors.nblue.rizeBlue,
    }
  });