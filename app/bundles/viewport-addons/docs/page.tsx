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
  title: "Viewport Addons Documentation - Blender Addon",
  description: "Viewport Addons Documentation - Blender Addon",
};

export default function ViewportAddonsDocsPage() {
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
              each add-on in the bundle.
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
          <CardTitle>Quick Measure</CardTitle>
          <CardDescription>How to measure in the viewport?</CardDescription>
        </CardHeader>
        <CardContent>
          <CardDescription>
            Hold <span className="text-primary">Alt</span> and drag with the
            left mouse button for a quick measurement; add{" "}
            <span className="text-primary">Shift</span> to save it. Saved
            measurements stay visible as editable viewport handles and are
            listed in the Measurements panel under the{" "}
            <span className="text-primary">Q-Measure</span> tab. Use click-click
            for chained measurements, <span className="text-primary">Ctrl</span>{" "}
            to snap, and <span className="text-primary">Shift</span> to measure
            wall thickness.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            Drag the midpoint handle of a distance to turn it into an angle.
            While editing an endpoint, Ctrl snaps, X / Y / Z locks an axis and
            ESC cancels. Alt + X removes the selected measurement, Alt + C
            copies a value to the clipboard.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            <Link
              className="text-primary hover:underline"
              href="/quick-measure/docs"
            >
              Full Quick Measure documentation
            </Link>
          </CardDescription>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>On-Screen Key</CardTitle>
          <CardDescription>How to show the keys you press?</CardDescription>
        </CardHeader>
        <CardContent>
          <CardDescription>
            Toggle the overlay with{" "}
            <span className="text-primary">Shift + Alt + C</span>, from the{" "}
            <span className="text-primary">
              3D View &gt; Sidebar (N) &gt; View
            </span>{" "}
            tab, or from{" "}
            <span className="text-primary">
              Overlays &gt; Guides &gt; On-Screen Key
            </span>
            . It can also be toggled per editor region from each editor&apos;s
            overlay dropdown, or from scripts with{" "}
            <code className="text-foreground">bpy.ops.osk.toggle()</code>. When
            left on, the overlay starts automatically on the next Blender
            launch.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            Pressed keys and mouse buttons appear as a fading stack of
            operator-style boxes with Blender&apos;s native event icons. The
            overlay stays above a running BUI overlay and the asset shelf.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            <Link
              className="text-primary hover:underline"
              href="/on-screen-key/docs"
            >
              Full On-Screen Key documentation
            </Link>
          </CardDescription>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Camera Preview</CardTitle>
          <CardDescription>How to preview the camera view?</CardDescription>
        </CardHeader>
        <CardContent>
          <CardDescription>
            Enable the preview from the{" "}
            <span className="text-primary">Camera Preview</span> checkbox in the
            sidebar View tab or the viewport{" "}
            <span className="text-primary">Overlays &gt; Guides</span> panel. It
            is drawn with the viewport&apos;s own shading — EEVEE, Workbench or
            Material Preview — so it stays fast. Cycles scenes use Material
            Preview instead of a render.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            The preview is a native rounded panel that follows your theme, with
            a camera header for picking cameras and a drag grip for moving.
            Composition guides and resizing are available, and the preview hides
            automatically in camera view or while the Measure tool is active.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            <Link
              className="text-primary hover:underline"
              href="/camera-preview/docs"
            >
              Full Camera Preview documentation
            </Link>
          </CardDescription>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Combined Workflow</CardTitle>
          <CardDescription>Tools that stay in the viewport.</CardDescription>
        </CardHeader>
        <CardContent>
          <CardDescription>
            Measure a spacing with Alt + drag while On-Screen Key shows the
            modifiers you hold, then enable Camera Preview to check the framing
            of the same area. Camera Preview steps aside while the Measure tool
            is active, so the two overlays do not compete for space.
          </CardDescription>
        </CardContent>
      </Card>
    </div>
  );
}
