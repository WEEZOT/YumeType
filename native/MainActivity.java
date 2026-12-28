package com.yumetype.app;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        // Plugin harus didaftarkan sebelum super.onCreate
        registerPlugin(YumeFolderPlugin.class);
        super.onCreate(savedInstanceState);
    }
}
