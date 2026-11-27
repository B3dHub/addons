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
  title: "Interface Addons Documentation - Blender Addon",
  description: "Interface Addons Documentation - Blender Addon",
};

export default function InterfaceAddonsDocsPage() {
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
          <CardTitle>Quick Interface</CardTitle>
          <CardDescription>How to rearrange workspace areas?</CardDescription>
        </CardHeader>
        <CardContent>
          <CardDescription>
            Press <span className="text-primary">Shift + Space</span> to switch
            the area under the cursor using a pie menu of every editor type.{" "}
            <span className="text-primary">Shift + Ctrl + Space</span> splits an
            area: pick the new editor, move to position the split, use the wheel
            to flip its direction and Ctrl to snap to a 1/12 grid. Confirm with
            a click or cancel with ESC.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            <span className="text-primary">Alt + Space</span> duplicates an area
            into a new window when Alt is held on the click.{" "}
            <span className="text-primary">Shift + Alt + Space</span> joins the
            active area with the neighbour you flick toward, and{" "}
            <span className="text-primary">Shift + Ctrl + Alt + Space</span>{" "}
            swaps two areas. These operators work in the Window, Frames and
            Console contexts.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            <Link
              className="text-primary hover:underline"
              href="/quick-interface/docs"
            >
              Full Quick Interface documentation
            </Link>
          </CardDescription>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Quick Theme</CardTitle>
          <CardDescription>How to restyle the interface?</CardDescription>
        </CardHeader>
        <CardContent>
          <CardDescription>
            All settings are consolidated in the{" "}
            <span className="text-primary">Quick Theme</span> panel under the
            Q-Theme tab of the 3D Viewport sidebar. Set the Interface color with
            the picker or hex field: one color drives buttons, menus, tooltips,
            text fields, sliders, panels, selections and highlights. Roundness
            controls the edge radius of every widget at once.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            Viewport, Outliner and Annotation colors can be adjusted separately.
            Auto Theme generates a fresh random palette on every restart or
            blend-file load.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            <Link
              className="text-primary hover:underline"
              href="/quick-theme/docs"
            >
              Full Quick Theme documentation
            </Link>
          </CardDescription>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Combined Workflow</CardTitle>
          <CardDescription>Layout first, then appearance.</CardDescription>
        </CardHeader>
        <CardContent>
          <CardDescription>
            Use Quick Interface hotkeys to shape the workspace — split out an
            editor, duplicate a view, join areas you no longer need — then open
            Q-Theme and apply a color and roundness that suit the new layout.
            Auto Theme keeps the look fresh across sessions.
          </CardDescription>
        </CardContent>
      </Card>
    </div>
  );
}
