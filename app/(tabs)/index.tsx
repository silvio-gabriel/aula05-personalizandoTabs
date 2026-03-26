import { View, Text, Image, ScrollView } from "react-native";
import styles from "../css/homeStyle";

export default function Home() {
    return (
        <ScrollView>
            <View style={styles.container}>
                <Text style={styles.titulo}>Tela Inicial</Text>
                <Text style={styles.texto}>Aqui estamos juntando View, Text e Tabs.</Text>
            </View>
        </ScrollView>
    );
}