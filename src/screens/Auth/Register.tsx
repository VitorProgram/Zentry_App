import { NavigationProp, useNavigation } from "@react-navigation/native";
import { View } from "react-native";
import { Button, Text } from "react-native-paper";
import { RootStackParamList } from "../../@types/types";

const Register = () => {
    const navigation = useNavigation<NavigationProp<RootStackParamList>>()

    return (  
        <View>
            <Text>This is register screen</Text>

            <Button onPress={() => navigation.navigate("Login")}>
                Ir para Login
            </Button>
        </View>
    );
}

export default Register;