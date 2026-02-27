"""
Coach's Corner - Desktop Launcher
Uses pywebview to display the web app in a native window.
"""
import webview
import os
import sys
import ctypes
import time


def prepare_icon(base_dir):
    """
    Convert img/icon.png → img/icon.ico (multi-resolution) and return
    the ICO path, or None if the source PNG doesn't exist.
    """
    png_path = os.path.join(base_dir, 'img', 'icon.png')
    ico_path = os.path.join(base_dir, 'img', 'icon.ico')

    if not os.path.exists(png_path):
        return None

    # Only rebuild if the PNG is newer than the cached ICO
    if not os.path.exists(ico_path) or os.path.getmtime(png_path) > os.path.getmtime(ico_path):
        try:
            from PIL import Image
            img = Image.open(png_path).convert('RGBA')

            # Standard Windows icon sizes
            sizes = [16, 32, 48, 64, 128, 256]
            frames = [img.resize((s, s), Image.LANCZOS) for s in sizes]

            # Save as multi-size ICO
            frames[0].save(
                ico_path,
                format='ICO',
                sizes=[(s, s) for s in sizes],
                append_images=frames[1:],
            )
        except Exception as e:
            print(f"[icon] Conversion failed: {e}")
            return None

    return ico_path


def set_icon_via_winapi(ico_path, title):
    """
    pywebview's icon= param is GTK/Qt only and ignored on Windows.
    Instead, find the window by title and set the icon via raw WinAPI.
    """
    WM_SETICON   = 0x0080
    ICON_SMALL   = 0
    ICON_BIG     = 1
    IMAGE_ICON   = 1
    LR_LOADFROMFILE = 0x00000010
    LR_DEFAULTSIZE  = 0x00000040

    user32 = ctypes.windll.user32

    # Poll until the window appears (up to ~3 s)
    for _ in range(30):
        hwnd = user32.FindWindowW(None, title)
        if hwnd:
            hicon = user32.LoadImageW(
                None, ico_path, IMAGE_ICON, 0, 0,
                LR_LOADFROMFILE | LR_DEFAULTSIZE,
            )
            if hicon:
                user32.SendMessageW(hwnd, WM_SETICON, ICON_BIG,   hicon)
                user32.SendMessageW(hwnd, WM_SETICON, ICON_SMALL, hicon)
            break
        time.sleep(0.1)


def main():
    # Ensure working directory is the project root (where index.html lives)
    base_dir = os.path.dirname(os.path.abspath(__file__))
    os.chdir(base_dir)

    ico_path = prepare_icon(base_dir)
    title = "Coach's Corner — Valorant Scrim Breakdown"

    window = webview.create_window(
        title=title,
        url='index.html',
        width=1400,
        height=900,
        min_size=(900, 600),
        text_select=True,
        confirm_close=False,
    )

    # Use a persistent storage path so localStorage data survives between sessions
    storage_dir = os.path.join(base_dir, '.app_data')
    os.makedirs(storage_dir, exist_ok=True)

    icon_func = (lambda: set_icon_via_winapi(ico_path, title)) if ico_path else None
    webview.start(func=icon_func, debug=False, private_mode=False, storage_path=storage_dir)


if __name__ == '__main__':
    main()
