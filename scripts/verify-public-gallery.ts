import fs from "fs";
import path from "path";

function verifyPublicGallery() {
  const errors: string[] = [];

  // 1. Files existence
  const appGaleriPath = path.join(process.cwd(), "app", "(site)", "galeri");
  if (!fs.existsSync(appGaleriPath)) {
    errors.push("Missing app/(site)/galeri directory.");
  } else {
    ["page.tsx", "GaleriClient.tsx", "loading.tsx", "error.tsx"].forEach((file) => {
      if (!fs.existsSync(path.join(appGaleriPath, file))) {
        errors.push(`Missing app/(site)/galeri/${file}`);
      }
    });
  }

  const queriesPath = path.join(process.cwd(), "lib", "queries", "gallery.ts");
  if (!fs.existsSync(queriesPath)) {
    errors.push("Missing lib/queries/gallery.ts");
  }

  const componentsGalleryPath = path.join(process.cwd(), "components", "gallery");
  if (!fs.existsSync(componentsGalleryPath)) {
    errors.push("Missing components/gallery directory.");
  } else {
    ["GalleryFilters.tsx", "GalleryGrid.tsx", "GalleryCard.tsx", "GalleryModal.tsx", "GalleryEmptyState.tsx", "GalleryPagination.tsx"].forEach((file) => {
      if (!fs.existsSync(path.join(componentsGalleryPath, file))) {
        errors.push(`Missing components/gallery/${file}`);
      }
    });
  }

  // 2. Query file checks
  if (fs.existsSync(queriesPath)) {
    const queryContent = fs.readFileSync(queriesPath, "utf-8");
    if (queryContent.includes("serviceRole")) {
      errors.push("lib/queries/gallery.ts uses serviceRole. Must use anon client.");
    }
    if (!queryContent.includes(".eq(\"status\", \"published\")")) {
      errors.push("lib/queries/gallery.ts must filter by status = 'published'.");
    }
    if (!queryContent.includes("buildStorageUrl") || !queryContent.includes("storage/v1/object/public/")) {
      errors.push("lib/queries/gallery.ts does not seem to construct public URLs safely.");
    }
    if (!queryContent.includes(".range(from, to)")) {
      errors.push("lib/queries/gallery.ts must use server-side pagination (.range()).");
    }
  }

  // 3. next.config.ts check
  const nextConfigPath = path.join(process.cwd(), "next.config.ts");
  if (fs.existsSync(nextConfigPath)) {
    const nextConfigContent = fs.readFileSync(nextConfigPath, "utf-8");
    if (nextConfigContent.includes("apbgzcbttjwydtitvrkk.supabase.co")) {
      errors.push("next.config.ts contains hardcoded Supabase hostname.");
    }
    if (!nextConfigContent.includes("getSupabaseRemotePattern")) {
      errors.push("next.config.ts must derive remotePatterns from env var safely.");
    }
  }

  // 4. Modal checks
  const modalPath = path.join(process.cwd(), "components", "gallery", "GalleryModal.tsx");
  if (fs.existsSync(modalPath)) {
    const modalContent = fs.readFileSync(modalPath, "utf-8");
    if (!modalContent.includes("Escape") || !modalContent.includes("handleClose")) {
      errors.push("GalleryModal.tsx must support ESC to close.");
    }
    if (!modalContent.includes("document.body.style.overflow = \"hidden\"")) {
      errors.push("GalleryModal.tsx must lock body scroll.");
    }
    if (!modalContent.includes("pauseVideo")) {
      errors.push("GalleryModal.tsx must pause video on close/navigate.");
    }
    if (!modalContent.includes("handleFocusTrap")) {
      errors.push("GalleryModal.tsx must trap focus.");
    }
  }

  if (errors.length > 0) {
    console.error("❌ Public Gallery verification failed:");
    errors.forEach((err) => console.error(`  - ${err}`));
    process.exit(1);
  } else {
    console.log("✅ Public Gallery verification passed.");
    process.exit(0);
  }
}

verifyPublicGallery();
