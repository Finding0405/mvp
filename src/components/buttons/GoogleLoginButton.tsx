import React from 'react';
import { Button, ButtonProps } from 'react-native-elements';
import Icon from 'react-native-vector-icons/FontAwesome';
import { StyleSheet, TouchableOpacity, View, Text } from 'react-native';
import { colors, viewport } from '@styles/theme';
import { CommonImage } from '@components/images';
import { googleLogo } from '@assets/images';
import { SmallText1, SmallText1Black } from '@components/texts';


interface IProps {
    onPressed: () => void;

}

const GoogleLoginButton= (props: IProps) => {

    const { onPressed, ...rest } = props;
    return (
        <TouchableOpacity onPress={onPressed} 
                          >
              <View style={styles.defaultContainerStyle}>
                <CommonImage  source={googleLogo}
                              imageStyle={styles.defaultImageStyle}
                              />
                <SmallText1Black style={styles.defaultTextStyle}>{'Login with Google'}</SmallText1Black >
              </View>
        </TouchableOpacity>
      );
}

export default GoogleLoginButton;





export const styles = StyleSheet.create({

    defaultContainerStyle: {
        width: 183,
        height: 42,
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 3,
        borderStyle: "solid",
        borderWidth: 1,
        borderColor: colors.nblack.almostBlack,
        padding: 5
    },
    defaultImageStyle: {
        width: 32,
        height: 32.7,

    },
    defaultTextStyle: {
        marginLeft: 10,
    }


});