import React from 'react';
import {View, Text, Image} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

const Boat = ({name,description,picture})=> {
    return (
        <View style={{marginTop:50}}>
            <View style={{marginLeft: 5}}>
                <View style={{flexDirection: 'row'}}>
                    <Ionicons name='boat' size={40} color='darkblue' />
                    <Text style={{fontSize: 24, fontWeight: 'bold', marginLeft: 10, marginTop: 5, textTransform: 'uppercase'}}>{name}</Text>
                </View>
                <Text>{description}</Text>
            </View>
            <Image source={picture}
                   style={{width:400,height:300}}/>
        </View>
    );
};

export default Boat;