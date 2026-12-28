package com.yumetype.app;

import android.app.Activity;
import android.content.ContentResolver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.UriPermission;
import android.database.Cursor;
import android.net.Uri;
import android.os.Build;
import android.provider.DocumentsContract;
import android.util.Base64;
import androidx.activity.result.ActivityResult;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.OutputStream;

/** Menyimpan hasil ekspor ke folder yang dipilih pengguna (tanpa izin "Akses semua file"). */
@CapacitorPlugin(name = "YumeFolder")
public class YumeFolderPlugin extends Plugin {

    private static final String PREFS = "yume_folder";
    private static final String KEY_TREE = "tree";

    @PluginMethod
    public void getFolder(PluginCall call) {
        call.resolve(describe(savedTree()));
    }

    @PluginMethod
    public void pickFolder(PluginCall call) {
        Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT_TREE);
        intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION
                | Intent.FLAG_GRANT_WRITE_URI_PERMISSION
                | Intent.FLAG_GRANT_PERSISTABLE_URI_PERMISSION);
        if (Build.VERSION.SDK_INT >= 26) {
            // Pemilih folder langsung terbuka di halaman depan penyimpanan
            intent.putExtra("android.provider.extra.INITIAL_URI", DocumentsContract.buildDocumentUri(
                    "com.android.externalstorage.documents", "primary:"));
        }
        try {
            startActivityForResult(call, intent, "folderPicked");
        } catch (Exception e) {
            call.reject("Pemilih folder tidak tersedia", e);
        }
    }

    @ActivityCallback
    private void folderPicked(PluginCall call, ActivityResult result) {
        if (call == null) return;
        Intent data = result.getData();
        if (result.getResultCode() != Activity.RESULT_OK || data == null || data.getData() == null) {
            call.resolve(describe(null)); // dibatalkan
            return;
        }
        Uri tree = data.getData();
        try {
            getContext().getContentResolver().takePersistableUriPermission(tree,
                    Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_GRANT_WRITE_URI_PERMISSION);
            prefs().edit().putString(KEY_TREE, tree.toString()).apply();
            call.resolve(describe(tree));
        } catch (Exception e) {
            call.reject("Izin folder gagal disimpan", e);
        }
    }

    @PluginMethod
    public void writeFile(PluginCall call) {
        String fileName = call.getString("fileName");
        String data = call.getString("data");
        String mimeType = call.getString("mimeType", "image/png");
        Uri tree = savedTree();
        if (fileName == null || data == null || tree == null) {
            call.reject("Folder belum dipilih atau data kosong");
            return;
        }
        try {
            ContentResolver resolver = getContext().getContentResolver();
            Uri target = findChild(resolver, tree, fileName); // nama sama = ditimpa
            if (target == null) {
                Uri dir = DocumentsContract.buildDocumentUriUsingTree(tree, DocumentsContract.getTreeDocumentId(tree));
                target = DocumentsContract.createDocument(resolver, dir, mimeType, fileName);
            }
            if (target == null) throw new IllegalStateException("File tidak bisa dibuat");
            byte[] bytes = Base64.decode(data, Base64.DEFAULT);
            try (OutputStream out = resolver.openOutputStream(target, "wt")) {
                if (out == null) throw new IllegalStateException("File tidak bisa dibuka");
                out.write(bytes);
            }
            call.resolve();
        } catch (Exception e) {
            call.reject("Gagal menyimpan: " + e.getMessage(), e);
        }
    }

    private SharedPreferences prefs() {
        return getContext().getSharedPreferences(PREFS, Context.MODE_PRIVATE);
    }

    /** Folder tersimpan, hanya jika izinnya masih ada dan foldernya belum dihapus. */
    private Uri savedTree() {
        String value = prefs().getString(KEY_TREE, null);
        if (value == null) return null;
        Uri tree = Uri.parse(value);
        ContentResolver resolver = getContext().getContentResolver();
        for (UriPermission permission : resolver.getPersistedUriPermissions()) {
            if (!permission.getUri().equals(tree) || !permission.isWritePermission()) continue;
            Uri dir = DocumentsContract.buildDocumentUriUsingTree(tree, DocumentsContract.getTreeDocumentId(tree));
            try (Cursor cursor = resolver.query(dir,
                    new String[] { DocumentsContract.Document.COLUMN_DOCUMENT_ID }, null, null, null)) {
                return cursor != null && cursor.moveToFirst() ? tree : null;
            } catch (Exception e) {
                return null;
            }
        }
        return null;
    }

    private Uri findChild(ContentResolver resolver, Uri tree, String name) {
        Uri children = DocumentsContract.buildChildDocumentsUriUsingTree(tree, DocumentsContract.getTreeDocumentId(tree));
        String[] columns = {
            DocumentsContract.Document.COLUMN_DOCUMENT_ID,
            DocumentsContract.Document.COLUMN_DISPLAY_NAME
        };
        try (Cursor cursor = resolver.query(children, columns, null, null, null)) {
            while (cursor != null && cursor.moveToNext()) {
                if (name.equalsIgnoreCase(cursor.getString(1))) {
                    return DocumentsContract.buildDocumentUriUsingTree(tree, cursor.getString(0));
                }
            }
        }
        return null;
    }

    private JSObject describe(Uri tree) {
        JSObject result = new JSObject();
        result.put("selected", tree != null);
        if (tree != null) {
            // "primary:YumeType" -> "YumeType"
            String id = DocumentsContract.getTreeDocumentId(tree);
            String path = id.substring(id.indexOf(':') + 1);
            result.put("path", path.isEmpty() ? "Penyimpanan" : path);
        }
        return result;
    }
}
