import React from 'react';
import { Button, ButtonProps, Image, Text } from 'react-native-elements';
import Icon from 'react-native-vector-icons/FontAwesome';
import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { colors, viewport, fontSizes } from '@styles/theme';
import { googleLogo, coinLogo } from '@assets/images';


interface IProps {
    number: string,
    prize:string
    onPress?: () => void;
}

const Prize = (props: IProps) => {

    const { number, onPress,prize } = props

    return (
        <TouchableOpacity style={styles.mainView} onPress={onPress}  >
            <Text style={styles.numberText}>{number}</Text>
            <View style={styles.prizeView}>
                <Image
                    source={coinLogo}
                    style={{ width: 20, height: 20 }}
                />
                <Text style={styles.prizeText}>{prize}</Text>
            </View>
        </TouchableOpacity>
    );
}

export default Prize;



export const styles = StyleSheet.create({

    mainView: {
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor:colors.white,
        borderRadius:10,
        padding:10,
    },
    numberText: {
        fontFamily: "OpenSans",
        fontSize: 20,
        fontWeight: "normal",
        fontStyle: "normal",
        letterSpacing: 0,
        color: colors.black
    },
    prizeView: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center'
    },
    prizeText: {
        fontFamily: "OpenSans",
        fontSize: fontSizes.f5,
        fontWeight: "300",
        fontStyle: "normal",
        letterSpacing: 0.35,
        color: colors.black,
        marginLeft:10
    }
});