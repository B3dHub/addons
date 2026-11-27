import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Material Addons Documentation - Blender Addon",
  description: "Material Addons Documentation - Blender Addon",
};

export default function MaterialToolsDocsPage() {
  return (
    <div className="flex flex-col justify-center mx-auto gap-5 max-w-208">
      <Card>
        <CardHeader>
          <CardTitle>Installation</CardTitle>
          <CardDescription>How to install the bundle add-ons?</CardDescription>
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
              <span className="text-primary">Install Add-on</span>. Repeat for
              both add-ons in the bundle.
            </li>
            <li>
              After installation each add-on shows up in the add-on list. Enable
              it by ticking the checkbox.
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
          <CardTitle>Quick Decal</CardTitle>
          <CardDescription>How to place and layer decals?</CardDescription>
        </CardHeader>
        <CardContent>
          <CardDescription>
            Everything lives under{" "}
            <span className="text-primary">
              3D Viewport &gt; Sidebar (N-Panel) &gt; Q-Decal
            </span>
            . Select a mesh with an active material, click a Decal or Surface
            icon in the add row, then choose a library and click Add Decal.
            Placement is modal: click to place, drag to scale and rotate. Hold
            Alt while adding to project the decal onto the surface under the
            cursor.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            Adjust the active layer with the Blend, Placement, Maps and Masks
            controls. The stack applies to every material on the object; use a
            Layer Set to limit it to specific materials. Load File adds an image
            from disk and copies its maps into your library.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            <Link
              className="text-primary hover:underline"
              href="/quick-decal/docs"
            >
              Full Quick Decal documentation
            </Link>
          </CardDescription>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Quick Baker</CardTitle>
          <CardDescription>How to bake texture sets?</CardDescription>
        </CardHeader>
        <CardContent>
          <CardDescription>
            Open the <span className="text-primary">Q-Baker</span> sidebar tab
            and add a BakeGroup with the + operator. Hold Shift to build a group
            from the selection, Ctrl for a high-to-low group paired by{" "}
            <code className="text-foreground">_high</code> /{" "}
            <code className="text-foreground">_low</code> suffixes, or Alt for
            one group per object.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            Add maps to the group and press Bake. Baking runs in parallel
            background Blender subprocesses with live progress and a cancel
            button. UV unwrap and pack tools, auto cage, auto UDIM, node bake
            and real-time map previews are available in the same panel.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            <Link
              className="text-primary hover:underline"
              href="/quick-baker/docs"
            >
              Full Quick Baker documentation
            </Link>
          </CardDescription>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Combined Workflow</CardTitle>
          <CardDescription>From decals to baked maps.</CardDescription>
        </CardHeader>
        <CardContent>
          <CardDescription>
            Place and adjust decals with Quick Decal first, including projected
            and layered decals. Then use Quick Baker&apos;s Decal Bake workflow
            to turn those layers into regular texture maps, so the result no
            longer depends on the controller empties. Bake multiple objects or
            materials into a single texture set or separate sets.
          </CardDescription>
        </CardContent>
      </Card>
    </div>
  );
}
