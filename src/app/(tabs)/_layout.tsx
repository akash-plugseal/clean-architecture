import { Tabs } from "expo-router";
import { StyleSheet } from 'react-native';

const TabLayout = () => {
    return (
        <Tabs>
            <Tabs.Screen name="home" options={{ title: "Home" }} />
            <Tabs.Screen name="profile" options={{ title: "Profile" }} />
        </Tabs>

    )
}

export default TabLayout

const styles = StyleSheet.create({})