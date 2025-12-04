import { NavigationProp, useNavigation } from "@react-navigation/native";
import { View } from "react-native";
import { Button, Text } from "react-native-paper";
import { RootStackParamList } from "../@types/types";

const Home = () => {
    const navigation = useNavigation<NavigationProp<RootStackParamList>>();

    return (  
        <View>
            <Text>This is Home Screen</Text>

            <Button mode="contained" onPress={() => navigation.navigate('Login')}>
                Press me
            </Button>
        </View>
    );
}
 
export default Home;