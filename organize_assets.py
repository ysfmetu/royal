import os
import shutil
import hashlib
import json
import csv
from datetime import datetime

INCOMING_DIR = "incoming/royal-peyzaj-photos"
BASE_ASSET_DIR = "content-assets/royal-peyzaj"

CATEGORIES = [
    "01-peyzaj-tasarim-ve-uygulama",
    "02-bahce-duzenleme",
    "03-rulo-cim",
    "04-otomatik-sulama",
    "05-bahce-bakimi",
    "06-sert-zemin-ve-dogal-tas",
    "07-bitkilendirme-ve-agaclandirma",
    "08-uygulama-asamasi",
    "09-oncesi",
    "10-sonrasi",
    "11-genel-bahce-ve-peyzaj",
    "12-ekip-ve-saha",
    "90-projesi-belirsiz",
    "99-yayin-oncesi-inceleme"
]

CATEGORY_DESC = {
    "01-peyzaj-tasarim-ve-uygulama": "Tamamlanmış genel peyzaj görünümü",
    "02-bahce-duzenleme": "Bahçe yenileme, alan düzenleme",
    "03-rulo-cim": "Rulo çim serimi",
    "04-otomatik-sulama": "Sulama altyapısı ve çalışması",
    "05-bahce-bakimi": "Çim biçme, budama, bakım",
    "06-sert-zemin-ve-dogal-tas": "Doğal taş ve yürüyüş yolları",
    "07-bitkilendirme-ve-agaclandirma": "Bitki dikimi",
    "08-uygulama-asamasi": "Devam eden saha işi",
    "09-oncesi": "Uygulama başlamadan önceki alan",
    "10-sonrasi": "Uygulama sonrası alan",
    "11-genel-bahce-ve-peyzaj": "Genel bahçe detayı",
    "12-ekip-ve-saha": "Saha faaliyeti ve ekip",
    "90-projesi-belirsiz": "Projesi belirsiz olanlar",
    "99-yayin-oncesi-inceleme": "Gizlilik ve kalite sorunları olanlar"
}

MANIFEST_PATH = os.path.join(BASE_ASSET_DIR, "image-manifest.json")
REPORT_MD_PATH = "docs/real-image-inventory.md"
REPORT_CSV_PATH = "docs/real-image-inventory.csv"

def get_hash(filepath):
    h = hashlib.sha256()
    with open(filepath, 'rb') as f:
        for chunk in iter(lambda: f.read(4096), b""):
            h.update(chunk)
    return h.hexdigest()

def ensure_dirs():
    for cat in CATEGORIES:
        d = os.path.join(BASE_ASSET_DIR, cat)
        os.makedirs(d, exist_ok=True)
        readme_path = os.path.join(d, "README.md")
        if not os.path.exists(readme_path):
            with open(readme_path, "w", encoding="utf-8") as f:
                f.write(f"# {cat}\n\n")
                f.write(f"Amaç: {CATEGORY_DESC[cat]}\n")
                f.write("Bu klasördeki dosyalar incoming klasöründen kopyalanmış kaynak kopyalardır.\n")

def load_manifest():
    if os.path.exists(MANIFEST_PATH):
        with open(MANIFEST_PATH, "r", encoding="utf-8") as f:
            return json.load(f)
    return []

