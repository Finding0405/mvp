import React, { useState } from 'react';
import { StyleSheet } from 'react-native';
import { CountryCode } from 'react-native-country-picker-modal/lib/types';
import CountryPicker from 'react-native-country-picker-modal'


interface IProps1 {
    countryCode: CountryCode;
    onSelect: (data: any) => void;
    onCloseModal: () => void;
    visible: boolean;
}

const CountryPickerModal = (props: IProps1) => {

    const { countryCode, onSelect, onCloseModal, visible } = props;

    return (
        <CountryPicker countryCode={countryCode}
                        withModal
                        withFilter
                        withFlagButton={false}
                        onSelect={onSelect}
                        onClose={onCloseModal}
                        withCallingCode
                        visible = {visible}
                        />
    );
}

export default CountryPickerModal;