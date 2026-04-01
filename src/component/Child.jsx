import react from 'react';
import { View, Text } from 'react-native';
const Child = (props) => {
    console.log(props);    
    return(
        <View style={{color: 'red', backgroundColor: '#cccae9', width: '100%', height: 100, justifyContent: 'center', alignItems: 'center', borderRadius: 10}}>
            <Text style={{ color:'grey', fontFamily: 'math', fontSize: 16, fontWeight: 'bold'}}>This is My Child Component PropsData : {props.data}</Text>
        </View>
    );
}   
export default Child;