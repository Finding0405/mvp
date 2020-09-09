import React from 'react';
import { Button, ButtonProps, Image, Text, Avatar } from 'react-native-elements';
import Icon from 'react-native-vector-icons/FontAwesome';
import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { colors, viewport, fontSizes } from '@styles/theme';
import { googleLogo } from '@assets/images';


interface IProps {
    name: string,
    profileUrl: string,
    onPress?: () => void;
}

const ProfileWithText = (props: IProps) => {

    const { name, onPress, profileUrl } = props

    return (
        <View style={styles.mainView} >
            <Avatar
                rounded
                size={'medium'}
                source={{ uri: profileUrl }}
                title={name}
                onPress={onPress}
            />
            <Text style={styles.countStyle}>{name}</Text>
        </View>
    );
}

export default ProfileWithText;



export const styles = StyleSheet.create({

    mainView: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center'
    },
    countStyle: {
        fontFamily: "OpenSans",
        fontSize: fontSizes.f5,
        fontWeight: "normal",
        fontStyle: "normal",
        color: colors.white,
        marginLeft: 5
    },
    imgStyle: {
        width: 50,
        height: 50,
        borderRadius: 25,
        borderColor: colors.white,
        borderWidth: 1
    }

});