# ARCHIVES. — E-commerce storefront + immersive entrance

This is your existing ARCHIVES. Next.js storefront with a scroll-controlled, reversible entrance powered by your supplied `jeans_storefront.glb` model.

## What the intro does

- Opens on a full-screen ARCHIVES. boutique facade with a softly glowing sign.
- Loads your supplied Sketchfab glTF storefront from `public/jeans_storefront.glb`.
- Displays an ARCHIVES. sign overlay over the storefront and uses a scroll-driven glTF camera orbit/zoom to approach the entrance.
- A warm-white flash fills the screen, then fades into an editorial ARCHIVES. campaign reveal.
- Continuing to scroll brings visitors into the existing shop homepage and product catalogue.
- Scrolling upward reverses the same progress values, so the campaign fades away, the flash returns, the camera backs out, and the doors close.
- Includes a reduced-motion fallback and a mobile layout.

The imported storefront model is retained as a GLB asset. The ARCHIVES. sign is currently a web overlay rather than a replacement texture baked into the GLB. The model file uses generic mesh names for much of its geometry, so human/mannequin meshes and the floor mat have not been safely removed from the source model in this delivery. Open the GLB in Blender to identify and delete those specific objects while preserving the T-shirt meshes; see the Blender notes below. The web viewer loads Google model-viewer from its CDN, so the first model load requires an internet connection.

## Run in VS Code

1. Install Node.js 18.17 or newer (Node.js 20 LTS is recommended).
2. Extract the ZIP file.
3. Open the extracted `ecommerce-project` folder in VS Code.
4. Open **Terminal → New Terminal**.
5. Install dependencies:

   ```bash
   npm install
   ```

6. Start the development server:

   ```bash
   npm run dev
   ```

7. Open <http://localhost:3000>.
8. Stop the server with `Ctrl+C`.

For a production build, run:

```bash
npm run build
npm start
```

## How to adjust the intro

The entrance component is `app/ArchivesEntrance.tsx`.

- Change the scroll duration by editing `height: 285vh` in `app/globals.css` (mobile currently uses `220vh`).
- Adjust camera approach and zoom in `ArchivesEntrance.tsx` where `--zoom` and `--lift` are calculated.
- Adjust door timing by changing the `segment(progress, 0.25, 0.48)` range.
- Adjust the white flash by changing the `flashIn` and `flashOut` ranges.
- The imported model camera orbit is controlled in `app/ArchivesEntrance.tsx`; the sign overlay and responsive styling are in `app/globals.css`.
- The transition reveal uses `/archives-hero-optimized.jpg`; replace that image in `public` to change the reveal artwork.

All animation properties are derived from the current scroll progress. There is no one-way animation state to get stuck in: scrolling upward naturally plays the entrance backward.

## Edit the supplied model in Blender

1. Open Blender and choose **File → Import → glTF 2.0 (.glb/.gltf)**.
2. Select `public/jeans_storefront.glb`.
3. In the Outliner, inspect the mannequin/human and floor-mat objects. Delete those objects only; leave the objects named with `tshirt` in place.
4. Add or model the ARCHIVES. sign as real 3D text if you want it baked into the scene rather than the current web overlay.
5. Save a working `.blend` file, then export the cleaned scene as glTF Binary (`.glb`) back to `public/jeans_storefront.glb`. Keep a backup before overwriting.

The source GLB is included unchanged in this ZIP. Importing it into Blender makes its meshes and materials editable, but it does not recreate the original authoring scene, modifiers, or rigging.

## Existing storefront

Your existing product data, product pages, cart, checkout, account, contact, FAQ, product images, and site components are retained. The intro is added before the existing home page in `app/page.tsx`.

## Environment variables and safety

The ZIP includes `.env.example` but intentionally excludes the local `.env` file and build/dependency folders. Copy `.env.example` to `.env.local` only if you need local environment settings. Never share real API keys or passwords.

A registrar/graduation PDF that was stored inside `public/` in the uploaded project has been moved to `private-documents/` in this ZIP so Next.js does not expose it as a public website asset. It is not used by the storefront.

## Notes

- This project uses Next.js 14, React 18, TypeScript, and Tailwind CSS 3.
- The sample storefront does not include a connected database or live payment gateway unless you configure those separately.
- The intro is designed as an immersive visual layer; it does not replace the actual product catalogue or checkout.
