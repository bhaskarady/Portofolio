from pdf2image import convert_from_path
from pathlib import Path
import os

# Paths
pdf_folder = r"e:\Portofolio\src\assets\certificates"
output_folder = r"e:\Portofolio\src\assets\certificates\images"

# Create output folder if it doesn't exist
os.makedirs(output_folder, exist_ok=True)

# Get all PDF files
pdf_files = list(Path(pdf_folder).glob("*.pdf"))

print(f"Found {len(pdf_files)} PDF files to convert...\n")

# Convert each PDF to images
for i, pdf_file in enumerate(pdf_files, 1):
    print(f"[{i}/{len(pdf_files)}] Converting: {pdf_file.name}")
    
    try:
        # Convert PDF to images (first page only)
        images = convert_from_path(str(pdf_file), first_page=1, last_page=1, dpi=200)
        
        if images:
            # Save as PNG
            output_name = pdf_file.stem + ".png"
            output_path = os.path.join(output_folder, output_name)
            
            images[0].save(output_path, "PNG")
            print(f"  ✓ Saved: {output_name}\n")
        else:
            print(f"  ✗ Failed to convert {pdf_file.name}\n")
            
    except Exception as e:
        print(f"  ✗ Error: {str(e)}\n")

print("Conversion complete!")
