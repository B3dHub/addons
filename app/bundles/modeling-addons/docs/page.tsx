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
  title: "Modeling Addons Documentation - Blender Addon",
  description: "Modeling Addons Documentation - Blender Addon",
};

export default function ModelingToolsDocsPage() {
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
          <CardTitle>Knife Circle</CardTitle>
          <CardDescription>How to cut circular shapes?</CardDescription>
        </CardHeader>
        <CardContent>
          <CardDescription>
            Select one or more mesh objects and activate Knife Circle from the
            toolbar. It works in Object Mode and in Edit Mode under the Knife
            tool group. Click to place the shape center, which snaps to the
            surface under the cursor, then move the mouse to set the radius.
            Confirm with Left Click; Right Click or ESC cancels.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            The cut is drawn on a plane set by the Orientation option: view
            aligned by default, or a fixed global axis or surface normal. Star
            shapes, segment counts, rotation and exact radius input are
            available, and Cut Through projects the shape through the whole
            mesh. The helper mesh is removed automatically.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            <Link
              className="text-primary hover:underline"
              href="/knife-circle/docs"
            >
              Full Knife Circle documentation
            </Link>
          </CardDescription>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Quick Replace</CardTitle>
          <CardDescription>
            How to swap objects from categories?
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CardDescription>
            In Object Mode, open the{" "}
            <span className="text-primary">Q-Replace</span> sidebar tab and
            create a category in the Categories panel. Add replacement meshes
            with the Add menu, hold Shift on Add to fill the list from the
            current selection, or use the load button for the whole selection.
            Category and object names are kept unique automatically.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            Select the objects to replace, then use Shift + Scroll or Ctrl +
            Scroll to cycle through the replacements live. Shift + Ctrl + Scroll
            switches categories, and Alt + [ / Alt + ] rotates the selection in
            90 degree steps on Z. Only mesh objects are replaced; objects listed
            in the active category are skipped. Single User Copy gives each
            replaced object its own mesh data on finish.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            <Link
              className="text-primary hover:underline"
              href="/quick-replace/docs"
            >
              Full Quick Replace documentation
            </Link>
          </CardDescription>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Combined Workflow</CardTitle>
          <CardDescription>From cuts to replacement objects.</CardDescription>
        </CardHeader>
        <CardContent>
          <CardDescription>
            Use Knife Circle to cut openings or detail shapes into the selected
            meshes, then prepare replacement meshes in Quick Replace categories
            and cycle them onto other objects in the same scene. Both tools keep
            the mesh edits in the 3D Viewport: Knife Circle as a modal toolbar
            tool, Quick Replace through its sidebar panel and hotkeys.
          </CardDescription>
        </CardContent>
      </Card>
    </div>
  );
}
