
import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { colors, viewport } from '@styles/theme';


interface IProps {
    children: string;
    style?: Object;
}


export const H2 = (props: IProps) => {
    const { style } = props;
    return (
        <Text style={[styles.defaultH2, style]}>{props.children}</Text>
    );
}


export const H2Black = (props: IProps) => {
    const { style } = props;

    return (
        <H2 style={[styles.defaultH2Black, style]}>{props.children}</H2>
    );
}


export const H2Blue = (props: IProps) => {
    const { style } = props;

    return (
        <H2 style={[styles.defaultH2Blue, style]}>{props.children}</H2>
    );
}


const styles = StyleSheet.create({
    defaultH2: {      
        fontFamily: "OpenSans",
        fontSize: 20,
        fontWeight: "normal",
        fontStyle: "normal",
        letterSpacing: 0.44,        
    },
    defaultH2Black: {
        color: colors.nblack.almostBlack,
    },
    defaultH2Blue: {
        color: colors.nblue.rizeBlue,
    }
  });