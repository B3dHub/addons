import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Quick Theme Documentation - Blender Addon",
  description: "Quick Theme Documentation - Blender Addon",
};

export default function QuickThemeDocsPage() {
  return (
    <div className="flex flex-col justify-center mx-auto gap-5 max-w-208">
      <Card>
        <CardHeader>
          <CardTitle>Installation</CardTitle>
          <CardDescription>How to install Quick Theme?</CardDescription>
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
          <CardDescription>How to use Quick Theme?</CardDescription>
        </CardHeader>
        <CardContent>
          <CardDescription>
            Once the add-on is enabled, all theme settings are consolidated in
            the <span className="text-primary">Quick Theme</span> panel (3D
            Viewport &gt; Sidebar &gt; Q-Theme tab).
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            Toggle <span className="text-primary">Auto Theme</span> in the panel
            header to generate a fresh random palette on every restart or
            blend-file load.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            Set the <span className="text-primary">Interface</span> color with
            the color picker or hex field. One color drives the whole interface:
            selected buttons, menus, tooltips, text fields, sliders, list items,
            pie menus, panels, editors, selections and highlights all follow it
            instantly.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            Adjust <span className="text-primary">Roundness</span> to control
            the edge rounding of every widget at once, from sharp corners to
            fully rounded.
          </CardDescription>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Viewport &amp; Outliner</CardTitle>
          <CardDescription>How to customize selection colors?</CardDescription>
        </CardHeader>
        <CardContent>
          <CardDescription>
            The <span className="text-primary">Viewport</span> and{" "}
            <span className="text-primary">Outliner</span> sub-panels are linked
            to the interface color by default: active and selected objects,
            vertices, edges and faces are derived from the Interface color
            automatically.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            Click the link icon in the sub-panel header to unlink and set the
            colors manually: active and selected objects, vertex, edge and face
            selection colors for the viewport; active, selected highlight and
            text colors for the outliner.
          </CardDescription>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Editors</CardTitle>
          <CardDescription>Which other areas are themed?</CardDescription>
        </CardHeader>
        <CardContent>
          <CardDescription>
            The Interface color also drives the File and Asset Browser
            selection, UV/Image Editor element selection, Properties match and
            active modifier, animation editors (current frame, selected strips
            in the NLA and Sequencer), the playhead, and the annotation (Grease
            Pencil) color.
          </CardDescription>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Help &amp; Changelog</CardTitle>
          <CardDescription>
            Where to find documentation and release notes?
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CardDescription>
            Open the <span className="text-primary">Help</span> panel for
            documentation and support links, plus an in-app changelog popup that
            renders the add-on&apos;s{" "}
            <code className="text-foreground">CHANGELOG.md</code>.
          </CardDescription>
        </CardContent>
      </Card>
    </div>
  );
}
