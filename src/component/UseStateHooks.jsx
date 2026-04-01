import { View, Text } from 'react-native';
import React, { useState } from 'react';
import { Button } from 'react-native';

const UseStateHook = () => {
  let [count, updateCount] = useState(0);
  const UpdateCount = () =>{
    updateCount(count + 2);
  }
  return (
    <View>
      <Text style = {{ fontSize: 30, fontWeight: 'bold', color: 'Blue'}}>Count : {count}</Text>
      <Button title = "IncreaseCount" color = "blue" onPress ={()=> UpdateCount()} />
    </View>
  )
}

export default UseStateHook