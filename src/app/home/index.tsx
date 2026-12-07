import { Button, Host, Text } from "@expo/ui";
import { CameraView, useCameraPermissions } from "expo-camera";
import * as Haptics from 'expo-haptics';
import * as Linking from 'expo-linking';
import { useTheme } from "expo-router";
import { useState } from "react";
import { Alert, StyleSheet } from "react-native";
import { Overlay } from "../../components/overlay";

export default function Home() {
  const theme = useTheme();
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState<boolean>(false)
  if (!permission) {
    // Camera permissions are still loading.
    return <Host />;
  }
  if (!permission.granted) {
    // Camera permissions are not granted yet.
    return (
      <Host style={styles.container}>
        <Text textStyle={{ color: theme.colors.text?.toString() }}>We need your permission to show the camera</Text>
        <Button onPress={requestPermission} label="Grant permission" />
      </Host>
    );
  }

  return (
    <>
      <CameraView
        style={styles.container}
        barcodeScannerSettings={{
          barcodeTypes: ["qr"]
        }}
        onBarcodeScanned={
          (data) => {
            if (!scanned) {
              Haptics.impactAsync();
              setScanned(true);
              Alert.alert(
                "Result",
                data.data,
                [
                  {
                    text: "Exit",
                    onPress: () => {
                      setScanned(false)
                    }
                  }, {
                    text: "open",
                    onPress: () => {
                      try {
                        Linking.openURL(data.data)
                      } catch {
                        console.log("")
                      }
                      setScanned(false)
                    }
                  }])
            }
          }
        }
      />
      <Overlay />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  message: {
    textAlign: 'center',
    paddingBottom: 10,
  }
});
