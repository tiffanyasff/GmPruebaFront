// import { ActionButton } from "./ActionButton";
// // import { CourseCard } from "@/components/home/CourseCard";
// // import { LocationCard } from "@/components/home/LocationCard";
// import { BookOpen, Clock, Flag, Handshake } from "lucide-react-native";
// import { Image, ScrollView, Text, View } from "react-native";

// import homeHero from "../assets/images/home-hero.png";
// import styles from "./home.styles";

// export default function HomeScreen() {
//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       {/* HERO */}
//       <View style={styles.heroContainer}>
//         <Image source={homeHero} style={styles.heroImage} />

//         <View style={styles.heroOverlay} />

//         <View style={styles.heroButtons}>
//           <ActionButton icon={Clock} label={"home.teeTimes"} />

//           <ActionButton icon={Flag} label={"home.joinMatch"} />

//           <ActionButton icon={Handshake} label={"home.findGolfmates"} />

//           <ActionButton icon={BookOpen} label={"home.learn"} />
//         </View>
//       </View>

//       {/* BANNER */}
//       <View style={styles.banner}>
//         <Text style={styles.bannerTitle}>{"home.springTournament"}</Text>

//         <Text style={styles.bannerSubtitle}>{"home.joinChampionship"}</Text>

//         <Text style={styles.bannerButton}>{"common.learnMore"}</Text>
//       </View>

//       {/* COURSES */}
//       {/* <View style={styles.sectionHeader}>
//         <Text style={styles.sectionTitle}>{"home.suggestedClubs"}</Text>

//         <Text style={styles.link}>{"common.seeAll"}</Text>
//       </View>

//       {loadingCourses ? (
//         <ActivityIndicator size="small" color="#22c55e" />
//       ) : (
//         courses.map((course) => <CourseCard key={course.id} course={course} />)
//       )}

//       {/* LOCATION
//       <LocationCard />
//        */}
//     </ScrollView>
//   );
// }
