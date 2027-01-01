package io.github.gabrivava.skatecrew;

import android.Manifest;
import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Bitmap;
import android.graphics.Color;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.MediaStore;
import android.util.Base64;
import android.view.View;
import android.view.WindowInsets;
import android.webkit.GeolocationPermissions;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import java.io.File;
import java.io.FileOutputStream;

/** Skate Crew dentro Android: mostra l'app e le presta condivisione, scelta dei file e posizione. */
public class Principale extends Activity {
    static final String CASA = "https://gabrivava.github.io/skate-crew/";
    static final int FILE = 1, POSTO = 2;
    // l'app usa navigator.share: dentro una WebView non esiste, quindi la si collega qui
    static final String PONTE = "(()=>{if(window.__ponte||!window.SkateAndroid)return;window.__ponte=1;try{Object.defineProperty(navigator,'standalone',{value:true})}catch(e){}"
        + "const d=(k,v)=>{try{Object.defineProperty(navigator,k,{value:v,configurable:true})}catch(e){}};"
        + "d('canShare',(x)=>!x||!x.files||x.files.length===1);"
        + "d('share',async(x)=>{const t=[x.text,x.url].filter(Boolean).join(' ');const f=x.files&&x.files[0];if(!f)return SkateAndroid.testo(t);"
        + "const b=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result.split(',')[1]);r.onerror=no;r.readAsDataURL(f)});SkateAndroid.file(b,f.type||'image/jpeg',t)})})()";