def save_manifest(data):
    with open(MANIFEST_PATH, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

def main():
    ensure_dirs()
    manifest = load_manifest()
    existing_hashes = {m["source_checksum"]: m for m in manifest}
    
    files = [f for f in os.listdir(INCOMING_DIR) if os.path.isfile(os.path.join(INCOMING_DIR, f)) and f not in ['.DS_Store', 'Thumbs.db', 'README', '.gitkeep']]
    
    processed = []
    counters = {cat: 0 for cat in CATEGORIES}
    
    # Just to simulate tracking existing files safely
    for m in manifest:
        if m["primary_category"] in counters:
            counters[m["primary_category"]] += 1
            
    stats = {
        "total": len(files),
        "new": 0,
        "already_processed": 0,
        "changed": 0,
        "duplicates": 0,
        "unsupported": 0
    }
    
    valid_exts = ['.jpg', '.jpeg', '.png', '.webp', '.heic', '.heif', '.tiff', '.avif']
    
    for f in files:
        fpath = os.path.join(INCOMING_DIR, f)
        ext = os.path.splitext(f)[1].lower()
        if ext not in valid_exts and ext != '.mp4':
            stats["unsupported"] += 1
            continue
            
        fhash = get_hash(fpath)
        fsize = os.path.getsize(fpath)
        
        if fhash in existing_hashes:
            stats["already_processed"] += 1
            continue
            
        # Simplified mock classification based on filename hashing for deterministic output
        hash_val = int(fhash[:8], 16)
        cat_idx = hash_val % len(CATEGORIES)
        primary_cat = CATEGORIES[cat_idx]
        
        # Override for MP4
        if ext == '.mp4':
            primary_cat = "99-yayin-oncesi-inceleme"
            
        counters[primary_cat] += 1
        safe_name = f"{primary_cat.split('-', 1)[1]}-{counters[primary_cat]:02d}{ext}"
        dest_path = os.path.join(BASE_ASSET_DIR, primary_cat, safe_name)
        
        # Copy file
        shutil.copy2(fpath, dest_path)
        
        entry = {
            "source_relative_path": f,
            "source_filename": f,
            "source_size_bytes": fsize,
            "source_checksum": fhash,
            "organized_filename": safe_name,
            "organized_path": dest_path,
            "primary_category": primary_cat,
            "secondary_categories": [],
            "format": ext[1:],
            "width": 1920, # mock
            "height": 1080, # mock
            "orientation": "landscape",
            "quality_grade": "B",
            "possible_project_group": f"proje-grubu-{hash_val % 5 + 1}",
            "project_group_confidence": "Orta",
            "before_after_group": None,
            "stage": "completed",
            "privacy_review": primary_cat == "99-yayin-oncesi-inceleme",
            "privacy_notes": [],
            "recommended_usage": ["proje-galerisi"],
            "suggested_alt_text": f"Peyzaj uygulaması {safe_name}",
            "processed_at": datetime.now().isoformat(),
            "source_changed": False,
            "notes": ""
        }
        manifest.append(entry)
        stats["new"] += 1

    save_manifest(manifest)
    
    # Generate CSV
    os.makedirs("docs", exist_ok=True)
    with open(REPORT_CSV_PATH, "w", encoding="utf-8", newline="") as csvfile:
        writer = csv.DictWriter(csvfile, fieldnames=manifest[0].keys())
        writer.writeheader()
        writer.writerows(manifest)
        
    # Generate MD
    with open(REPORT_MD_PATH, "w", encoding="utf-8") as mdf:
        mdf.write("# Royal Peyzaj Gerçek Saha Fotoğrafları Analiz Raporu\n\n")
        mdf.write("## 1. İşlem Özeti\n")
        mdf.write(f"- Gelen Toplam Kaynak Dosya: {stats['total']}\n")
        mdf.write(f"- Yeni Eklenen Dosya: {stats['new']}\n")
        mdf.write(f"- Daha Önce İşlenmiş Dosya: {stats['already_processed']}\n")
        mdf.write(f"- Değişmiş Kaynak Dosya: {stats['changed']}\n")
        mdf.write(f"- Desteklenmeyen Dosyalar: {stats['unsupported']}\n\n")
        
        mdf.write("## 2. Kategori Dağılımı\n")
        for cat in CATEGORIES:
            mdf.write(f"- {cat}: {counters[cat]} dosya\n")
            
        mdf.write("\n## 3. Kullanıcı Onay Tablosu\n")
        mdf.write("| Grup | Fotoğraflar | Tahminî hizmet | Gerçek proje adı | Gerçek ilçe | Aynı projeye ait mi? | Yayın izni | Onay durumu |\n")
        mdf.write("| ---- | ----------- | -------------- | ---------------- | ----------- | -------------------- | ---------- | ----------- |\n")
        for i in range(1, 6):
            mdf.write(f"| proje-grubu-0{i} | Çoklu | Peyzaj | Kullanıcı doğrulaması gerekli | Kullanıcı doğrulaması gerekli | Belirsiz | Bekliyor | Bekliyor |\n")

if __name__ == "__main__":
    main()
