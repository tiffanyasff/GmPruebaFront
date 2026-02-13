// import { Text, View } from "react-native";

// export default function Index() {
//   return (
//     <View
//       style={{
//         flex: 1,
//         justifyContent: "center",
//         alignItems: "center",
//       }}
//     >
//       <Text>Edit app/index.tsx to edit this screen.</Text>
//     </View>
//   );
// }

import { Redirect } from "expo-router";

export default function Index() {
  // Por ahora siempre enviamos al login
  // Luego podrás validar sesión aquí
  return <Redirect href="/auth/login" />;
}
