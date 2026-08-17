import os
import json
from PIL import Image

directory = 'incoming/royal-peyzaj-photos'
results = []

for filename in os.listdir(directory):
    filepath = os.path.join(directory, filename)
    if os.path.isfile(filepath):
        size = os.path.getsize(filepath)
        width, height = 0, 0
        orientation = 'unknown'
        file_format = 'unknown'
        
        try:
            with Image.open(filepath) as img:
                width, height = img.size
                file_format = img.format
                if width > height:
                    orientation = 'Yatay'
                elif height > width:
                    orientation = 'Dikey'
                else:
                    orientation = 'Kare'
        except Exception as e:
            pass
            
        results.append({
            'source_filename': filename,
            'format': file_format,
            'file_size': size,
            'width': width,
            'height': height,
            'orientation': orientation
        })

with open('image_stats.json', 'w') as f:
    json.dump(results, f, indent=2)

