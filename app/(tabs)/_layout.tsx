
import { Ionicons } from "@expo/vector-icons";
import AntDesign from "@expo/vector-icons/build/AntDesign";
import { Color, Tabs } from "expo-router";

export default function TabsLayout() {
    return (
        <Tabs screenOptions={{
            tabBarStyle: {
                backgroundColor: '#1e293d',
                height: 100,
                display: "flex",
                alignItems: 'center',
                marginTop: 10
            },
            tabBarLabelStyle: {
                fontSize: 14,
                fontWeight: 'bold'
            },
            headerShown: true,
            tabBarActiveTintColor: '#ffff',
            tabBarInactiveTintColor: '#9ca3af',
        }}>
            <Tabs.Screen
                name="index"
                options={{
                    title: "Início",
                    tabBarIcon: ({ color }) => <AntDesign name="car" size={24} color={color} />,
                    tabBarBadge: 10
                }}
            />
            <Tabs.Screen
                name="add"
                options={{
                    title: "adicionar",
                    tabBarIcon: ({ color }) => <AntDesign name="plus" size={24} color={color} />,
                }}
            />
            <Tabs.Screen
                name="perfil"
                options={{
                    title: "Perfil",
                    tabBarIcon: ({ color }) => <Ionicons name="person" size={24} color={color} />
                }}
            />
        </Tabs>
    );
}