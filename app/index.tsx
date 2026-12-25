import { useEffect, useRef, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { LinearGradient } from "expo-linear-gradient";
import Svg, { Path } from "react-native-svg";

const METRICS = [
  ["SPEED", "28.4", "km/h"],
  ["DISTANCE", "6.42", "km"],
  ["POWER", "142", "W"],
  ["CADENCE", "86", "rpm"],
];

export default function RideScreen() {
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (running) {
      timer.current = setInterval(() => setElapsed((value) => value + 1), 1000);
    } else if (timer.current) {
      clearInterval(timer.current);
      timer.current = null;
    }
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [running]);

  const minutes = Math.floor(elapsed / 60).toString().padStart(2, "0");
  const seconds = (elapsed % 60).toString().padStart(2, "0");

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.world}>
        <View style={styles.sky} />
        <View style={styles.sun} />
        <View style={styles.hillFar} />
        <View style={styles.hillNear} />
        <View style={styles.ground} />
        <View style={styles.road}><View style={styles.roadLine} /></View>
        <View style={styles.riderShadow} />
        <View style={styles.rider}><View style={styles.wheelRear} /><View style={styles.wheelFront} /><View style={styles.frame} /><View style={styles.handlebar} /><View style={styles.riderBody} /><View style={styles.riderHead} /></View>
        <View style={styles.treeA} /><View style={styles.treeB} /><View style={styles.treeC} /><View style={styles.treeD} />
      </View>

      <SafeAreaView style={styles.overlay} edges={["top", "left", "right"]}>
        <View style={styles.topRow}>
          <View style={styles.brand}><View style={styles.brandMark}><Text style={styles.brandMarkText}>F</Text></View><Text style={styles.brandText}>fitbike</Text></View>
          <View style={styles.routeName}><View style={styles.liveDot} /><Text style={styles.routeLabel}>FREE RIDE  /  WHISPERING PINES</Text></View>
          <View style={styles.avatar}><Text style={styles.avatarText}>C</Text></View>
        </View>

        <View style={styles.metricsRow}>
          {METRICS.map(([label, value, unit]) => (
            <View key={label} style={styles.metric}><Text style={styles.metricLabel}>{label}</Text><Text style={styles.metricValue}>{running ? value : label === "DISTANCE" ? "0.00" : "—"}<Text style={styles.metricUnit}> {unit}</Text></Text></View>
          ))}
          <View style={styles.metric}><Text style={styles.metricLabel}>RIDE TIME</Text><Text style={styles.metricValue}>{minutes}:{seconds}</Text></View>
        </View>

        <View style={styles.routeCard}>
          <Text style={styles.cardEyebrow}>YOUR ROUTE</Text>
          <Text style={styles.cardTitle}>Whispering Pines</Text>
          <View style={styles.routeMeta}><Text style={styles.routeMetaText}>12.8 km</Text><Text style={styles.routeMetaText}>124 m climb</Text></View>
          <Svg width="100%" height={58} viewBox="0 0 280 58"><Path d="M0 48 C20 43 24 27 43 34 S72 44 91 28 S116 20 132 30 S159 40 178 18 S208 25 224 13 S255 27 280 7" fill="none" stroke="#D8FF73" strokeWidth="3" /></Svg>
          <Text style={styles.difficulty}>● ROLLING HILLS</Text>
        </View>

        <View style={styles.bottomRow}>
          <View><View style={[styles.statusDot, running && styles.statusActive]} /><Text style={styles.statusTitle}>{running ? "Ride in progress" : "Ready when you are"}</Text><Text style={styles.statusSub}>{running ? "Enjoy the ride" : "Your world is waiting"}</Text></View>
          <Pressable style={({ pressed }) => [styles.rideButton, pressed && styles.pressed]} onPress={() => setRunning((value) => !value)}><Text style={styles.rideButtonText}>{running ? "Ⅱ  Pause ride" : "▶  Start riding"}</Text></Pressable>
        </View>
      </SafeAreaView>
      <LinearGradient colors={["transparent", "rgba(8,13,11,0.35)"]} style={StyleSheet.absoluteFill} pointerEvents="none" />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,backgroundColor:"#9CB7A5"},world:{...StyleSheet.absoluteFillObject,overflow:"hidden"},sky:{position:"absolute",top:0,left:0,right:0,height:"58%",backgroundColor:"#A8C5B7"},sun:{position:"absolute",top:"10%",right:"16%",width:58,height:58,borderRadius:29,backgroundColor:"#F2EFD0",opacity:.75},hillFar:{position:"absolute",left:-120,bottom:"28%",width:"75%",height:"35%",borderTopRightRadius:320,backgroundColor:"#819D86",transform:[{rotate:"-4deg"}]},hillNear:{position:"absolute",right:-80,bottom:"25%",width:"66%",height:"32%",borderTopLeftRadius:300,backgroundColor:"#718F76",transform:[{rotate:"5deg"}]},ground:{position:"absolute",left:0,right:0,bottom:0,height:"48%",backgroundColor:"#66805F"},road:{position:"absolute",left:"35%",bottom:-120,width:"34%",height:"70%",backgroundColor:"#38423F",transform:[{rotate:"-9deg"}],borderTopLeftRadius:220,borderTopRightRadius:220},roadLine:{position:"absolute",left:"50%",top:-80,bottom:-20,width:3,backgroundColor:"rgba(240,244,215,.5)"},riderShadow:{position:"absolute",bottom:"23%",left:"48%",width:120,height:18,borderRadius:60,backgroundColor:"rgba(20,32,24,.28)"},rider:{position:"absolute",bottom:"25%",left:"48%",width:120,height:150},wheelRear:{position:"absolute",left:2,bottom:10,width:62,height:62,borderWidth:6,borderColor:"#18201D",borderRadius:31},wheelFront:{position:"absolute",right:-5,bottom:10,width:62,height:62,borderWidth:6,borderColor:"#18201D",borderRadius:31},frame:{position:"absolute",left:38,bottom:43,width:48,height:8,backgroundColor:"#D8FF73",transform:[{rotate:"-25deg"}]},handlebar:{position:"absolute",right:8,bottom:70,width:42,height:6,backgroundColor:"#D8FF73",transform:[{rotate:"-20deg"}]},riderBody:{position:"absolute",left:35,bottom:68,width:46,height:70,backgroundColor:"#D8FF73",borderRadius:24,transform:[{rotate:"-12deg"}]},riderHead:{position:"absolute",left:57,bottom:128,width:34,height:34,borderRadius:17,backgroundColor:"#F2C8A6"},treeA:{position:"absolute",left:"9%",bottom:"32%",width:14,height:95,backgroundColor:"#65533E",borderRadius:8},treeB:{position:"absolute",left:"15%",bottom:"38%",width:18,height:115,backgroundColor:"#65533E",borderRadius:9},treeC:{position:"absolute",right:"12%",bottom:"35%",width:18,height:120,backgroundColor:"#65533E",borderRadius:9},treeD:{position:"absolute",right:"21%",bottom:"42%",width:12,height:82,backgroundColor:"#65533E",borderRadius:6},overlay:{...StyleSheet.absoluteFillObject,paddingHorizontal:28,paddingBottom:20},topRow:{height:58,flexDirection:"row",alignItems:"center"},brand:{flexDirection:"row",alignItems:"center",width:150},brandMark:{width:34,height:34,borderRadius:10,backgroundColor:"#D8FF73",alignItems:"center",justifyContent:"center"},brandMarkText:{color:"#172118",fontWeight:"900",fontSize:18},brandText:{marginLeft:8,fontSize:20,fontWeight:"800",color:"#FFFFFF"},routeName:{position:"absolute",left:"34%",right:"34%",height:58,flexDirection:"row",justifyContent:"center",alignItems:"center"},liveDot:{width:7,height:7,borderRadius:4,backgroundColor:"#D8FF73",marginRight:8},routeLabel:{fontSize:10,fontWeight:"700",letterSpacing:1,color:"#F2F5F0"},avatar:{marginLeft:"auto",width:34,height:34,borderRadius:17,backgroundColor:"#D8FF73",alignItems:"center",justifyContent:"center"},avatarText:{color:"#172118",fontWeight:"800"},metricsRow:{position:"absolute",top:82,left:28,flexDirection:"row",paddingHorizontal:12,paddingVertical:11,backgroundColor:"rgba(14,19,17,.88)",borderRadius:13,borderWidth:1,borderColor:"rgba(255,255,255,.09)"},metric:{minWidth:90,paddingHorizontal:12,borderRightWidth:1,borderRightColor:"rgba(255,255,255,.09)"},metricLabel:{fontSize:8,fontWeight:"700",letterSpacing:1,color:"#ABB3AA"},metricValue:{marginTop:4,fontSize:19,fontWeight:"800",color:"#F4F6F1"},metricUnit:{fontSize:8,fontWeight:"600",color:"#ABB3AA"},routeCard:{position:"absolute",right:28,top:82,width:260,padding:16,borderRadius:14,backgroundColor:"rgba(14,19,17,.88)",borderWidth:1,borderColor:"rgba(255,255,255,.09)"},cardEyebrow:{fontSize:8,fontWeight:"700",letterSpacing:1.4,color:"#AAB1A8"},cardTitle:{marginTop:4,fontSize:16,fontWeight:"800",color:"#F4F6F1"},routeMeta:{flexDirection:"row",gap:18,paddingVertical:9,borderBottomWidth:1,borderBottomColor:"rgba(255,255,255,.08)"},routeMetaText:{fontSize:10,color:"#CED5CD"},difficulty:{marginTop:8,fontSize:8,fontWeight:"700",letterSpacing:.8,color:"#D6DDD3"},bottomRow:{position:"absolute",left:28,right:28,bottom:12,height:64,flexDirection:"row",alignItems:"center",justifyContent:"space-between"},statusDot:{position:"absolute",left:-16,top:6,width:8,height:8,borderRadius:4,backgroundColor:"#90978F"},statusActive:{backgroundColor:"#D8FF73"},statusTitle:{fontSize:12,fontWeight:"700",color:"#FFFFFF"},statusSub:{marginTop:3,fontSize:9,color:"#ADB5AC"},rideButton:{height:46,minWidth:150,borderRadius:11,backgroundColor:"#D8FF73",alignItems:"center",justifyContent:"center"},pressed:{opacity:.82},rideButtonText:{fontSize:12,fontWeight:"800",color:"#172118"}
});
