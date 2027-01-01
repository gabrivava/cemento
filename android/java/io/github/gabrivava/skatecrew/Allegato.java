package io.github.gabrivava.skatecrew;

import android.content.ContentProvider;
import android.content.ContentValues;
import android.database.Cursor;
import android.database.MatrixCursor;
import android.net.Uri;
import android.os.ParcelFileDescriptor;
import android.provider.OpenableColumns;
import java.io.File;
import java.io.FileNotFoundException;

/** Passa alle altre app il solo file che l'utente ha scelto di condividere. */
public class Allegato extends ContentProvider {
    static final String CASA = "io.github.gabrivava.skatecrew.allegato";

    static File cartella(android.content.Context c) { File d = new File(c.getCacheDir(), "condivisi"); d.mkdirs(); return d; }

    private File file(Uri u) throws FileNotFoundException {
        String n = u.getLastPathSegment();
        if (n == null || !n.matches("[A-Za-z0-9_-]+\\.[a-z0-9]{2,4}")) throw new FileNotFoundException();
        return new File(cartella(getContext()), n);
    }

    @Override public boolean onCreate() { return true; }
    @Override public String getType(Uri u) { String s = String.valueOf(u.getLastPathSegment()); return s.endsWith(".png") ? "image/png" : s.endsWith(".mp4") ? "video/mp4" : s.endsWith(".webm") ? "video/webm" : "image/jpeg"; }
    @Override public ParcelFileDescriptor openFile(Uri u, String m) throws FileNotFoundException { return ParcelFileDescriptor.open(file(u), ParcelFileDescriptor.MODE_READ_ONLY); }

    @Override public Cursor query(Uri u, String[] p, String s, String[] a, String o) {
        MatrixCursor c = new MatrixCursor(new String[] { OpenableColumns.DISPLAY_NAME, OpenableColumns.SIZE });
        try { File f = file(u); c.addRow(new Object[] { f.getName(), f.length() }); } catch (FileNotFoundException e) { /* vuoto */ }
        return c;
    }

    @Override public Uri insert(Uri u, ContentValues v) { return null; }
    @Override public int delete(Uri u, String s, String[] a) { return 0; }
    @Override public int update(Uri u, ContentValues v, String s, String[] a) { return 0; }
}
