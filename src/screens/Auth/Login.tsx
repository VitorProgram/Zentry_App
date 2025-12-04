import { useEffect, useState } from "react";
import { Image, StyleSheet, View, Platform, KeyboardAvoidingView } from "react-native";
import { Button, Text, TextInput } from "react-native-paper";

const Login = () => {
    const [isDisabled, setIsDisabled] = useState<boolean>(true)
    const [email, setEmail] = useState<string>("")
    const [password, setPassword] = useState<string>("")
    const [showedPassword, setShowedPassword] = useState<boolean>(false)

    const toggleShowedPassword = () => {
        setShowedPassword(prev => !prev)        
    }
    
    useEffect(() => {
        if (email !== "" && password !== "") {
            setIsDisabled(false);
        } else {
            setIsDisabled(true);
        }
    }, [email, password]);

    return (
        // Componente que manipula o keyboard
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={style.container} 
        >
            <View style={style.innerContainer}>
                <Image
                    source={require('../../assets/images/Logo.png')}
                    style={{ width: 80, height: 80 }}
                />

                <Text style={style.title}>Login</Text>

                <View style={style.buttonsContainer}>
                    <TextInput
                        label="E-mail"
                        value={email}
                        onChangeText={setEmail}
                        mode="outlined"
                        keyboardType="email-address" 
                        style={style.input}
                        activeOutlineColor="#4E5B92"
                    />

                    <TextInput
                        label="Password"
                        secureTextEntry={showedPassword}
                        mode="outlined"
                        value={password}
                        onChangeText={setPassword}
                        right={<TextInput.Icon onPress={() => toggleShowedPassword()} icon={showedPassword ? "eye-off" : "eye"} />}
                        style={style.input}
                        activeOutlineColor="#4E5B92"
                    />

                    <Button mode="contained" disabled={isDisabled}>
                        Entrar
                    </Button>

                    <Button mode="text" textColor="#4E5B92">
                        Esqueci minha senha
                    </Button>
                </View>
            </View>
        </KeyboardAvoidingView>
    );
}

const style = StyleSheet.create({
    container: {
        flex: 1, 
    },
    innerContainer: {
        padding: 16,
        gap: 24,
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    title: {
        textAlign: "center",
        fontSize: 24,
    },
    input: {
        backgroundColor: "transparent",
        height: 56
    },
    buttonsContainer: {
        gap: 16,
        width: "100%",
    },

})

export default Login;