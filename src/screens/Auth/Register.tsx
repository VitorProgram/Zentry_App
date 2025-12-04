import { NavigationProp, useNavigation } from "@react-navigation/native";
import { View } from "react-native";
import { Button, Text } from "react-native-paper";
import { RootStackParamList } from "../../@types/types";

const Register = () => {
    const navigation = useNavigation<NavigationProp<RootStackParamList>>()

    return (  
        <View>
            <Text>Register Screen</Text>

            <Button mode="contained" onPress={() => navigation.navigate("Home")}>
                Home
            </Button>
        </View>
    );
}
 
export default Register;