import { View, Text } from 'react-native'
import React, { useState } from 'react'
import {Button} from 'react-native';

const JSX = () => {
    let [textContent, setTextContent] = useState("JavaScriptXtension");
    const UpdateContent = () => {
        setTextContent("JSX IS Not JavaScriptXml, JSX Is"+ textContent);
    };
  return (
    <View style={{color: 'red', backgroundColor: 'yellow', width: '100%', height: 100, justifyContent: 'center', alignItems: 'center', borderRadius: 10}}>
    <Text style = {{color: 'red', fontSize: 20, fontWeight: 'bold' }}>{textContent}</Text>
      <Button title = "PressMe For Details" color = "Green" onPress={UpdateContent}/>
    </View>
  )
}

export default JSX