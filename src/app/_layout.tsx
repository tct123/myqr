import { DarkTheme, DefaultTheme, Icon, Label, ThemeProvider, useTheme } from 'expo-router';
import { NativeTabs } from 'expo-router/native-tabs';
import { useColorScheme } from 'react-native';
// import * as Symbol from "expo-symbols";
// import { useEffect, useState } from 'react';
// import { ImageSourcePropType, useColorScheme } from 'react-native';


export default function RootLayout() {
  /* const [icons, setIcons] = useState<{
    qrCodeIcon?: ImageSourcePropType | null;
    qrCodeIconEdit?: ImageSourcePropType | null;
    search?: ImageSourcePropType | null;
  }>({});
  useEffect(() => {
    async function loadIcons() {
      const [qrCodeIcon, qrCodeIconEdit, search] = await Promise.all([
        Symbol.unstable_getMaterialSymbolSourceAsync('qr_code', 27, "#007AFF"),
        Symbol.unstable_getMaterialSymbolSourceAsync('qr_code_2_add', 27, "#007AFF"),
        Symbol.unstable_getMaterialSymbolSourceAsync('qr_code_2_add', 27, "#007AFF"),
      ]);
      setIcons({ qrCodeIcon, qrCodeIconEdit, search });
    }
    loadIcons()
  }) */
  // src={icons.qrCodeIcon}
  // src={icons.qrCodeIconEdit}
  // src={icons.search}

  const theme = useTheme();
  const colorTheme = useColorScheme();
  return (
    <ThemeProvider value={colorTheme === "dark" ? DarkTheme : DefaultTheme}>
      <NativeTabs
        tintColor={theme.colors.primary}
        blurEffect='systemDefault'
      >
        <NativeTabs.Trigger name="home" >
          <Label>Scan</Label>
          <Icon sf={"qrcode"} md={"qr_code"} />
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="generate">
          <Label>Generate</Label>
          <Icon sf={"note"} md={"note"} />
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="course" role='search' >
          <Label>Course</Label>
          <Icon sf={"loupe"} md={"search"} />
        </NativeTabs.Trigger>
      </NativeTabs>
    </ThemeProvider>
  );
}
