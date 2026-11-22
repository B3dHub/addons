import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Quick Decal Documentation - Blender Addon",
  description: "Quick Decal Documentation - Blender Addon",
};

export default function QuickDecalDocPage() {
  return (
    <div className="flex flex-col justify-center mx-auto gap-5 max-w-208">
      <Card>
        <CardHeader>
          <CardTitle>Installation</CardTitle>
          <CardDescription>How to install Quick Decal?</CardDescription>
        </CardHeader>
        <CardContent>
          <ol className="list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
            <li>
              Go to <span className="text-primary">Edit &gt; Preferences</span>{" "}
              then to the <span className="text-primary">Add-ons</span> tab.
              Click <span className="text-primary">Install</span>.
            </li>
            <li>
              Choose the downloaded zip and click{" "}
              <span className="text-primary">Install Add-on</span>.
            </li>
            <li>
              After the installation is complete it will show up in the add-on
              list. Enable the add-on by ticking the checkbox.
            </li>
            <li>
              On Blender <span className="text-primary">4.2 or newer</span>, you
              can also install by dragging and dropping the downloaded zip onto
              the Blender window.
            </li>
          </ol>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Workflow</CardTitle>
          <CardDescription>How to add a decal?</CardDescription>
        </CardHeader>
        <CardContent>
          <CardDescription>
            Everything lives in{" "}
            <span className="text-primary">
              3D Viewport &gt; Sidebar (N-Panel) &gt; Q-Decal
            </span>
            . Select a mesh object with an active material, then click a{" "}
            <span className="text-primary">Decal</span> or{" "}
            <span className="text-primary">Surface</span> icon in the add row to
            open the asset browser.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            Switch library at the top of the browser, pick the family in that
            library&apos;s own words, filter by search or category, and click{" "}
            <span className="text-primary">Add Decal</span> on a cell to place
            it with the native transform, or{" "}
            <span className="text-primary">Alt + click</span> to project it.{" "}
            <span className="text-primary">Load File</span> picks an image from
            disk and copies its maps into your library.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            Placement is modal: click to place, drag to scale, drag to rotate,
            with an on-screen overlay and live HUD hints. In projecting mode
            (hold <span className="text-primary">Alt</span>), the decal follows
            the surface under the cursor; use{" "}
            <span className="text-primary">S</span> /{" "}
            <span className="text-primary">R</span> to size or turn it,{" "}
            <span className="text-primary">C</span> for blend,{" "}
            <span className="text-primary">V</span> for mask strength,{" "}
            <span className="text-primary">F</span> to swap the decal, and{" "}
            <span className="text-primary">Backspace</span> to reset. Press{" "}
            <span className="text-primary">Enter</span> to finish or{" "}
            <span className="text-primary">ESC</span> / right-click to cancel.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            Adjust the active layer from the panel selector under the stack:{" "}
            <span className="text-primary">Blend</span>,{" "}
            <span className="text-primary">Placement</span>,{" "}
            <span className="text-primary">Maps</span> and{" "}
            <span className="text-primary">Masks</span>. The stack applies to
            every material the object renders with &ndash; to leave one out, put
            the layers in a <span className="text-primary">Layer Set</span> and
            tick only the materials that should get them.
          </CardDescription>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Asset Browser &amp; Libraries</CardTitle>
          <CardDescription>Where do the decals come from?</CardDescription>
        </CardHeader>
        <CardContent>
          <CardDescription>
            One browser covers <span className="text-primary">Megascans</span>,{" "}
            <span className="text-primary">Fab</span>,{" "}
            <span className="text-primary">Local</span> (your own folder) and{" "}
            <span className="text-primary">Assets</span>, with a{" "}
            <span className="text-primary">Refresh</span> button, search box,
            pagination, and resolution and thumbnail size controls. Your choices
            are remembered with the file.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            Asset types use each library&apos;s own words:{" "}
            <span className="text-primary">Surfaces</span>,{" "}
            <span className="text-primary">Decals</span>,{" "}
            <span className="text-primary">Atlases</span>,{" "}
            <span className="text-primary">Imperfections</span> and{" "}
            <span className="text-primary">Displacements</span> for Megascans;{" "}
            <span className="text-primary">Materials</span> and{" "}
            <span className="text-primary">Decals</span> for Fab; and{" "}
            <span className="text-primary">Smart Material</span> and{" "}
            <span className="text-primary">Generator</span> for saved assets. A
            surface is projected over the object; a decal is placed through a
            controller.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            <span className="text-primary">Megascans</span> reads{" "}
            <code className="text-foreground">assetsData.json</code> from your{" "}
            <code className="text-foreground">
              Megascans Library/Downloaded/
            </code>{" "}
            folder. <span className="text-primary">Fab</span> reads the Epic
            Games Launcher database{" "}
            <code className="text-foreground">listings_v1.db</code> and browses
            downloaded Quixel decals and materials.{" "}
            <span className="text-primary">Local</span> walks your own folder as
            provider / category / subcategory / asset and files its own decals
            and surfaces by name.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            Libraries are indexed in the background as soon as the add-on
            registers, so the first browser open is not a wait. Use{" "}
            <span className="text-primary">Refresh</span> when a library&apos;s
            contents changed without its modification time moving.
          </CardDescription>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Layer Kinds</CardTitle>
          <CardDescription>What can be stacked on a surface?</CardDescription>
        </CardHeader>
        <CardContent>
          <CardDescription>
            There are seven kinds. A <span className="text-primary">Decal</span>{" "}
            is the placed, alpha-shaped atlas with a controller.{" "}
            <span className="text-primary">Surface</span>,{" "}
            <span className="text-primary">Smart Material</span>,{" "}
            <span className="text-primary">Solid</span>,{" "}
            <span className="text-primary">Noise</span>,{" "}
            <span className="text-primary">Liquid</span> and{" "}
            <span className="text-primary">Paint</span> project over the object
            from its bounding box with no controller. The row&apos;s{" "}
            <span className="text-primary">Asset Type</span> dropdown changes a
            kind later.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            The add row has one button per kind: Decal, Surface and Smart
            Material open the browser, while Solid, Liquid, Noise and Paint add
            a layer directly. <span className="text-primary">Layer Set</span> is
            a container that targets chosen texture sets rather than a kind.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            Stack, reorder, duplicate, hide and remove layers. The stack lives
            on the object and fans out to every material slot, so one change
            reaches all of them. Use{" "}
            <span className="text-primary">Duplicate Object with Decals</span>{" "}
            to copy an object with its own layers, node groups and controllers.
          </CardDescription>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Maps &amp; Channels</CardTitle>
          <CardDescription>
            How are a layer&apos;s textures handled?
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CardDescription>
            <span className="text-primary">Albedo</span>,{" "}
            <span className="text-primary">Metalness</span>,{" "}
            <span className="text-primary">Roughness</span>,{" "}
            <span className="text-primary">Displacement</span>,{" "}
            <span className="text-primary">Normals</span>,{" "}
            <span className="text-primary">Occlusion</span>,{" "}
            <span className="text-primary">Opacity</span> and{" "}
            <span className="text-primary">Emission</span> each get a
            collapsible subpanel in <span className="text-primary">Maps</span>,
            with a hide toggle and a flat fill. A packed ORM or MR map is
            unpacked into its own channels on import, and a loose map wins over
            it.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            Each map has opacity, blend mode, contrast, Match to Underlying and
            Invert Source. The normal channel adds Invert X / Invert Y and
            Generate from Displacement. A layer only affects channels that have
            a value, so a normal-only layer adds detail without touching colour.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            <span className="text-primary">Load Maps</span> detects maps by file
            name and loads them into the active layer.{" "}
            <span className="text-primary">Base Maps</span> on the object holds
            the maps every layer composites over, with{" "}
            <span className="text-primary">Import All Maps</span> matching files
            by name. The material is shaded once by the decal master.
          </CardDescription>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Masks &amp; Modifiers</CardTitle>
          <CardDescription>How is a layer shaped and limited?</CardDescription>
        </CardHeader>
        <CardContent>
          <CardDescription>
            Every layer has three masks: a{" "}
            <span className="text-primary">Mask Stack</span>, a{" "}
            <span className="text-primary">Material ID</span> mask that gates by
            an ID map&apos;s colors (Find Colors scans them into a checkbox
            list), and a <span className="text-primary">Paint</span> mask
            painted in texture paint mode. All three multiply together to gate
            the layer.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            The mask stack holds components such as Solid, Texture Map, Noise
            (Perlin, Simplex and three Worleys), Pattern (Square, Circle,
            Checker, Gradient), Normal, Curvature, Position Gradient, Blender
            texture nodes, Face, Alpha and paint, plus damage and edge
            components. Components default to Multiply and can be inverted,
            clipped, grouped up to three levels, and reordered.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            Modifiers process the value beneath them:{" "}
            <span className="text-primary">Blur</span> (Gaussian or
            Directional), <span className="text-primary">Bevel</span>,{" "}
            <span className="text-primary">Scatter</span>, and{" "}
            <span className="text-primary">Projection</span> with Tiling,
            Freeform and Box Projection modes. Value modifiers include
            Brightness/Contrast, Clamp, Normalize, Gradient Remap and Posterize.
            Masks read the object&apos;s UV.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            <span className="text-primary">Preview</span> in the Layers panel
            shows any finished surface channel, Layer Mask or Active Mask.
            Groups scope nested layers into an isolated sub-chain with their own
            opacity and mask stack.
          </CardDescription>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Placement &amp; Controllers</CardTitle>
          <CardDescription>How is a decal positioned?</CardDescription>
        </CardHeader>
        <CardContent>
          <CardDescription>
            <span className="text-primary">Freeform</span> offsets, turns and
            scales one copy. <span className="text-primary">Tiling</span>{" "}
            repeats it with a Rotate that snaps to quarter turns.{" "}
            <span className="text-primary">Box Projection</span> wraps a decal
            around corners, with Angle, Tilt, Radius, Height Influence, Scale
            and Alignment controls.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            The controller empty is the pivot: its scale is the decal&apos;s
            size, and face snapping places it on the surface.{" "}
            <span className="text-primary">Add Controller</span> gives a decal
            that has none a new empty. Layers without a controller project from
            the object&apos;s own bounds.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            <span className="text-primary">Face Clip</span> cuts a decal where
            the surface faces away from it. The placement{" "}
            <span className="text-primary">HUD</span> names every live key and
            shows the current stage value; it can be turned off in the
            preferences.
          </CardDescription>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Tools &amp; Assets</CardTitle>
          <CardDescription>What else can the add-on do?</CardDescription>
        </CardHeader>
        <CardContent>
          <CardDescription>
            Paint a decal texture or a paint mask from the{" "}
            <span className="text-primary">Paint</span> panel.{" "}
            <span className="text-primary">Decal Creator</span> renders the
            active object to a 1K/2K/4K decal PNG, and the image tracer imports
            an image, traces it and converts it to a mesh.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            <span className="text-primary">Flatten</span> bakes a stack, a group
            or a mask stack into one layer or image mask at 1K/2K/4K, packs the
            images and removes the replaced layers in one undo step. Mask
            caching is an opt-in Preview-tab preference that speeds up drawing a
            resting stack.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            <span className="text-primary">Smart Material</span> and{" "}
            <span className="text-primary">Generator</span> assets are saved as
            Blender assets, one <code className="text-foreground">.blend</code>{" "}
            per asset, with textures copied and packed. First use creates and
            registers a Quick Decal Assets library, and the same library opens
            in Blender&apos;s Asset Browser.
          </CardDescription>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Preferences</CardTitle>
          <CardDescription>How to configure the add-on?</CardDescription>
        </CardHeader>
        <CardContent>
          <CardDescription>
            <span className="text-primary">Libraries</span> tab: Megascans and
            Fab library paths and import sizes, the Local folder path with
            auto-detection and filename identifiers for each map type, and the
            Blender asset library for saved assets.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            <span className="text-primary">Controller</span> tab: display type
            (Plain Axes, Arrows, Single Arrow, Circle, Cube, Sphere, Cone or
            Image) and display size, where 1 draws the empty at exactly the
            decal&apos;s size.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            <span className="text-primary">Placement</span> tab: minimum and
            maximum scale reachable while placing a decal.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            <span className="text-primary">Preview</span> tab: browser scale,
            list previews, cache mask stacks, and the placement HUD toggle and
            font size.
          </CardDescription>
        </CardContent>
      </Card>
    </div>
  );
}
