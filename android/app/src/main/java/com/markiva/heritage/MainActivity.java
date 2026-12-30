package com.markiva.heritage;

import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.view.Window;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.widget.Toast;

import androidx.activity.OnBackPressedCallback;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsControllerCompat;

import com.getcapacitor.BridgeActivity;

/**
 * Markiva — Native Android Java Entry Point powered by Capacitor & Gradle.
 *
 * Configures:
 *  - Secure WebView settings for the compulsory email/password login gate
 *  - Deep lapis heritage theme colors for system bars
 *  - Back-button navigation with double-tap exit protection
 */
public class MainActivity extends BridgeActivity {

    private static final String BRAND_LAPIS = "#0B0B0B";
    private static final long BACK_PRESS_INTERVAL_MS = 2000L;
    private long lastBackPressedAt = 0L;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        applyMarkivaSystemBars();
        configureSecureWebView();
        registerBackNavigation();
    }

    /**
     * Styles the Android status and navigation bars to match Markiva's deep lapis palette.
     */
    @SuppressWarnings("deprecation")
    private void applyMarkivaSystemBars() {
        Window window = getWindow();
        if (window == null) {
            return;
        }
        int brandColor = Color.parseColor(BRAND_LAPIS);
        window.setStatusBarColor(brandColor);
        window.setNavigationBarColor(brandColor);

        WindowInsetsControllerCompat controller =
                WindowCompat.getInsetsController(window, window.getDecorView());
        if (controller != null) {
            // Light icons on dark lapis background
            controller.setAppearanceLightStatusBars(false);
            controller.setAppearanceLightNavigationBars(false);
        }
    }

    /**
     * Applies WebView security hardening while keeping DOM storage active for Markiva's
     * salted SHA-256 local authentication gate and per-student progress journal.
     */
    @SuppressWarnings("deprecation")
    private void configureSecureWebView() {
        if (getBridge() == null) {
            return;
        }
        WebView webView = getBridge().getWebView();
        if (webView == null) {
            return;
        }
        webView.setBackgroundColor(Color.parseColor(BRAND_LAPIS));

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setCacheMode(WebSettings.LOAD_CACHE_ELSE_NETWORK);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setAllowFileAccessFromFileURLs(false);
        settings.setAllowUniversalAccessFromFileURLs(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            settings.setSafeBrowsingEnabled(true);
        }
    }

    /**
     * Uses AndroidX OnBackPressedCallback to navigate WebView history first,
     * requiring a quick double-press before exiting the learning session.
     */
    private void registerBackNavigation() {
        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                WebView webView = getBridge() != null ? getBridge().getWebView() : null;
                if (webView != null && webView.canGoBack()) {
                    webView.goBack();
                    return;
                }
                long now = System.currentTimeMillis();
                if (now - lastBackPressedAt < BACK_PRESS_INTERVAL_MS) {
                    setEnabled(false);
                    getOnBackPressedDispatcher().onBackPressed();
                } else {
                    lastBackPressedAt = now;
                    Toast.makeText(
                            MainActivity.this,
                            "Press back again to exit Markiva",
                            Toast.LENGTH_SHORT
                    ).show();
                }
            }
        });
    }
}
