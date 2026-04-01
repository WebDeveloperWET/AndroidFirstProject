import react from 'react'; 
import { View, Text } from 'react-native';
import { Button } from 'react-native';
const FirstComponent = () => {
    return(
        <View style = {{color: 'red', backgroundColor: 'yellow', width: '100%', height: 100, justifyContent: 'center', alignItems: 'center', borderRadius: 10}}>
            <Text style={{color: 'white', fontSize: 20, fontWeight: 'bold'}}>This is My FirstComponent </Text>
            <Button title="Press Me" color="red" onPress={() => alert('Button pressed!')}/>
        </View>
    );
}
export default FirstComponent;