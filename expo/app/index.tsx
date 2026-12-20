import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { View } from "react-native";

import { T } from "@/components/kh/ui";
import { useThemeColors } from "@/lib/theme";

const logo = require("../assets/logo.png");

/** Launch: the mark and the name, then straight to the lists. */
export default function Launch() {
  const router = useRouter();
  const c = useThemeColors();

  useEffect(() => {
    const timer = setTimeout(() => router.replace("/browse"), 1100);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <View className="flex-1 items-center justify-center gap-inset bg-primary px-margin">
      <Image
        source={logo}
        accessibilityLabel="شعار خالدها"
        style={{ width: 132, height: 132, borderRadius: 66, borderWidth: 3, borderColor: c.gold }}
        contentFit="cover"
      />
      <T variant="brand" align="center" className="text-[40px] leading-[64px]">
        خالدها
      </T>
      <T variant="body" align="center" className="text-primary-foreground">
        حرفيو حمص وتقنيوها الموثوقون
      </T>
    </View>
  );
}
