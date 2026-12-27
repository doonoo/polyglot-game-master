package io.github.doonoo.polyglot;

import android.app.Activity;
import android.content.ContentResolver;
import android.content.Intent;
import android.database.Cursor;
import android.net.Uri;
import android.provider.OpenableColumns;
import androidx.activity.result.ActivityResult;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/**
 * Zero-dependency Android Storage Access Framework (SAF) file sync plugin.
 * Lets the player save, load, and persistently auto-sync their progress file with
 * Google Drive, Syncthing, Nextcloud, Dropbox, or local storage without extra permissions
 * or proprietary SDKs.
 */
@CapacitorPlugin(name = "SyncFile")
public class SyncFilePlugin extends Plugin {
    private static final int MAX_BYTES = 10 * 1024 * 1024;
    private final ExecutorService io = Executors.newSingleThreadExecutor();

    @Override
    protected void handleOnDestroy() {
        io.shutdownNow();
        super.handleOnDestroy();
    }

    @PluginMethod
    public void saveOneTime(PluginCall call) {
        String suggestedName = call.getString("suggestedName", "polymaster-sync.json");
        Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT);
        intent.addCategory(Intent.CATEGORY_OPENABLE);
        intent.setType("application/json");
        intent.putExtra(Intent.EXTRA_TITLE, suggestedName);
        startActivityForResult(call, intent, "onSaveOneTimeResult");
    }

    @ActivityCallback
    private void onSaveOneTimeResult(PluginCall call, ActivityResult result) {
        if (call == null) return;
        Uri uri = extractUri(result);
        if (uri == null) {
            JSObject out = new JSObject();
            out.put("cancelled", true);
            call.resolve(out);
            return;
        }
        final String content = call.getString("content", "");
        final ContentResolver resolver = getContext().getContentResolver();
        io.execute(() -> {
            try {
                writeUri(resolver, uri, content);
                JSObject out = new JSObject();
                out.put("cancelled", false);
                out.put("uri", uri.toString());
                out.put("name", queryName(resolver, uri));
                call.resolve(out);
            } catch (Exception e) {
                call.reject("Write failed: " + e.getMessage(), e);
            }
        });
    }

    @PluginMethod
    public void openOneTime(PluginCall call) {
        Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT);
        intent.addCategory(Intent.CATEGORY_OPENABLE);
        intent.setType("*/*");
        startActivityForResult(call, intent, "onOpenOneTimeResult");
    }

    @ActivityCallback
    private void onOpenOneTimeResult(PluginCall call, ActivityResult result) {
        if (call == null) return;
        Uri uri = extractUri(result);
        if (uri == null) {
            JSObject out = new JSObject();
            out.put("cancelled", true);
            call.resolve(out);
            return;
        }
        final ContentResolver resolver = getContext().getContentResolver();
        io.execute(() -> {
            try {
                String content = readUri(resolver, uri);
                JSObject out = new JSObject();
                out.put("cancelled", false);
                out.put("uri", uri.toString());
                out.put("name", queryName(resolver, uri));
                out.put("content", content);
                call.resolve(out);
            } catch (Exception e) {
                call.reject("Read failed: " + e.getMessage(), e);
            }
        });
    }

    @PluginMethod
    public void pickSyncFile(PluginCall call) {
        String mode = call.getString("mode", "open");
        Intent intent;
        if ("create".equals(mode)) {
            intent = new Intent(Intent.ACTION_CREATE_DOCUMENT);
            intent.setType("application/json");
            intent.putExtra(Intent.EXTRA_TITLE, call.getString("suggestedName", "polymaster-sync.json"));
        } else {
            intent = new Intent(Intent.ACTION_OPEN_DOCUMENT);
            intent.setType("*/*");
        }
        intent.addCategory(Intent.CATEGORY_OPENABLE);
        intent.addFlags(
            Intent.FLAG_GRANT_READ_URI_PERMISSION |
            Intent.FLAG_GRANT_WRITE_URI_PERMISSION |
            Intent.FLAG_GRANT_PERSISTABLE_URI_PERMISSION
        );
        startActivityForResult(call, intent, "onPickSyncFileResult");
    }

    @ActivityCallback
    private void onPickSyncFileResult(PluginCall call, ActivityResult result) {
        if (call == null) return;
        Uri uri = extractUri(result);
        if (uri == null) {
            JSObject out = new JSObject();
            out.put("cancelled", true);
            call.resolve(out);
            return;
        }
        final ContentResolver resolver = getContext().getContentResolver();
        Intent data = result.getData();
        int granted = (data != null ? data.getFlags() : 0) &
            (Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_GRANT_WRITE_URI_PERMISSION);
        if (granted == 0) {
            granted = Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_GRANT_WRITE_URI_PERMISSION;
        }
        try {
            resolver.takePersistableUriPermission(uri, granted);
        } catch (SecurityException e) {
            try {
                resolver.takePersistableUriPermission(uri, Intent.FLAG_GRANT_READ_URI_PERMISSION);
            } catch (SecurityException ignored) {
                // Provider does not support persistable permissions; still usable for this session.
            }
        }
        final String mode = call.getString("mode", "open");
        final String content = call.getString("content", "");
        io.execute(() -> {
            try {
                JSObject out = new JSObject();
                out.put("cancelled", false);
                out.put("uri", uri.toString());
                out.put("name", queryName(resolver, uri));
                if ("create".equals(mode)) {
                    writeUri(resolver, uri, content);
                } else {
                    out.put("content", readUri(resolver, uri));
                }
                call.resolve(out);
            } catch (Exception e) {
                call.reject("Sync pick failed: " + e.getMessage(), e);
            }
        });
    }

    @PluginMethod
    public void readFile(PluginCall call) {
        String rawUri = call.getString("uri");
        if (rawUri == null || rawUri.isEmpty()) {
            call.reject("Missing uri");
            return;
        }
        final Uri uri = Uri.parse(rawUri);
        final ContentResolver resolver = getContext().getContentResolver();
        io.execute(() -> {
            try {
                JSObject out = new JSObject();
                out.put("content", readUri(resolver, uri));
                out.put("name", queryName(resolver, uri));
                call.resolve(out);
            } catch (Exception e) {
                call.reject("Read failed: " + e.getMessage(), e);
            }
        });
    }

    @PluginMethod
    public void writeFile(PluginCall call) {
        String rawUri = call.getString("uri");
        if (rawUri == null || rawUri.isEmpty()) {
            call.reject("Missing uri");
            return;
        }
        final Uri uri = Uri.parse(rawUri);
        final String content = call.getString("content", "");
        final ContentResolver resolver = getContext().getContentResolver();
        io.execute(() -> {
            try {
                writeUri(resolver, uri, content);
                JSObject out = new JSObject();
                out.put("ok", true);
                call.resolve(out);
            } catch (Exception e) {
                call.reject("Write failed: " + e.getMessage(), e);
            }
        });
    }

    @PluginMethod
    public void releaseFile(PluginCall call) {
        String rawUri = call.getString("uri");
        if (rawUri != null && !rawUri.isEmpty()) {
            try {
                getContext().getContentResolver().releasePersistableUriPermission(
                    Uri.parse(rawUri),
                    Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_GRANT_WRITE_URI_PERMISSION
                );
            } catch (Exception ignored) {}
        }
        JSObject out = new JSObject();
        out.put("ok", true);
        call.resolve(out);
    }

    private static Uri extractUri(ActivityResult result) {
        if (result == null || result.getResultCode() != Activity.RESULT_OK) return null;
        Intent data = result.getData();
        return data != null ? data.getData() : null;
    }

    private static String readUri(ContentResolver resolver, Uri uri) throws IOException {
        try (InputStream in = resolver.openInputStream(uri)) {
            if (in == null) throw new IOException("Cannot open input stream");
            ByteArrayOutputStream buf = new ByteArrayOutputStream();
            byte[] chunk = new byte[8192];
            int total = 0;
            int n;
            while ((n = in.read(chunk)) != -1) {
                total += n;
                if (total > MAX_BYTES) throw new IOException("File too large");
                buf.write(chunk, 0, n);
            }
            return buf.toString(StandardCharsets.UTF_8.name());
        }
    }

    private static void writeUri(ContentResolver resolver, Uri uri, String content) throws IOException {
        byte[] bytes = content.getBytes(StandardCharsets.UTF_8);
        OutputStream out = null;
        Exception last = null;
        for (String mode : new String[]{"wt", "rwt", "w"}) {
            try {
                out = resolver.openOutputStream(uri, mode);
                if (out != null) break;
            } catch (Exception e) {
                last = e;
            }
        }
        if (out == null) {
            if (last instanceof IOException) throw (IOException) last;
            throw new IOException("Cannot open output stream", last);
        }
        try (OutputStream stream = out) {
            stream.write(bytes);
            stream.flush();
        }
    }

    private static String queryName(ContentResolver resolver, Uri uri) {
        try (Cursor cursor = resolver.query(uri, new String[]{OpenableColumns.DISPLAY_NAME}, null, null, null)) {
            if (cursor != null && cursor.moveToFirst()) {
                int idx = cursor.getColumnIndex(OpenableColumns.DISPLAY_NAME);
                if (idx >= 0) {
                    String name = cursor.getString(idx);
                    if (name != null && !name.trim().isEmpty()) return name;
                }
            }
        } catch (Exception ignored) {}
        String seg = uri.getLastPathSegment();
        if (seg != null && !seg.isEmpty()) {
            int slash = seg.lastIndexOf('/');
            return slash >= 0 ? seg.substring(slash + 1) : seg;
        }
        return "polymaster-sync.json";
    }
}
