#!/bin/bash
# Crea l'APK e il pacchetto per il Play Store: bash android/costruisci.sh <build-tools> <android.jar> <bundletool.jar> <chiave.jks> <file con la password> <uscita>
set -e; BT=$1; JAR=$2; BU=$3; KS=$4; PW=$5; OUT=$6; A=$(cd "$(dirname "$0")" && pwd); T=$(mktemp -d); V=${VERSIONE:-1}; N=${NOME:-1.0}; mkdir -p "$OUT" "$T/cls" "$T/dex"
"$BT/aapt2" compile --dir "$A/res" -o "$T/res.zip"
L=(-I "$JAR" --manifest "$A/AndroidManifest.xml" -A "$A/assets" --min-sdk-version 26 --target-sdk-version 36 --version-code $V --version-name $N --auto-add-overlay "$T/res.zip")
"$BT/aapt2" link "${L[@]}" --java "$T/gen" -o "$T/base.apk"
javac -nowarn -Xlint:-options -source 11 -target 11 -classpath "$JAR" -d "$T/cls" $(find "$A/java" "$T/gen" -name '*.java') 2>&1 | grep -v "^Picked\|^Note" || true
"$BT/d8" --release --min-api 26 --lib "$JAR" --output "$T/dex" $(find "$T/cls" -name '*.class')
(cd "$T/dex" && zip -q "$T/base.apk" classes.dex); "$BT/zipalign" -f 4 "$T/base.apk" "$T/all.apk"
"$BT/apksigner" sign --ks "$KS" --ks-pass "file:$PW" --out "$OUT/skate-crew.apk" "$T/all.apk"
# il Play Store vuole l'AAB
"$BT/aapt2" link --proto-format "${L[@]}" -o "$T/proto.apk"; mkdir -p "$T/b/dex" "$T/b/manifest"; (cd "$T/b" && unzip -q "$T/proto.apk" && mv AndroidManifest.xml manifest/ && cp "$T/dex/classes.dex" dex/ && zip -qr "$T/base.zip" .)
rm -f "$OUT/skate-crew.aab"; java -jar "$BU" build-bundle --modules="$T/base.zip" --output="$OUT/skate-crew.aab"; jarsigner -keystore "$KS" -storepass:file "$PW" "$OUT/skate-crew.aab" skatecrew > /dev/null
ls -la "$OUT"