    WebView web;
    FrameLayout casa;
    ValueCallback<Uri[]> scelta;
    String postoOrigine;
    GeolocationPermissions.Callback posto;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        casa = new FrameLayout(this);
        casa.setBackgroundColor(Color.rgb(22, 21, 23));
        setContentView(casa);
        casa.setOnApplyWindowInsetsListener((v, i) -> {
            if (Build.VERSION.SDK_INT >= 30) { Insets s = i.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime()); v.setPadding(s.left, s.top, s.right, s.bottom); return WindowInsets.CONSUMED; }
            v.setPadding(i.getSystemWindowInsetLeft(), i.getSystemWindowInsetTop(), i.getSystemWindowInsetRight(), i.getSystemWindowInsetBottom());
            return i.consumeSystemWindowInsets();
        });
        apri(b);
    }

    void apri(Bundle b) {
        web = new WebView(this);
        web.setBackgroundColor(Color.rgb(22, 21, 23));
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(true); // serve per leggere il video scelto
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        s.setGeolocationEnabled(true);
        s.setTextZoom(100);
        s.setUserAgentString(s.getUserAgentString() + " SkateCrewAndroid/1.0");
        web.addJavascriptInterface(new Ponte(), "SkateAndroid");
        web.setWebViewClient(new Cliente());
        web.setWebChromeClient(new Finestra());
        casa.addView(web, new FrameLayout.LayoutParams(-1, -1));
        if (b == null || web.restoreState(b) == null) web.loadUrl(CASA);
    }

    static boolean nostra(Uri u) { return "https".equals(u.getScheme()) && "gabrivava.github.io".equals(u.getHost()) && String.valueOf(u.getPath()).startsWith("/skate-crew/"); }

    void fuori(Uri u) { // mappe, mail e siti si aprono nella loro app
        String s = String.valueOf(u.getScheme());
        if (!s.matches("https?|mailto|geo|tel")) return;
        try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (ActivityNotFoundException e) { /* nessuna app adatta */ }
    }

    class Cliente extends WebViewClient {
        @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
            if (nostra(r.getUrl())) return false;
            fuori(r.getUrl());
            return true;
        }
        @Override public void onPageStarted(WebView v, String u, Bitmap i) { v.evaluateJavascript(PONTE, null); }
        @Override public void onPageFinished(WebView v, String u) { v.evaluateJavascript(PONTE, null); }
        @Override public void onReceivedError(WebView v, WebResourceRequest r, WebResourceError e) { if (r.isForMainFrame()) v.loadUrl("file:///android_asset/senza-rete.html"); }
        @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) { casa.removeView(v); v.destroy(); apri(null); return true; }
    }

    class Finestra extends WebChromeClient {
        @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> c, FileChooserParams p) {
            if (scelta != null) scelta.onReceiveValue(null);
            scelta = c;
            String[] t = p.getAcceptTypes();
            boolean video = t != null && t.length > 0 && t[0].startsWith("video");
            Intent g = new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType(t != null && t.length > 0 && t[0].contains("/") ? t[0] : "*/*");
            Intent q = Intent.createChooser(g, video ? "Scegli il video" : "Scegli la foto");
            if (video) { Intent r = new Intent(MediaStore.ACTION_VIDEO_CAPTURE); if (r.resolveActivity(getPackageManager()) != null) q.putExtra(Intent.EXTRA_INITIAL_INTENTS, new Intent[] { r }); }
            try { startActivityForResult(q, FILE); } catch (ActivityNotFoundException e) { scelta = null; return false; }
            return true;
        }
        @Override public void onGeolocationPermissionsShowPrompt(String o, GeolocationPermissions.Callback c) {
            if (!o.startsWith("https://gabrivava.github.io")) { c.invoke(o, false, false); return; }
            if (permesso()) { c.invoke(o, true, false); return; }
            posto = c; postoOrigine = o;
            requestPermissions(new String[] { Manifest.permission.ACCESS_FINE_LOCATION, Manifest.permission.ACCESS_COARSE_LOCATION }, POSTO);
        }
        @Override public Bitmap getDefaultVideoPoster() { return Bitmap.createBitmap(1, 1, Bitmap.Config.ARGB_8888); }
    }

    boolean permesso() { return checkSelfPermission(Manifest.permission.ACCESS_COARSE_LOCATION) == PackageManager.PERMISSION_GRANTED; }

    @Override public void onRequestPermissionsResult(int n, String[] p, int[] r) {
        if (n == POSTO && posto != null) { posto.invoke(postoOrigine, permesso(), false); posto = null; }
    }

    @Override protected void onActivityResult(int n, int esito, Intent d) {
        if (n != FILE || scelta == null) return;
        Uri u = esito == RESULT_OK && d != null ? d.getData() : null;
        scelta.onReceiveValue(u == null ? null : new Uri[] { u });
        scelta = null;
    }

    class Ponte {
        @JavascriptInterface public void testo(String t) { runOnUiThread(() -> manda(new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, t))); }
        @JavascriptInterface public void file(String base64, String tipo, String t) {
            try {
                String e = tipo.contains("png") ? "png" : tipo.contains("webm") ? "webm" : tipo.startsWith("video") ? "mp4" : "jpg";
                File f = new File(Allegato.cartella(Principale.this), "skate-crew." + e);
                try (FileOutputStream o = new FileOutputStream(f)) { o.write(Base64.decode(base64, Base64.DEFAULT)); }
                Uri u = new Uri.Builder().scheme("content").authority(Allegato.CASA).appendPath(f.getName()).build();
                Intent i = new Intent(Intent.ACTION_SEND).setType(tipo).putExtra(Intent.EXTRA_STREAM, u).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                if (t != null && !t.isEmpty()) i.putExtra(Intent.EXTRA_TEXT, t);
                i.setClipData(ClipData.newUri(getContentResolver(), "Skate Crew", u));
                runOnUiThread(() -> manda(i));
            } catch (Exception x) { /* l'app resta dov'e' */ }
        }
    }

    void manda(Intent i) { try { startActivity(Intent.createChooser(i, "Condividi")); } catch (ActivityNotFoundException e) { /* niente */ } }

    @SuppressWarnings("deprecation")
    @Override public void onBackPressed() { if (web.canGoBack()) web.goBack(); else moveTaskToBack(true); }
    @Override protected void onSaveInstanceState(Bundle b) { super.onSaveInstanceState(b); web.saveState(b); }
    @Override protected void onPause() { super.onPause(); web.onPause(); }
    @Override protected void onResume() { super.onResume(); web.onResume(); }
}
