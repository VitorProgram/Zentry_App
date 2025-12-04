import { NavigationProp, useNavigation } from "@react-navigation/native";
import { Image, StyleSheet, View } from "react-native";
import { Button, Text } from "react-native-paper";
import { RootStackParamList } from "../@types/types";

const Home = () => {
    const navigation = useNavigation<NavigationProp<RootStackParamList>>()

    return (  
        <View style={style.container}>
            <View style={{ alignItems: "center", gap: 24 }}>
                <Image
                    source={require('./../assets/images/Logo.png')}
                    style={{ width: 80, height: 80 }}
                />

                <View style={{ gap: 8 }}>
                    <Text style={style.title}>
                        É hora de controlar suas{"\n"}
                        finanças!
                    </Text>

                    <Text style={style.description}>
                        Crie sua conta e acompanhe seu dinheiro de{"\n"}
                        forma prática e inteligente.
                    </Text>
                </View>
            </View>

            <View style={style.buttonsContainer}>
                <Button mode="contained" icon="gmail" style={style.emailButton} onPress={() => navigation.navigate("Login")}>
                    Continuar com email
                </Button>

                <Button mode="outlined" icon="google" style={style.googleButton} textColor="#4E5B92">
                    Continuar com o Google
                </Button>

                <Button style={{ height: 40 }} mode="text" textColor="#4E5B92" onPress={() => navigation.navigate("Register")}>
                    Ainda não tenho cadastro
                </Button>
            </View>
        </View>
    );
}
 
const style = StyleSheet.create({
    container: {
        padding: 16,
        gap: 48,
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    title: {
        textAlign: "center",
        fontSize: 24,
    },
    description: {
        textAlign: "center",
        fontSize: 14
    },
    buttonsContainer: {
        gap: 8,
        width: "100%",
    },
    emailButton: {
        backgroundColor: "#4E5B92",
        height: 40,
    },
    googleButton: {
        height: 40,
        borderColor: "#4E5B92"
    }
})

export default Home;