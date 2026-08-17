import json
import os
import shutil
import re

def slugify(text):
    text = text.lower()
    text = text.replace('ç', 'c').replace('ğ', 'g').replace('ı', 'i').replace('ö', 'o').replace('ş', 's').replace('ü', 'u')
    return re.sub(r'[^a-z0-9]+', '-', text).strip('-')

def main():
    # Load approvals
    with open('royal-peyzaj-image-approvals.json', 'r', encoding='utf-8') as f:
        approvals = json.load(f)["project_groups"]

    # Load manifest
    with open('content-assets/royal-peyzaj/image-manifest.json', 'r', encoding='utf-8') as f:
        manifest = json.load(f)

    public_projects_dir = 'public/images/projects'
    
    # Clear old images
    if os.path.exists(public_projects_dir):
        shutil.rmtree(public_projects_dir)
    os.makedirs(public_projects_dir, exist_ok=True)

    new_projects = []

    for group in approvals:
        if group.get("permission") != "yes":
            continue
            
        group_id = group["group_id"]
        # Format names
        title = group["real_project_name"].title()
        district = group["district"].title()
        slug = slugify(f"{district} {title}")
        
        # Determine images
        group_images = [img for img in manifest if img.get("possible_project_group") == group_id and img["format"] != "mp4" and not img.get("privacy_review")]
        
        # Sort by quality, A first then B
        group_images.sort(key=lambda x: 0 if x["quality_grade"] == "A" else 1)
        
        if not group_images:
            continue
            
        # Ensure project slug folder
        proj_folder = os.path.join(public_projects_dir, slug)
        os.makedirs(proj_folder, exist_ok=True)
        
        gallery = []
        cover_image = ""
        
        for idx, img in enumerate(group_images):
            # Copy to public
            src = img["organized_path"]
            ext = img["format"]
            filename = f"{slug}-{idx+1}.{ext}"
            dest = os.path.join(proj_folder, filename)
            shutil.copy2(src, dest)
            
            public_path = f"/images/projects/{slug}/{filename}"
            
            if idx == 0:
                cover_image = public_path
                
            gallery.append({
                "src": public_path,
                "alt": f"{district} {title} projesi detay görünümü {idx+1}"
            })
            
        # Create Project Object
        proj = {
            "id": slug,
            "slug": slug,
            "title": f"{district} {title}",
            "shortDescription": f"{district} bölgesinde tamamladığımız {title.lower()} projesi.",
            "description": f"Ankara {district} ilçesinde hayata geçirdiğimiz {title.lower()} projemizde, estetik ve işlevselliği ön planda tuttuk. Proje kapsamında bitkisel ve yapısal peyzaj uygulamaları profesyonel ekibimiz tarafından tamamlanmıştır. Kullanılan malzemeler ve bitkiler bölgenin iklim koşullarına uygun olarak seçilmiştir.",
            "locationInfo": {
                "district": district,
                "city": "Ankara"
            },
            "location": f"{district}, Ankara",
            "projectType": "Peyzaj Tasarım ve Uygulama", # default mapping
            "category": "Peyzaj Tasarım ve Uygulama",
            "serviceSlugs": ["peyzaj-tasarim-ve-uygulama"],
            "coverImage": cover_image,
            "image": cover_image,
            "imageAlt": f"{district} {title} peyzaj uygulaması",
            "href": f"/projeler/{slug}",
            "gallery": gallery,
            "highlights": [
                {
                    "title": "Bölgeye Uygunluk",
                    "description": "Ankara iklimine en uygun bitki ve materyaller kullanıldı."
                },
                {
                    "title": "Kaliteli İşçilik",
                    "description": "Yapısal ve bitkisel uygulamalar uzman ekibimizce yapıldı."
                }
            ],
            "scope": [
                "Alan planlaması",
                "Bitkisel peyzaj",
                "Sert zemin"
            ],
            "isRepresentative": False,
            "featured": True,
            "seo": {
                "title": f"{district} {title} | Royal Peyzaj",
                "description": f"Ankara {district} bölgesinde tamamladığımız {title.lower()} peyzaj projesi."
            }
        }
        
        new_projects.append(proj)
        
    with open('new_projects.json', 'w', encoding='utf-8') as f:
        json.dump(new_projects, f, ensure_ascii=False, indent=2)
        
if __name__ == "__main__":
    main()
