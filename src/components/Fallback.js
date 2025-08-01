import { Image, StyleSheet, Text, View } from 'react-native'

const Fallback = () => {
  return (
    <View style={{alignItems: "center"}}>
      <Image source={require("../../assets/todolist.png")} style={{height: 400, width: 400}}/>
      <Text>Start adding your task</Text>
    </View>
  )
}

export default Fallback

const styles = StyleSheet.create({})