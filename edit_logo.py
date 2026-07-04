import os
import sys
from PIL import Image

def convert():
    img_dir = r"d:\Projects\Yash-OS\portfolio\public\img"
    white_png = os.path.join(img_dir, "logo-portfolio-white.png")
    black_png = os.path.join(img_dir, "logo-portfolio-black.png")
    
    white_webp = os.path.join(img_dir, "logo-portfolio-white.webp")
    black_webp = os.path.join(img_dir, "logo-portfolio-black.webp")
    
    # Redirect stdout to a log file
    orig_stdout = sys.stdout
    with open(r"d:\Projects\Yash-OS\portfolio\logo_log.txt", "w") as f:
        sys.stdout = f
        print("Starting PNG to WEBP conversion...")
        
        for name, png_path, webp_path in [
            ("White Logo", white_png, white_webp),
            ("Black Logo", black_png, black_webp)
        ]:
            if os.path.exists(png_path):
                try:
                    with Image.open(png_path) as img:
                        img.save(webp_path, "WEBP")
                    print(f"Successfully converted {png_path} to {webp_path}")
                except Exception as e:
                    print(f"Failed to convert {name}: {e}")
            else:
                print(f"Source PNG not found: {png_path}")
                
        print("\nVerifying output WebP files:")
        for name, path in [("White WebP", white_webp), ("Black WebP", black_webp)]:
            if os.path.exists(path):
                try:
                    with Image.open(path) as test_img:
                        test_img.verify()
                    with Image.open(path) as test_img:
                        w, h = test_img.size
                        print(f"  {name}: OK (Size: {w}x{h})")
                except Exception as ex:
                    print(f"  {name} Verification FAILED: {ex}")
            else:
                print(f"  {name} does not exist at {path}")
                
        print("\nCompleted PNG to WEBP conversion!")
    sys.stdout = orig_stdout

if __name__ == "__main__":
    convert()
