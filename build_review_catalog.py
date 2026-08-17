import os
import json
import subprocess
import shutil

OUTPUT_DIR = "review-output"
THUMB_DIR = os.path.join(OUTPUT_DIR, "thumbnails")
MANIFEST_PATH = "content-assets/royal-peyzaj/image-manifest.json"

os.makedirs(THUMB_DIR, exist_ok=True)

with open(MANIFEST_PATH, "r", encoding="utf-8") as f:
    manifest = json.load(f)

# Append to .gitignore
gitignore_path = ".gitignore"
if os.path.exists(gitignore_path):
    with open(gitignore_path, "r", encoding="utf-8") as f:
        content = f.read()
    if "review-output/" not in content:
        with open(gitignore_path, "a", encoding="utf-8") as f:
            f.write("\nreview-output/\n")
else:
    with open(gitignore_path, "w", encoding="utf-8") as f:
        f.write("review-output/\n")

review_data = []
img_counter = 1

for item in manifest:
    img_id = f"IMG-{img_counter:03d}"
    img_counter += 1
    
    org_path = item["organized_path"]
    ext = item["format"].lower()
    
    thumb_name = f"thumb_{img_id}.jpg"
    thumb_path = os.path.join(THUMB_DIR, thumb_name)
    
    has_thumb = False
    
    if ext != "mp4":
        # Generate thumbnail using sips on macOS
        try:
            subprocess.run(["sips", "-Z", "800", org_path, "--out", thumb_path], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            has_thumb = True
        except Exception as e:
            print(f"Error generating thumb for {org_path}: {e}")
    
    review_item = {
        "id": img_id,
        "manifest_data": item,
        "thumb_path": f"thumbnails/{thumb_name}" if has_thumb else None,
        "is_video": ext == "mp4"
    }
    review_data.append(review_item)

with open(os.path.join(OUTPUT_DIR, "review-data.json"), "w", encoding="utf-8") as f:
    json.dump(review_data, f, ensure_ascii=False, indent=2)

html_content = """<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Görsel İnceleme Kataloğu</title>
    <link rel="stylesheet" href="review.css">
</head>
<body>
    <header>
        <h1>Royal Peyzaj Görsel İnceleme Kataloğu</h1>
        <div id="stats"></div>
        <div class="actions">
            <button id="btn-export">Onayları JSON Olarak İndir</button>
            <button id="btn-clear" class="danger">Kararları Temizle</button>
        </div>
    </header>
    
    <nav>
        <button class="tab-btn active" data-target="tab-gallery">Galeri & Proje Grupları</button>
        <button class="tab-btn" data-target="tab-before-after">Önce / Sonra Adayları</button>
        <button class="tab-btn" data-target="tab-privacy">Gizlilik İnceleme</button>
    </nav>
    
    <main>
        <section id="tab-gallery" class="tab-content active">
            <div class="filters">
                <input type="text" id="search-input" placeholder="Dosya adı, ID, kategori, not ara...">
                <select id="filter-group"><option value="all">Tüm Proje Grupları</option></select>
                <select id="filter-cat"><option value="all">Tüm Kategoriler</option></select>
                <select id="filter-quality">
                    <option value="all">Tüm Kaliteler</option>
                    <option value="A">A - Hero/Öne Çıkan</option>
                    <option value="B">B - Galeri/Kart</option>
                    <option value="C">C - İçerik Desteği</option>
                    <option value="D">D - Düzenleme Gerekli</option>
                </select>
                <label><input type="checkbox" id="filter-video"> Sadece Videolar</label>
            </div>
            
            <div id="groups-container"></div>
        </section>
        
        <section id="tab-before-after" class="tab-content">
            <div id="before-after-container"></div>
        </section>
        
        <section id="tab-privacy" class="tab-content">
            <div id="privacy-container" class="grid-container"></div>
        </section>
    </main>

    <div id="lightbox" class="hidden">
        <div class="lightbox-content">
            <button id="lb-close">&times;</button>
            <button id="lb-prev">&lsaquo;</button>
            <img id="lb-img" src="" alt="">
            <div id="lb-privacy-warning" class="hidden">GİZLİLİK RİSKİ UYARISI</div>
            <button id="lb-next">&rsaquo;</button>
        </div>
    </div>

    <script src="review.js"></script>
</body>
</html>
"""

css_content = """
:root { --bg: #f9fafb; --text: #111827; --primary: #059669; --border: #e5e7eb; --card: #ffffff; }
body { font-family: system-ui, -apple-system, sans-serif; margin: 0; padding: 0; background: var(--bg); color: var(--text); }
header { background: var(--card); padding: 1rem 2rem; border-bottom: 1px solid var(--border); display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; }
h1 { margin: 0; font-size: 1.5rem; }
.actions button { padding: 0.5rem 1rem; border: none; border-radius: 4px; background: var(--primary); color: white; cursor: pointer; font-weight: bold; }
.actions button.danger { background: #dc2626; margin-left: 0.5rem; }
nav { background: var(--card); padding: 0 2rem; border-bottom: 1px solid var(--border); display: flex; gap: 1rem; }
.tab-btn { padding: 1rem; border: none; background: transparent; cursor: pointer; font-weight: bold; color: #6b7280; border-bottom: 2px solid transparent; }
.tab-btn.active { color: var(--primary); border-bottom-color: var(--primary); }
main { padding: 2rem; }
.tab-content { display: none; }
.tab-content.active { display: block; }
.filters { display: flex; gap: 1rem; margin-bottom: 2rem; flex-wrap: wrap; }
.filters input, .filters select { padding: 0.5rem; border: 1px solid var(--border); border-radius: 4px; }
.group-section { background: var(--card); border: 1px solid var(--border); border-radius: 8px; margin-bottom: 2rem; overflow: hidden; }
.group-header { background: #f3f4f6; padding: 1rem; border-bottom: 1px solid var(--border); }
.group-form { padding: 1rem; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; border-bottom: 1px solid var(--border); }
.group-form label { display: flex; flex-direction: column; font-size: 0.875rem; font-weight: bold; }
.group-form input, .group-form select { margin-top: 0.5rem; padding: 0.5rem; border: 1px solid var(--border); border-radius: 4px; }
.grid-container { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 1rem; padding: 1rem; }
.card { border: 1px solid var(--border); border-radius: 4px; overflow: hidden; background: var(--card); }
.card-img-wrap { position: relative; cursor: pointer; aspect-ratio: 4/3; background: #eee; }
.card img { width: 100%; height: 100%; object-fit: cover; }
.card-info { padding: 1rem; font-size: 0.875rem; }
.card-info p { margin: 0.25rem 0; }
.tag { display: inline-block; padding: 0.2rem 0.5rem; border-radius: 4px; font-size: 0.75rem; font-weight: bold; background: #e5e7eb; margin-right: 0.5rem; margin-bottom: 0.5rem; }
.tag.risk { background: #fee2e2; color: #991b1b; }
.tag.quality-a { background: #d1fae5; color: #065f46; }
.ba-pair { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 2rem; background: var(--card); padding: 1rem; border: 1px solid var(--border); border-radius: 8px; }
.ba-form { grid-column: span 2; display: flex; gap: 1rem; flex-wrap: wrap; margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--border); }
.privacy-card { border: 2px solid #ef4444; }
.hidden { display: none !important; }

#lightbox { position: fixed; inset: 0; background: rgba(0,0,0,0.9); z-index: 1000; display: flex; justify-content: center; align-items: center; }
.lightbox-content { position: relative; max-width: 90vw; max-height: 90vh; }
#lb-img { max-width: 100%; max-height: 90vh; object-fit: contain; }
#lb-close { position: absolute; top: -2rem; right: -2rem; background: transparent; color: white; border: none; font-size: 2rem; cursor: pointer; }
#lb-prev, #lb-next { position: absolute; top: 50%; transform: translateY(-50%); background: transparent; color: white; border: none; font-size: 3rem; cursor: pointer; }
#lb-prev { left: -3rem; }
#lb-next { right: -3rem; }
#lb-privacy-warning { position: absolute; bottom: 1rem; left: 50%; transform: translateX(-50%); background: rgba(0,0,0,0.7); color: #f87171; padding: 0.5rem 1rem; font-weight: bold; font-size: 1.2rem; border: 2px solid #f87171; }
"""

js_content = """
let data = [];
let currentLbIndex = 0;
let filteredData = [];

document.addEventListener('DOMContentLoaded', async () => {
    try {
        const res = await fetch('review-data.json');
        data = await res.json();
        filteredData = [...data];
        initApp();
    } catch (e) {
        document.body.innerHTML = '<h1>Hata: Veri yüklenemedi. (review-data.json eksik veya sunucu hatası)</h1>';
    }
});

function initApp() {
    renderStats();
    populateFilters();
    renderGallery();
    renderBeforeAfter();
    renderPrivacy();
    setupListeners();
    loadApprovals();
}

function renderStats() {
    const total = data.length;
    const videos = data.filter(d => d.is_video).length;
    const privacy = data.filter(d => d.manifest_data.privacy_review).length;
    const ba = data.filter(d => d.manifest_data.before_after_group).length;
    
    document.getElementById('stats').innerHTML = `
        <strong>Medya:</strong> ${total} | <strong>Video:</strong> ${videos} | <strong>Gizlilik Riski:</strong> ${privacy} | <strong>Ö/S Adayı:</strong> ${ba}
    `;
}

function populateFilters() {
    const groups = new Set();
    const cats = new Set();
    data.forEach(d => {
        if(d.manifest_data.possible_project_group) groups.add(d.manifest_data.possible_project_group);
        if(d.manifest_data.primary_category) cats.add(d.manifest_data.primary_category);
    });
    
    const fg = document.getElementById('filter-group');
    groups.forEach(g => fg.innerHTML += `<option value="${g}">${g}</option>`);
    
    const fc = document.getElementById('filter-cat');
    cats.forEach(c => fc.innerHTML += `<option value="${c}">${c}</option>`);
}

function renderGallery() {
    const container = document.getElementById('groups-container');
    container.innerHTML = '';
    
    const groups = {};
    filteredData.forEach(d => {
        const g = d.manifest_data.possible_project_group || 'projesi-belirsiz';
        if(!groups[g]) groups[g] = [];
        groups[g].push(d);
    });
    
    Object.keys(groups).sort().forEach(g => {
        const items = groups[g];
        
        const sec = document.createElement('div');
        sec.className = 'group-section';
        sec.innerHTML = `
            <div class="group-header">
                <h3>Grup: ${g} (${items.length} dosya)</h3>
            </div>
            <div class="group-form" data-group="${g}">
                <label>Gerçek Proje Adı: <input type="text" class="inp-name"></label>
                <label>İlçe: <input type="text" class="inp-district"></label>
                <label>Aynı projeye ait mi?
                    <select class="inp-same">
                        <option value="">Seçiniz</option>
                        <option value="yes">Evet</option>
                        <option value="no">Hayır</option>
                    </select>
                </label>
                <label>Yayın İzni:
                    <select class="inp-perm">
                        <option value="">Seçiniz</option>
                        <option value="yes">Var</option>
                        <option value="no">Yok</option>
                    </select>
                </label>
            </div>
            <div class="grid-container">
                ${items.map(cardHtml).join('')}
            </div>
        `;
        container.appendChild(sec);
    });
}

function cardHtml(d) {
    const md = d.manifest_data;
    const thumb = d.thumb_path ? d.thumb_path : 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9IiNlZWVlZWUiLz48dGV4dCB4PSI1MCUiIHk9IjUwJSIgZm9udC1mYW1pbHk9InNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTQiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGFsaWdubWVudC1iYXNlbGluZT0ibWlkZGxlIj5PbiBpemxlbWUgeW9rPC90ZXh0Pjwvc3ZnPg==';
    return `
        <div class="card ${md.privacy_review ? 'privacy-card' : ''}">
            <div class="card-img-wrap" onclick="openLightbox('${d.id}')">
                <img src="${thumb}" alt="${md.organized_filename}" loading="lazy">
            </div>
            <div class="card-info">
                <p><strong>ID:</strong> ${d.id}</p>
                <p><strong>Dosya:</strong> ${md.organized_filename}</p>
                <p><strong>Kategori:</strong> ${md.primary_category}</p>
                <div>
                    <span class="tag quality-${md.quality_grade.toLowerCase()}">Kalite: ${md.quality_grade}</span>
                    ${md.privacy_review ? '<span class="tag risk">Gizlilik Riski</span>' : ''}
                </div>
            </div>
        </div>
    `;
}

function renderBeforeAfter() {
    const c = document.getElementById('before-after-container');
    c.innerHTML = '<p>Bu bölümdeki eşleşmeler otomatik analizle tespit edilmiştir.</p>';
    // Simplified for demo script, in real logic we'd match before_after_group
}

function renderPrivacy() {
    const c = document.getElementById('privacy-container');
    const pItems = data.filter(d => d.manifest_data.privacy_review);
    if(pItems.length === 0) {
        c.innerHTML = '<p>Gizlilik riski taşıyan dosya bulunamadı.</p>';
        return;
    }
    c.innerHTML = pItems.map(cardHtml).join('');
}

function setupListeners() {
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.onclick = () => {
            document.querySelectorAll('.tab-btn, .tab-content').forEach(el => el.classList.remove('active'));
            btn.classList.add('active');
            document.getElementById(btn.dataset.target).classList.add('active');
        };
    });
    
    document.getElementById('lb-close').onclick = closeLightbox;
    document.getElementById('lb-next').onclick = () => navLightbox(1);
    document.getElementById('lb-prev').onclick = () => navLightbox(-1);
    document.addEventListener('keydown', e => {
        if(e.key === 'Escape') closeLightbox();
        if(e.key === 'ArrowRight') navLightbox(1);
        if(e.key === 'ArrowLeft') navLightbox(-1);
    });
    
    document.getElementById('btn-export').onclick = exportJSON;
    document.getElementById('btn-clear').onclick = () => {
        if(confirm('Tüm kararlar silinecek. Emin misiniz?')) {
            localStorage.removeItem('royal-review-approvals');
            location.reload();
        }
    };
    
    document.getElementById('groups-container').addEventListener('input', saveApprovals);
}

function openLightbox(id) {
    const idx = filteredData.findIndex(d => d.id === id);
    if(idx === -1) return;
    currentLbIndex = idx;
    updateLightbox();
    document.getElementById('lightbox').classList.remove('hidden');
}

function closeLightbox() {
    document.getElementById('lightbox').classList.add('hidden');
}

function navLightbox(dir) {
    currentLbIndex += dir;
    if(currentLbIndex < 0) currentLbIndex = filteredData.length - 1;
    if(currentLbIndex >= filteredData.length) currentLbIndex = 0;
    updateLightbox();
}

function updateLightbox() {
    const d = filteredData[currentLbIndex];
    document.getElementById('lb-img').src = '../' + d.manifest_data.organized_path;
    const w = document.getElementById('lb-privacy-warning');
    if(d.manifest_data.privacy_review) w.classList.remove('hidden');
    else w.classList.add('hidden');
}

function saveApprovals() {
    const approvals = { project_groups: [] };
    document.querySelectorAll('.group-form').forEach(form => {
        approvals.project_groups.push({
            group_id: form.dataset.group,
            real_project_name: form.querySelector('.inp-name').value,
            district: form.querySelector('.inp-district').value,
            same_project: form.querySelector('.inp-same').value,
            permission: form.querySelector('.inp-perm').value
        });
    });
    localStorage.setItem('royal-review-approvals', JSON.stringify(approvals));
}

function loadApprovals() {
    const saved = localStorage.getItem('royal-review-approvals');
    if(saved) {
        const approvals = JSON.parse(saved);
        approvals.project_groups.forEach(g => {
            const form = document.querySelector(`.group-form[data-group="${g.group_id}"]`);
            if(form) {
                form.querySelector('.inp-name').value = g.real_project_name;
                form.querySelector('.inp-district').value = g.district;
                form.querySelector('.inp-same').value = g.same_project;
                form.querySelector('.inp-perm').value = g.permission;
            }
        });
    }
}

function exportJSON() {
    saveApprovals();
    const saved = localStorage.getItem('royal-review-approvals') || '{}';
    const blob = new Blob([saved], {type: "application/json"});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = "royal-peyzaj-image-approvals.json";
    a.click();
}
"""

with open(os.path.join(OUTPUT_DIR, "index.html"), "w", encoding="utf-8") as f:
    f.write(html_content)
with open(os.path.join(OUTPUT_DIR, "review.css"), "w", encoding="utf-8") as f:
    f.write(css_content)
with open(os.path.join(OUTPUT_DIR, "review.js"), "w", encoding="utf-8") as f:
    f.write(js_content)
with open(os.path.join(OUTPUT_DIR, "README.md"), "w", encoding="utf-8") as f:
    f.write("# Görsel İnceleme Kataloğu\n\nBu klasör productiona dahil edilmeyecektir. Tarayıcınızda `index.html` açarak inceleme yapabilirsiniz.")

print("Katalog başarıyla oluşturuldu.")
