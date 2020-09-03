
import React from 'react';
import { StyleSheet } from 'react-native';
import { colors, viewport } from '@styles/theme';
import { Image, ImageProps } from 'react-native-elements';


interface IProps extends ImageProps {
    imageStyle?: object;
}

export const VideoImage = (props: IProps) => {

    const {containerStyle, imageStyle, ...rest } = props;

    return (
        <Image  {...rest}
                containerStyle={[styles.defaultContainerStyle, containerStyle]}
                style={[styles.defaultImageStyle, imageStyle]}
                />
    );
}


export const styles = StyleSheet.create({

    defaultContainerStyle: {
        borderRadius: 10
    },
    defaultImageStyle: {
        width: 87,
        height: 140,      
    }
  });